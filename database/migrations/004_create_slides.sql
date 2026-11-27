-- File: database/migrations/004_create_slides.sql
-- Purpose: Creates the slides table. A presentation contains ordered slides of three types:
--          content (title + text), activity (links to an activity) and pdf_page
--          (one page of the uploaded PDF; content holds the page number).
-- Screens: IS-04 (Presentation Editor)
-- Diagram: class diagram (Slide), ERD (Presentation contains Slide, Slide links to Activity)

CREATE TABLE IF NOT EXISTS slides (
  id SERIAL PRIMARY KEY,

  -- Composition: deleting a presentation deletes its slides
  presentation_id INTEGER NOT NULL REFERENCES presentations (id) ON DELETE CASCADE,

  title TEXT,
  content TEXT,

  -- Slide.order ("order" is a reserved word in SQL); 1 = first slide
  slide_order INTEGER NOT NULL,

  slide_type TEXT NOT NULL CHECK (slide_type IN ('content', 'activity', 'pdf_page')),

  -- Deleting an activity removes it from every presentation that uses it (IS-23)
  activity_id INTEGER REFERENCES activities (id) ON DELETE CASCADE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- An activity slide must point to an activity; other slides must not
  CHECK ((slide_type = 'activity') = (activity_id IS NOT NULL))
);

-- Loading a presentation's slides in order
CREATE INDEX IF NOT EXISTS slides_presentation_idx ON slides (presentation_id, slide_order);

-- Counting how many presentations use an activity
CREATE INDEX IF NOT EXISTS slides_activity_idx ON slides (activity_id);
