"""Check the live action controls against deterministic legal and unaffordable targets."""
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()


def exercise(browser, width, height, count, url=URL, out=None):
    touch = width <= 950
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                            is_mobile=touch, reduced_motion="reduce")
    page.set_default_timeout(4500)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url, timeout=35000)

    def shot(name):
        page.wait_for_timeout(100)
        assert page.evaluate("document.body.scrollWidth <= innerWidth"), name
        if out:
            page.screenshot(path=Path(out) / f"desk-{name}-{width}.png")

    def click(selector):
        elem = page.locator(selector).first
        elem.tap() if touch else elem.click()

    click("#btn-sound")
    click(f"#btn-pc-{count}")
    page.evaluate("""() => {
        finishObjectSetup = () => {};
        startGame();
        turnOrder = ['player', ...aiUncles.map(u=>u.idx)];
        const guest = (rank, id) => ({...BASE_TRAVELERS.find(c=>c.rank===rank && c.role!=='police'), id});
        rooms.filter(isOpenRoom).forEach((r,i)=>r.occupant=guest([3,2,0,1,2,0,1,2][i], 'guest'+i));
        aiUncles.forEach((ai,i)=>{ai.cash=10+i; ai.checks=i+1});
        bistro=[{...player.hand[0],id:'farmer'}];
        startNightPhase();
    }""")
    assert page.locator("#seat-order button").count() == count
    assert page.locator('[data-seat="player"][aria-current=true]').count() == 1
    shot("board")
    click('#ai-speed')
    click('#ai-speed')
    assert page.evaluate('InnTable.speed===3')
    assert page.evaluate("""() => {
        const native = window.setTimeout;
        let delay;
        try {
            window.setTimeout = (_, ms) => { delay = ms };
            waitForAI(() => {},900);
        } finally { window.setTimeout = native; }
        return delay === 300;
    }""")
    click('#ai-speed')
    assert page.evaluate('InnTable.speed===1')
    click("#seat-order button:last-child")
    assert page.locator("#accounts[open] article").count() == count
    assert page.inner_text("#balance-list article:last-child b") == str(10+count-2+10*(count-1))+'F'
    shot("accounts")
    click("#accounts .dialog-close")
    click("#room-density")
    assert page.get_attribute('#room-density', 'aria-pressed') == 'true'
    click('[data-move="bribe"]')
    assert page.get_attribute("#room-1", "data-quote") == "差 1 张"
    assert page.get_attribute("#room-2", "data-quote") == "2 张帮工"
    shot("costs")
    # The target is marked aria-disabled, yet an accidental physical tap must keep the move open.
    page.locator('#room-1 .room-badge').click(force=True)
    assert page.evaluate("pendingAction.type === 'bribe' && !pendingAction.targets.length")
    click("#room-3 .room-badge")
    page.wait_for_selector("#free-move[open]")
    shot("free")
    click("#free-back")
    page.wait_for_function("!pendingAction.type")
    assert page.evaluate("player.hand.length===2 && rooms[2].occupant != null && actionNumber===1")
    click('[data-move="bribe"]')
    click('#room-2 .room-badge')
    assert page.is_disabled('#btn-confirm-action')
    click('#player-hand .highlight')
    click('#btn-fill-helpers')
    assert page.evaluate("pendingAction.selectedHelpers.length===2 && player.hand.length===2")
    shot("payment")
    click('#btn-fill-helpers')
    assert page.evaluate("pendingAction.selectedHelpers.length===1 && pendingAction.selectedHelpers[0]===player.hand[0]")
    click('#btn-fill-helpers')
    if touch:
        click('[data-zone="rooms"]')
        page.wait_for_timeout(180)
        assert page.evaluate("document.querySelector('#room-1').getBoundingClientRect().top < innerHeight")
        click('[data-zone="hand"]')
    page.evaluate("advanceTurn=()=>{}")
    click('#btn-confirm-action')
    assert page.evaluate("player.hand.length===1 && player.hand[0].id==='guest1' && bistro.length===3")
    page.evaluate('runActionStep()')
    click('[data-move="bribe"]')
    click('#peasant-bribe-list button')
    click('#free-confirm')
    page.wait_for_function("player.hand.length===2 && bistro.length===2")
    assert not errors, errors
    print("PASS",width,height,count,"balances, costs, cancellation, auto-fill, free confirmation",flush=True)
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = getattr(pw,sys.argv[1] if len(sys.argv)>1 else 'chromium').launch()
        for w,h,n in [(1440,900,4),(390,844,2),(320,568,4),(844,390,3)]:
            exercise(browser,w,h,n,out=sys.argv[2] if len(sys.argv)>2 else None)
        browser.close()
