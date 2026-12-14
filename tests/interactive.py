"""Optional smoke test. Run with Playwright for Python and its Chromium browser."""
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


def exercise(browser, width):
    errors = []
    page = browser.new_page(viewport={"width": width, "height": 860}, has_touch=width < 600,
                            reduced_motion="no-preference")
    page.set_default_timeout(8000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(URL)

    def click(selector):
        button = page.locator(selector).first
        if width < 600:
            button.tap()
        else:
            button.click()

    click("#btn-sound")
    click("#btn-expansions")
    click("#btn-exp-objects")
    click("#expansions > .btn-primary")
    page.evaluate("""() => {
        const shuffle = shuffleCards;
        shuffleCards = cards => cards.includes('player') ? cards : shuffle(cards);
        // Record actual motion requests even when an animation finishes between two clicks.
        window.flights = [];
        const animate = Element.prototype.animate;
        Element.prototype.animate = function(...args) {
            if (this.closest('#effect-layer')) flights.push(this.className);
            return animate.apply(this, args);
        };
    }""")
    click("#btn-start")
    for count in [4, 3, 2]:
        assert page.locator("#draft-cards button").count() == count
        click("#draft-cards button")
    page.wait_for_selector("#payment-confirm")
    assert page.locator("#payment-cards .pay-card").count() == 3
    click("#payment-confirm")
    assert page.evaluate("player.objects.length===3 && player.cash+player.objects.reduce((n,o)=>n+o.cost,0)===10")
    page.wait_for_selector(".room-door.highlight")
    # Keep the random object draft separate from the reproducible burial scenario.
    page.evaluate("player.objects = []; ai.objects = []")
    for _ in range(5):
        click(".room-door.highlight")
    page.wait_for_selector(".btn-action:enabled")
    assert page.evaluate("flights.some(n=>n.includes('print-flight checkin'))")
    page.evaluate("""() => {
        let id=0;
        const guest=name=>({...BASE_TRAVELERS.find(c=>c.name.endsWith('('+name+')')), id:'scenario'+ ++id});
        const slot=name=>({card: guest(name),buried:[]});
        player.cash=5;
        player.annexes=[makeBarnAnnex(),slot('Archbishop'),slot('Priest')];
        player.corpses=[guest('Mechanic'),guest('Representative')];
        player.hand=[guest('Novice'),guest('Baron')];
        ai.cash=5;
        renderUI();
    }""")
    click(".btn-action:nth-child(4)")
    click("#player-corpses .card")
    click("#player-corpses .card:nth-child(2)")
    click("#btn-confirm-targets")
    click("#player-annexes .highlight")
    click("#uncle-box-0 .uncle-annex-chip.highlight")
    click("#player-hand .highlight")
    click("#player-hand .highlight:nth-child(2)")
    click(".chapel-option input")
    assert page.locator("#player-hand .card:nth-child(2)").get_attribute("data-outcome") == "离店"
    click("#btn-confirm-action")
    page.wait_for_function("flights.filter(n=>n.includes('print-flight bury')).length===2")
    assert page.evaluate("""() => player.cash === 23 && ai.cash === 11 && player.hand.length === 1
        && annexBuriedCount(player)===1 && annexBuriedCount(ai)===1""")
    assert page.evaluate("""() => ['print-fleck','print-flight keep','print-flight spend'].every(
        kind=>flights.some(n=>n.includes(kind)))""")
    click("#game-screen .motion-switch")
    page.evaluate("flights.length=0; playEffect('rent','+1F',document.querySelector('.player-wealth-box'))")
    page.wait_for_timeout(100)
    assert page.evaluate("!flights.length && document.body.scrollWidth<=innerWidth")
    page.reload()
    assert page.locator("#setup-screen .motion-switch").get_attribute("aria-pressed") == "false"
    assert not errors, errors
    page.close()
    print("PASS", width, "draft, welcome, payments, burial, animation, reduced motion")


if __name__ == "__main__":
    with sync_playwright() as pw:
        engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
        browser = getattr(pw, engine).launch()
        for size in [1366, 390]:
            exercise(browser, size)
        browser.close()
