-- migration_029_milan_chat.sql  (v19.13)
-- Saves the "chat about this match" conversations of Kundli Milan, one conversation per (user, kundli 1, kundli 2).
-- Run once in the Supabase SQL editor. Safe to run twice. The app keeps working without it (the chat just is not saved).
-- NOTE: the wallet migration (v20-wip, "029_wallet") has to be renumbered to 030.

CREATE TABLE IF NOT EXISTS milan_chats (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  kundli_id_1 UUID NOT NULL REFERENCES saved_kundlis(id) ON DELETE CASCADE,
  kundli_id_2 UUID NOT NULL REFERENCES saved_kundlis(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS milan_chats_user_pair_idx ON milan_chats (user_id, kundli_id_1, kundli_id_2, created_at DESC);

CREATE TABLE IF NOT EXISTS milan_chat_messages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id    UUID NOT NULL REFERENCES milan_chats(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  role       TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content    TEXT NOT NULL,
  model      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS milan_chat_messages_chat_idx ON milan_chat_messages (chat_id, created_at);

ALTER TABLE milan_chats          ENABLE ROW LEVEL SECURITY;
ALTER TABLE milan_chat_messages  ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage own milan chats"    ON milan_chats;
DROP POLICY IF EXISTS "Users manage own milan messages" ON milan_chat_messages;
CREATE POLICY "Users manage own milan chats"    ON milan_chats         FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users manage own milan messages" ON milan_chat_messages FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
-- Deleting a kundli, a profile or the "नई बातचीत" button removes the conversation (ON DELETE CASCADE / DELETE).
