
const db = require("../config/db");

// CREATE NOTE
const createNote = (req, res) => {
    const { content, expiresInSeconds, burnAfterRead } = req.body;

    // Validate content
    if (
        typeof content !== "string" ||
        !content.trim()
    ) {
        return res.status(400).json({
            message: "Content must be a non-empty string"
        });
    }

    // Validate expiration time
    if (
        !Number.isInteger(expiresInSeconds) ||
        expiresInSeconds <= 0
    ) {
        return res.status(400).json({
            message: "expiresInSeconds must be a positive integer"
        });
    }

    // Validate burnAfterRead
    if (
        burnAfterRead !== undefined &&
        typeof burnAfterRead !== "boolean"
    ) {
        return res.status(400).json({
            message: "burnAfterRead must be a boolean"
        });
    }

    const expiresAt = new Date(
        Date.now() + expiresInSeconds * 1000
    );

    const sql = `
        INSERT INTO notes (content, expires_at, burn_after_read)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [content.trim(), expiresAt, burnAfterRead ?? false],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            res.status(201).json({
                id: result.insertId,
                expiresAt: expiresAt
            });
        }
    );
};


// GET NOTE
const getNote = (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            message: "Invalid note ID"
        });
    }

    const sql = "SELECT * FROM notes WHERE id = ?";

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        const note = results[0];

        const remainingMilliseconds =
            new Date(note.expires_at).getTime() - Date.now();

        // Check expiration
        if (remainingMilliseconds <= 0) {

            db.query(
                "DELETE FROM notes WHERE id = ?",
                [id],
                (err) => {
                    if (err) {
                        console.log("Delete expired note error:", err);
                    }
                }
            );

            return res.status(410).json({
                message: "Note has expired"
            });
        }

        const remainingSeconds = Math.ceil(
            remainingMilliseconds / 1000
        );

        // Burn after read
        if (note.burn_after_read) {

            db.query(
                "DELETE FROM notes WHERE id = ?",
                [id],
                (err) => {

                    if (err) {
                        return res.status(500).json({
                            message: "Database error"
                        });
                    }

                    return res.status(200).json({
                        id: note.id,
                        content: note.content,
                        remainingSeconds: remainingSeconds
                    });
                }
            );

        } else {

            res.status(200).json({
                id: note.id,
                content: note.content,
                remainingSeconds: remainingSeconds
            });

        }

    });
};


// DELETE NOTE
const deleteNote = (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            message: "Invalid note ID"
        });
    }

    const sql = "DELETE FROM notes WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    });
};


module.exports = {
    createNote,
    getNote,
    deleteNote
};
