/**
 * API Tests using Cypress cy.request()
 * Target: https://jsonplaceholder.typicode.com (free fake REST API)
 *
 * Cypress can do API testing right alongside UI tests — no need for a separate tool.
 * This is a huge selling point in modern QA roles.
 */

const BASE = 'https://jsonplaceholder.typicode.com';

describe('JSONPlaceholder REST API Tests', () => {

  // ──────────────────────────────────────────
  // GET /posts
  // ──────────────────────────────────────────
  describe('GET /posts', () => {
    it('returns 200 and 100 posts', () => {
      cy.request(`${BASE}/posts`).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.length(100);
      });
    });

    it('each post has required fields', () => {
      cy.request(`${BASE}/posts`).then((res) => {
        res.body.forEach((post) => {
          expect(post).to.have.all.keys('userId', 'id', 'title', 'body');
          expect(post.id).to.be.a('number');
          expect(post.title).to.not.be.empty;
        });
      });
    });
  });

  // ──────────────────────────────────────────
  // GET /posts/:id
  // ──────────────────────────────────────────
  describe('GET /posts/:id', () => {
    it('returns a single post by ID', () => {
      cy.request(`${BASE}/posts/1`).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.id).to.eq(1);
        expect(res.body.userId).to.eq(1);
      });
    });

    it('returns 404 for a non-existent post', () => {
      cy.request({ url: `${BASE}/posts/99999`, failOnStatusCode: false }).then((res) => {
        expect(res.status).to.eq(404);
      });
    });
  });

  // ──────────────────────────────────────────
  // POST /posts (create)
  // ──────────────────────────────────────────
  describe('POST /posts', () => {
    it('creates a new post and returns 201', () => {
      const newPost = { title: 'QA Automation Post', body: 'Created by Cypress', userId: 1 };

      cy.request('POST', `${BASE}/posts`, newPost).then((res) => {
        expect(res.status).to.eq(201);
        expect(res.body.title).to.eq(newPost.title);
        expect(res.body.body).to.eq(newPost.body);
        expect(res.body).to.have.property('id');
      });
    });
  });

  // ──────────────────────────────────────────
  // PUT /posts/:id (full update)
  // ──────────────────────────────────────────
  describe('PUT /posts/:id', () => {
    it('updates a post and returns 200 with updated data', () => {
      const updatedPost = { id: 1, title: 'Updated Title', body: 'Updated body', userId: 1 };

      cy.request('PUT', `${BASE}/posts/1`, updatedPost).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.title).to.eq(updatedPost.title);
      });
    });
  });

  // ──────────────────────────────────────────
  // PATCH /posts/:id (partial update)
  // ──────────────────────────────────────────
  describe('PATCH /posts/:id', () => {
    it('partially updates a post title', () => {
      cy.request('PATCH', `${BASE}/posts/1`, { title: 'Patched Title' }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.title).to.eq('Patched Title');
      });
    });
  });

  // ──────────────────────────────────────────
  // DELETE /posts/:id
  // ──────────────────────────────────────────
  describe('DELETE /posts/:id', () => {
    it('deletes a post and returns 200', () => {
      cy.request('DELETE', `${BASE}/posts/1`).then((res) => {
        expect(res.status).to.eq(200);
      });
    });
  });

  // ──────────────────────────────────────────
  // GET /users — bonus
  // ──────────────────────────────────────────
  describe('GET /users', () => {
    it('returns 10 users with email addresses', () => {
      cy.request(`${BASE}/users`).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.length(10);
        res.body.forEach((user) => {
          expect(user.email).to.match(/@/);
        });
      });
    });
  });
});
