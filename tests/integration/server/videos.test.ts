import { eq } from 'drizzle-orm'
import { describe, expect, test } from 'vitest'
import { db } from '@/db'
import { videos } from '@/db/schema/videos'
import type { MuxEvent } from '@/lib/server/mux'
import { handleMuxEvent } from '@/lib/server/videos'
import { createCourse, createLesson, createUser } from '@/tests/factories'

// Mux's payloads, trimmed to the fields we read
const muxEvent = (type: string, data: Record<string, unknown>) =>
  ({ type, data }) as unknown as MuxEvent

const uploadingLesson = async () => {
  const course = await createCourse({
    owner: await createUser({ role: 'instructor' }),
  })
  const uploadId = `upload-${crypto.randomUUID()}`
  const lesson = await createLesson({
    course,
    status: 'draft',
    video: {
      status: 'waiting_for_upload',
      muxUploadId: uploadId,
      muxPlaybackId: null,
      durationSeconds: null,
    },
  })
  return { lesson, uploadId, assetId: `asset-${crypto.randomUUID()}` }
}

const readyEvent = (uploadId: string, assetId: string) =>
  muxEvent('video.asset.ready', {
    id: assetId,
    upload_id: uploadId,
    duration: 125.4,
    aspect_ratio: '16:9',
    playback_ids: [{ id: 'playback-1', policy: 'signed' }],
  })

const videoOf = async (lessonId: string) => {
  const [video] = await db
    .select()
    .from(videos)
    .where(eq(videos.lessonId, lessonId))
  return video
}

describe('mux webhooks', () => {
  test('a finished upload becomes a ready video', async () => {
    const { lesson, uploadId, assetId } = await uploadingLesson()

    await handleMuxEvent(
      muxEvent('video.upload.asset_created', {
        id: uploadId,
        asset_id: assetId,
      }),
    )
    expect(await videoOf(lesson.id)).toMatchObject({ status: 'processing' })

    await handleMuxEvent(readyEvent(uploadId, assetId))
    expect(await videoOf(lesson.id)).toMatchObject({
      status: 'ready',
      muxAssetId: assetId,
      muxPlaybackId: 'playback-1',
      durationSeconds: 125,
    })
  })

  test("a late asset_created doesn't undo a ready video", async () => {
    const { lesson, uploadId, assetId } = await uploadingLesson()

    await handleMuxEvent(readyEvent(uploadId, assetId))
    await handleMuxEvent(
      muxEvent('video.upload.asset_created', {
        id: uploadId,
        asset_id: assetId,
      }),
    )

    expect(await videoOf(lesson.id)).toMatchObject({ status: 'ready' })
  })

  test('events for a replaced upload change nothing', async () => {
    const { lesson, assetId } = await uploadingLesson()

    await handleMuxEvent(readyEvent('an-older-upload', assetId))

    expect(await videoOf(lesson.id)).toMatchObject({
      status: 'waiting_for_upload',
    })
  })

  test('a video Mux can’t process is marked errored', async () => {
    const { lesson, uploadId, assetId } = await uploadingLesson()

    await handleMuxEvent(
      muxEvent('video.asset.errored', {
        id: assetId,
        upload_id: uploadId,
        errors: { messages: ['Invalid file'] },
      }),
    )

    expect(await videoOf(lesson.id)).toMatchObject({
      status: 'errored',
      errorMessage: 'Invalid file',
    })
  })
})
