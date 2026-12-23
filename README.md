# Noel

Leave something under someone's tree: a letter, a photo, your voice, a promise or a link, wrapped and sent as a link. English and Spanish.

- `index.html`, `es.html`, `app.css`, `app.js`: the site. No build step. `es.html` is `index.html` with Spanish link-preview tags; change both together.
- `api/gift.js`: serves `/g/<id>` with that gift's names in the link preview.
- `supabase/`: the database and the `noel` function that stores and returns gifts. Tables and files are closed to the public; only the function reaches them. Gifts are deleted after 31 January 2027.
- `source/room/`: the Blender scene (`room.py`) and the script that turns its renders into the site's pictures (`web.py`).

Links from the first version (`/#n=...`) still open.
