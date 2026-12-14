"""Playwright checks for the book, persistent progress, and the return to a custom table."""
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


def exercise(browser, width, url=URL):
    errors = []
    page = browser.new_page(viewport={"width": width, "height": 844},
                            has_touch=width < 600, reduced_motion="reduce")
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(7000)
    page.goto(url)

    def click(selector):
        element = page.locator(selector)
        if width < 600:
            element.tap()
        else:
            element.click()

    def reload_after(selector):
        with page.expect_navigation(wait_until="load"):
            click(selector)

    # Give free play a deliberately different preset from White Linen.
    click("#btn-sound")
    click("#btn-spectator-mode")
    click("#btn-pc-4")
    click("#btn-expansions")
    click("#btn-exp-objects")
    click("#expansions .btn-primary")
    click("#open-achievements")
    assert page.locator(".medal").count() == 15
    click("[data-view=missions]")
    for index in range(6):
        click(f"[data-chapter='{index}']")
        for level in ["heroic", "normal"]:
            click(f"[data-level={level}]")
            assert page.inner_text(".chapter-goal")
            assert page.evaluate("document.querySelector('#book-pages').scrollWidth <= document.querySelector('#book-pages').clientWidth")
    click("[data-chapter='0']")
    # Fix the final table before any automatic welcome steps run.
    page.evaluate("finishObjectSetup = () => {}")
    click("#start-challenge")
    assert page.evaluate("!spectatorMode && playerCount === 2 && gameLength === 'short' && !expansionOptions.objects")
    click("#mission-track summary")
    assert "20F" in page.inner_text("#mission-track div")
    page.evaluate("player.cash=20; renderUI()")
    assert page.get_attribute("#mission-track", "data-state") == "ready"
    page.evaluate("triggerGameOver(); triggerGameOver()")
    page.wait_for_selector("#gameover-modal[open] .chapter-outcome.pass")
    assert page.locator(".new-awards details").count() == 4
    assert page.evaluate("InnLedger.profile.games===1 && InnLedger.profile.stars.peace.normal===30")
    reload_after("#retry-mission")
    page.wait_for_selector("#mission-track summary")
    assert page.evaluate("InnLedger.status.difficulty==='heroic' && gameLength==='long' && InnLedger.profile.games===1")
    click("#btn-leave")
    reload_after("#leave-dialog .btn-primary")
    assert page.evaluate("playerCount===4 && spectatorMode && expansionOptions.objects && !expansionOptions.sound")
    assert page.inner_text("#open-challenges small") == "1/12"
    click("#setup-screen [data-lang=en]")
    click("#open-achievements")
    assert page.locator(".medal.earned").count() == 4
    assert "First Entry" in page.inner_text(".medals")
    click("[data-view=missions]")
    click("[data-chapter='5']")
    assert "Inheritance" in page.inner_text("#chapter-page")
    page.keyboard.press("Escape")
    page.wait_for_selector("#ledger-book", state="hidden")
    assert page.evaluate("document.body.scrollWidth<=innerWidth")
    assert page.evaluate("InnLedger.profile.games===1")
    assert not errors, errors
    print("PASS", width, "12 presets, settlement, retry, saved medals and table preferences")
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
        browser = getattr(pw, engine).launch()
        for size in (1366, 390):
            exercise(browser, size)
        browser.close()
