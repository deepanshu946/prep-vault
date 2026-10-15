-- OPTIONAL, run after schema.sql and only when the database has room (it adds roughly 15-30 MB; check Reports -> Database size first).
-- Without it, picking a subtopic still works: content_for walks the chapter in seq order through questions_chapter and keeps the matching rows
-- (about 30 rows read per row returned for a chapter with 30 subtopics). With it, the database goes straight to the subtopic.
create index if not exists questions_chapter_sub on questions (subject, chapter, (doc->>'subtopic'), seq) where live;
