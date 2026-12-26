/**
 * Story parser, host rewrite helpers, cookie domain guard, and admin auth.
 * Imported by suite 03 so the engine runner stays at five suites.
 */
export async function runStoryChecks(ctx) {
  const { assert, fs, path, ROOT, test } = ctx;

  await test("03.7 Story parser, subdomain cookies, and admin chapter auth", async () => {
    const { parseStoryMarkdown } = await import("@/features/story/lib/storyParser");
    const { shouldShareGenshuAuthCookie, getGenshuAuthCookieOptions } = await import("@/lib/supabase/cookieOptions");
    const { resolveStoryRewritePath, isStoryHostHeader, shouldSkipStoryRewrite } = await import("@/features/story/lib/storyHost");
    const { storyCanonicalUrl } = await import("@/features/story/lib/storyMetadata");
    const { authorizeStoryAdmin } = await import("@/features/story/lib/storyAdminAuth");
    const routeSrc = fs.readFileSync(path.join(ROOT, "src/app/api/story/admin/chapters/route.ts"), "utf8");
    assert.ok(routeSrc.includes("STORY_ADMIN_TOKEN") === false, "route must authorize through storyAdminAuth, not inline env reads");
    assert.ok(routeSrc.includes("authorizeStoryAdmin"), "admin route must call authorizeStoryAdmin");
    assert.ok(routeSrc.includes("parseStoryMarkdown"), "admin route must validate markdown through storyParser");

    const chapters = [
      ["prequel", "src/features/story/content/genshu-origin/00_prequel.md"],
      ["prologue", "src/features/story/content/genshu-origin/01_prologue.md"],
      ["chapter-1", "src/features/story/content/genshu-origin/02_chapter1.md"],
    ];

    for (const [slug, rel] of chapters) {
      const markdown = fs.readFileSync(path.join(ROOT, rel), "utf8");
      const parsed = parseStoryMarkdown(markdown);
      assert.equal(parsed.designerNotes.length, 4, `${slug} must extract 4 designer notes`);
      assert.equal(parsed.pureNovelText.includes("遊戲設計備註｜"), false, `${slug} pure novel must hide 遊戲設計備註｜`);
      assert.equal(parsed.pureNovelText.includes("專案規格與章節規劃"), false, `${slug} pure novel must hide 專案規格與章節規劃`);
      assert.ok(parsed.wordCount > 800, `${slug} word count should reflect novel body`);
      for (const note of parsed.designerNotes) {
        assert.ok(note.items.length >= 1, `${slug} note ${note.title} must normalize into list items`);
        assert.equal(note.items.join("").includes("\u000b"), false, `${slug} notes must strip vertical tabs`);
      }
    }

    const chapter1 = parseStoryMarkdown(
      fs.readFileSync(path.join(ROOT, "src/features/story/content/genshu-origin/02_chapter1.md"), "utf8")
    );
    assert.equal(chapter1.dynamicSlots.length, 1, "chapter 1 must extract the dynamic dialogue slot");
    assert.ok(
      chapter1.pureNovelText.includes("你的上升星座落在處女座"),
      "chapter 1 pure novel must keep the sample rising-sign dialogue"
    );
    assert.equal(
      chapter1.pureNovelText.includes("系統執行說明"),
      false,
      "chapter 1 pure novel must strip the dynamic-slot system instruction"
    );

    assert.equal(isStoryHostHeader("story.genshu.app"), true);
    assert.equal(isStoryHostHeader("story.localhost:3000"), true);
    assert.equal(isStoryHostHeader("www.genshu.app"), false);
    assert.equal(resolveStoryRewritePath("/"), "/story");
    assert.equal(resolveStoryRewritePath("/genshu-origin"), "/story/genshu-origin");
    assert.equal(resolveStoryRewritePath("/genshu-origin/chapter-1"), "/story/genshu-origin/chapter-1");
    assert.equal(shouldSkipStoryRewrite("/_next/static/chunk.js"), true);
    assert.equal(shouldSkipStoryRewrite("/api/health"), true);
    assert.equal(shouldSkipStoryRewrite("/story/genshu-origin"), true);
    assert.equal(shouldSkipStoryRewrite("/sitemap.xml"), true);
    assert.equal(storyCanonicalUrl(), "https://story.genshu.app/");
    assert.equal(storyCanonicalUrl("genshu-origin"), "https://story.genshu.app/genshu-origin");
    assert.equal(
      storyCanonicalUrl("genshu-origin", "chapter-1"),
      "https://story.genshu.app/genshu-origin/chapter-1"
    );

    assert.equal(shouldShareGenshuAuthCookie("genshu.app"), true);
    assert.equal(shouldShareGenshuAuthCookie("www.genshu.app"), true);
    assert.equal(shouldShareGenshuAuthCookie("story.genshu.app"), true);
    assert.equal(shouldShareGenshuAuthCookie("localhost"), false);
    assert.equal(shouldShareGenshuAuthCookie("127.0.0.1"), false);
    assert.equal(shouldShareGenshuAuthCookie("genshu-git-main.vercel.app"), false);
    assert.equal(getGenshuAuthCookieOptions("story.genshu.app").domain, ".genshu.app");
    assert.equal(getGenshuAuthCookieOptions("localhost").domain, undefined);
    assert.equal(getGenshuAuthCookieOptions("preview.vercel.app").domain, undefined);

    const prevToken = process.env.STORY_ADMIN_TOKEN;
    delete process.env.STORY_ADMIN_TOKEN;
    const missing = authorizeStoryAdmin(new Request("http://localhost/api/story/admin/chapters"));
    assert.equal(missing.ok, false);
    assert.equal(missing.status, 503, "admin auth must 503 when STORY_ADMIN_TOKEN is unset");

    process.env.STORY_ADMIN_TOKEN = "story-admin-test-token";
    const noAuth = authorizeStoryAdmin(new Request("http://localhost/api/story/admin/chapters"));
    assert.equal(noAuth.ok, false);
    assert.equal(noAuth.status, 401, "admin auth must 401 without bearer token");
    const badAuth = authorizeStoryAdmin(
      new Request("http://localhost/api/story/admin/chapters", {
        method: "POST",
        headers: { authorization: "Bearer wrong-token" },
      })
    );
    assert.equal(badAuth.ok, false);
    assert.equal(badAuth.status, 401, "admin auth must 401 on wrong token");
    const goodAuth = authorizeStoryAdmin(
      new Request("http://localhost/api/story/admin/chapters", {
        headers: { authorization: "Bearer story-admin-test-token" },
      })
    );
    assert.equal(goodAuth.ok, true, "admin auth must accept the configured bearer token");

    if (prevToken === undefined) delete process.env.STORY_ADMIN_TOKEN;
    else process.env.STORY_ADMIN_TOKEN = prevToken;
  });
}
