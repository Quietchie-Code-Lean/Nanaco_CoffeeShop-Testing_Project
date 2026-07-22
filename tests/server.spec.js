const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {

    it("GET /cafes returns status 200 and an array with cafes", async () => {

        const response = await request(server)
            .get("/cafes")
            .send();

        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toBeInstanceOf(Object);

    });



    it("DELETE /cafes/:id returns 404 when the cafe does not exist", async () => {

        const response = await request(server)
            .delete("/cafes/999")
            .set("Authorization", "token")
            .send();

        expect(response.statusCode).toBe(404);

    });


    it("POST /cafes adds a new cafe and returns status 201", async () => {

        const newCafe = {
            id: 5,
            nombre: "Flat White"
        };

        const response = await request(server)
            .post("/cafes")
            .send(newCafe);

        expect(response.statusCode).toBe(201);
        expect(response.body).toContainEqual(newCafe);

    });

    it("PUT /cafes/:id returns 400 when parameter id is different from payload id", async () => {

        const updatedCafe = {
            id: 2,
            nombre: "Updated Cafe"
        };

        const response = await request(server)
            .put("/cafes/1")
            .send(updatedCafe);

        expect(response.statusCode).toBe(400);

    });


});
