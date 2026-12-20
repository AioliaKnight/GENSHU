import { NextResponse } from "next/server";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

/**
 * Permanent Self-Service Account & Cloud Data Deletion (Apple Guideline 5.1.1(v))
 * Verifies the caller's live Supabase Auth session, deletes the user via the
 * server-only admin client (`ON DELETE CASCADE` clears all user vault & entitlement rows),
 * and signs out the session cookie.
 */
export async function DELETE() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Supabase Auth 尚未啟用。" },
      { status: 503 }
    );
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { ok: false, error: "請先登入帳號後再執行刪除。" },
      { status: 401 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "伺服器尚未設定帳號刪除密鑰，請寄信至 privacy@genshu.app，我們將於 7 個工作日內協助刪除。",
      },
      { status: 503 }
    );
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError) {
    return NextResponse.json(
      { ok: false, error: "刪除帳號時發生錯誤，請稍後再試或聯繫客服。" },
      { status: 500 }
    );
  }

  await supabase.auth.signOut().catch(() => {});

  return NextResponse.json({
    ok: true,
    message: "已永久刪除您的 GENSHU 帳號與所有雲端同步紀錄。",
  });
}
