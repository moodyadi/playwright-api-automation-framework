/**
 * Posts CRUD — @regression
 */
import { test, expect }       from '../../../src/fixtures';
import { AssertHelper }       from '../../../src/helpers/AssertHelper';
import { TestDataGenerator }  from '../../../src/helpers/TestDataGenerator';
import { HTTP_STATUS }        from '../../../config/constants';
import * as postData          from '../../../test-data/posts.json';

test.describe('@regression — Posts API', () => {

  test('GET /posts — returns array of posts with required fields', async ({ postsApi }) => {
    const res   = await postsApi.getAllPosts({ _limit: 5 });
    const posts = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    AssertHelper.assertNonEmptyArray(posts, 'posts');
    for (const post of posts) {
      AssertHelper.assertHasFields(post, postData.requiredFields);
    }
  });

  test('GET /posts?userId=1 — filter returns only user 1 posts', async ({ postsApi }) => {
    const res   = await postsApi.getAllPosts({ userId: 1 });
    const posts = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    AssertHelper.assertNonEmptyArray(posts, 'filtered posts');
    AssertHelper.assertAllMatch(
      posts,
      (p: { userId: number }) => p.userId === 1,
      'All posts must belong to userId 1',
    );
  });

  // Data-driven: verify known post IDs
  for (const id of postData.validPostIds) {
    test(`GET /posts/${id} — returns 200`, async ({ postsApi }) => {
      const res  = await postsApi.getPostById(id);
      const post = await res.json();
      AssertHelper.assertStatus(res, HTTP_STATUS.OK);
      expect(post.id).toBe(id);
    });
  }

  test('POST /posts — creates post with all fields', async ({ postsApi }) => {
    const payload = TestDataGenerator.generatePost({ userId: 1 });
    const res     = await postsApi.createPost(payload);
    const created = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.CREATED);
    expect(created.title).toBe(payload.title);
    expect(created.body).toBe(payload.body);
    expect(created.userId).toBe(payload.userId);
    expect(typeof created.id).toBe('number');
  });

  test('PATCH /posts/1 — partial update works', async ({ postsApi }) => {
    const newTitle = `Patched Title ${Date.now()}`;
    const res      = await postsApi.patchPost(1, { title: newTitle });
    const result   = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    expect(result.title).toBe(newTitle);
  });

  test('DELETE /posts/1 — deletes successfully', async ({ postsApi }) => {
    const res = await postsApi.deletePost(1);
    expect([HTTP_STATUS.OK, HTTP_STATUS.NO_CONTENT]).toContain(res.status());
  });

  // ── Negative tests ───────────────────────────────────────────

  for (const invalidId of postData.invalidIds) {
    test(`GET /posts/${invalidId} — returns error status`, async ({ postsApi }) => {
      const res = await postsApi.getPostById(invalidId);
      expect([HTTP_STATUS.NOT_FOUND, HTTP_STATUS.BAD_REQUEST]).toContain(res.status());
    });
  }

  test('GET /posts/1/comments — returns associated comments', async ({ postsApi }) => {
    const res      = await postsApi.getPostComments(1);
    const comments = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    AssertHelper.assertNonEmptyArray(comments, 'comments');
    for (const c of comments) {
      AssertHelper.assertHasFields(c, ['id', 'postId', 'name', 'email', 'body']);
      expect(c.postId).toBe(1);
    }
  });
});
