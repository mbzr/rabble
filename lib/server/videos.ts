import 'server-only'
import { and, eq } from 'drizzle-orm'
import { db } from '@/db'
import { videos } from '@/db/schema/videos'
import type { MuxEvent } from './mux'

// the lesson's Mux asset, if it's ours to delete. Seed videos share Mux's sample assets
export const findOwnedAssetId = async (lessonId: string) => {
  const [video] = await db
    .select({ muxAssetId: videos.muxAssetId, isSample: videos.isSample })
    .from(videos)
    .where(eq(videos.lessonId, lessonId))

  return video?.muxAssetId && !video.isSample ? video.muxAssetId : null
}

const markErrored = (uploadId: string, errorMessage: string) =>
  db
    .update(videos)
    .set({ status: 'errored', errorMessage })
    .where(eq(videos.muxUploadId, uploadId))

// Every update matches the upload id, so events for a replaced upload change nothing
export const handleMuxEvent = async (event: MuxEvent) => {
  switch (event.type) {
    case 'video.upload.asset_created': {
      // only from waiting, in case Mux sends this after the asset is already ready
      await db
        .update(videos)
        .set({ status: 'processing', muxAssetId: event.data.asset_id ?? null })
        .where(
          and(
            eq(videos.muxUploadId, event.data.id),
            eq(videos.status, 'waiting_for_upload'),
          ),
        )
      return
    }

    case 'video.asset.ready': {
      const { id, upload_id, duration, aspect_ratio, playback_ids } = event.data
      if (!upload_id) return

      const playbackId = playback_ids?.find(
        (playback) => playback.policy === 'signed',
      )?.id
      if (!playbackId || duration === undefined) {
        await markErrored(
          upload_id,
          'Mux sent no signed playback id or duration',
        )
        return
      }

      await db
        .update(videos)
        .set({
          status: 'ready',
          muxAssetId: id,
          muxPlaybackId: playbackId,
          durationSeconds: Math.round(duration),
          aspectRatio: aspect_ratio ?? null,
          errorMessage: null,
        })
        .where(eq(videos.muxUploadId, upload_id))
      return
    }

    case 'video.asset.errored': {
      const { upload_id, errors } = event.data
      if (upload_id) {
        await markErrored(
          upload_id,
          errors?.messages?.join(' ') || 'Mux could not process the video',
        )
      }
      return
    }

    case 'video.upload.errored':
    case 'video.upload.cancelled': {
      await markErrored(event.data.id, 'The upload did not finish')
      return
    }
  }
}
