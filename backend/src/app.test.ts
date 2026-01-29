import request from "supertest";
import { app, resetTasks } from "./app.js";

describe("Task API", () => {
  beforeEach(() => {
    resetTasks([
      { id: 1, title: "Buy milk", completed: false },
      { id: 2, title: "Call the doctor", completed: false },
    ]);
  });

  describe("GET /api/tasks", () => {
    it("should return all tasks", async () => {
      const response = await request(app).get("/api/tasks");

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(response.body[0]).toEqual({
        id: 1,
        title: "Buy milk",
        completed: false,
      });
    });

    it("should return empty array when no tasks exist", async () => {
      resetTasks([]);
      const response = await request(app).get("/api/tasks");

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
  });

  describe("POST /api/tasks", () => {
    it("should create a new task", async () => {
      const newTask = { title: "New task" };
      const response = await request(app).post("/api/tasks").send(newTask);

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        title: "New task",
        completed: false,
      });
      expect(response.body.id).toBeDefined();
    });

    it("should trim whitespace from task title", async () => {
      const newTask = { title: "  Spaced task  " };
      const response = await request(app).post("/api/tasks").send(newTask);

      expect(response.status).toBe(201);
      expect(response.body.title).toBe("Spaced task");
    });

    it("should return 400 if title is empty", async () => {
      const response = await request(app)
        .post("/api/tasks")
        .send({ title: "" });

      expect(response.status).toBe(400);
      expect(response.body.message).toBeDefined();
    });

    it("should return 400 if title is only whitespace", async () => {
      const response = await request(app)
        .post("/api/tasks")
        .send({ title: "   " });

      expect(response.status).toBe(400);
      expect(response.body.message).toBeDefined();
    });

    it("should return 400 if title is missing", async () => {
      const response = await request(app).post("/api/tasks").send({});

      expect(response.status).toBe(400);
      expect(response.body.message).toBeDefined();
    });
  });
});
