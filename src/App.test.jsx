import "@testing-library/jest-dom";
import { render, screen, within, waitFor } from "@testing-library/react";
import { it, expect, describe, jest } from "@jest/globals";

import App from "./App.jsx";
import userEvent from "@testing-library/user-event";

describe("testApp", () => {
    it("renderizza welcome", () => {
        render(<App />);
        const welcomeTitle = screen.getByText(/Storyline History!/i);

        expect(welcomeTitle).toBeInTheDocument();
    });
    it("renderizza 150 card", () => {
        render(<App />);
        const card = screen.queryAllByTestId("cardBook");
        expect(card).toHaveLength(150);
    });

    it("all'avvio non ci sono commenti singoli nel DOM", () => {
        render(<App />);
        const comments = screen.queryAllByTestId("singleComment");
        expect(comments).toHaveLength(0);
    });

    it("renderizza comment area", async () => {
        globalThis.fetch = jest.fn(() =>
            Promise.resolve({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            _id: "6984c673229be90015853b74",
                            comment: "molto bellooooo",
                            rate: 1,
                            elementId: "0316438960",
                            author: "abanobsaid49@gmail.com",
                            createdAt: "2026-02-05T16:33:55.646Z",
                            updatedAt: "2026-02-05T16:33:55.646Z",
                            __v: 0,
                        },
                        {
                            _id: "6989de7f2873cb00150f0275",
                            comment: "new comment last wish",
                            rate: 1,
                            elementId: "0316438960",
                            author: "elena.volpato@gmail.com",
                            createdAt: "2026-02-09T13:17:51.188Z",
                            updatedAt: "2026-02-09T13:17:51.188Z",
                            __v: 0,
                        },
                    ]),
            }),
        );

        render(<App />);
        const card = screen.queryAllByTestId("cardBook");
        const img = within(card[0]).queryByRole("img");
        await userEvent.click(img);
        const title = await screen.findByText(/Write a review/i);
        expect(title).toBeInTheDocument()
    });

    it("filtra i libri attraverso la navbar", async () => {
        render(<App />);
        const input = screen.getByPlaceholderText(/Cerca libri di storia/i);
        const initialCards = screen.queryAllByTestId("cardBook");
        expect(initialCards).toHaveLength(150);

        await userEvent.type(input, "Justice");
        const filtered = screen.queryAllByTestId("cardBook");
        expect(filtered.length).toBeLessThan(150);
        expect(filtered.length).toBeGreaterThan(0);

        filtered.forEach((card) => {
            expect(within(card).getByText(/Justice/i)).toBeInTheDocument();
        });
    });

    it("quando clicchi su un libro la sua immagine riceve un bordo rosso", async () => {
        render(<App />);
        const cards = screen.queryAllByTestId("cardBook");
        expect(cards.length).toBeGreaterThan(0);

        const firstCard = cards[0];
        const img = within(firstCard).getByRole("img");
        await userEvent.click(img);

        expect(img).toHaveClass("border-danger");
    });

    it("cliccando un secondo libro rimuove il bordo dal primo", async () => {
        render(<App />);
        const cards = screen.queryAllByTestId("cardBook");
        expect(cards.length).toBeGreaterThan(1);

        const firstImg = within(cards[0]).getByRole("img");
        const secondImg = within(cards[1]).getByRole("img");

        await userEvent.click(firstImg);
        expect(firstImg).toHaveClass("border-danger");

        await userEvent.click(secondImg);
        expect(secondImg).toHaveClass("border-danger");

        expect(firstImg).not.toHaveClass("border-danger");
    });

    it("mostra le recensioni caricate dopo il click su un libro", async () => {
        globalThis.fetch = jest.fn(() =>
            Promise.resolve({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            _id: "6984c673229be90015853b74",
                            comment: "molto bellooooo",
                            rate: 1,
                            elementId: "0316438960",
                            author: "abanobsaid49@gmail.com",
                            createdAt: "2026-02-05T16:33:55.646Z",
                            updatedAt: "2026-02-05T16:33:55.646Z",
                            __v: 0,
                        },
                        {
                            _id: "6989de7f2873cb00150f0275",
                            comment: "new comment last wish",
                            rate: 1,
                            elementId: "0316438960",
                            author: "elena.volpato@gmail.com",
                            createdAt: "2026-02-09T13:17:51.188Z",
                            updatedAt: "2026-02-09T13:17:51.188Z",
                            __v: 0,
                        },
                    ]),
            }),
        );

        render(<App />);
        const cards = screen.queryAllByTestId("cardBook");
        const img = within(cards[0]).getByRole("img");
        await userEvent.click(img);

        const comment1 = await screen.findByText(/molto bellooooo/i);
        const comment2 = await screen.findByText(/new comment last wish/i);
        expect(comment1).toBeInTheDocument();
        expect(comment2).toBeInTheDocument();
    });

    it("cancella un commento quando si clicca Delete", async () => {
        let comments = [
            { _id: "1", comment: "a", rate: 5, elementId: "0316438960" },
            { _id: "2", comment: "b", rate: 4, elementId: "0316438960" },
        ];
        globalThis.fetch = jest.fn((url, opts) => {
            if (opts && opts.method === "DELETE") {
                comments = comments.filter((c) => c._id !== "1");
                return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
            }
            return Promise.resolve({ ok: true, json: () => Promise.resolve(comments) });
        });

        render(<App />);
        const cards = screen.queryAllByTestId("cardBook");
        await userEvent.click(within(cards[0]).getByRole("img"));

        const delButtons = await screen.findAllByTestId("delete-btn");
        await userEvent.click(delButtons[0]); // Click the first delete button

        await waitFor(() => {
            expect(screen.queryByText('"a"')).toBeNull();
            expect(screen.getByText('"b"')).toBeInTheDocument();
        });
    });

    it("apre il form in modalità edit e invia PUT", async () => {
        const existing = { _id: "3", comment: "old", rate: 2, elementId: "0316438960" };
        globalThis.fetch = jest.fn((url, opts) => {
            if (opts && opts.method === "PUT") {
                return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
            }
            return Promise.resolve({ ok: true, json: () => Promise.resolve([existing]) });
        });

        render(<App />);
        const cards = screen.queryAllByTestId("cardBook");
        await userEvent.click(within(cards[0]).getByRole("img"));

        await screen.findByText(/old/);
        const editBtn = screen.getByText(/Edit/i);
        await userEvent.click(editBtn);

        const commentField = await screen.findByLabelText(/Your Comment/i);
        expect(commentField.value).toBe("old");
        await userEvent.clear(commentField);
        await userEvent.type(commentField, "updated");
        const sendButton = screen.getByRole("button", { name: /send/i });
        await userEvent.click(sendButton);
    });

});