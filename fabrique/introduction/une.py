import asyncio, json; from playwright.async_api import async_playwright
async def f():
    async with async_playwright() as p:
        b = await p.chromium.launch(); g = await b.new_page(viewport=dict(width=1000, height=1860), device_scale_factor=2); await g.goto('file:///home/claude/essai/intro/une.html'); await g.evaluate('document.fonts.ready'); await g.wait_for_timeout(400)
        print(await g.evaluate("""()=>{const r=s=>{const b=document.querySelector(s).getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(v=>+v.toFixed(1))};return JSON.stringify({ph:r('.ph'),g:r('.g'),sp:r('.sp'),G:r('.G'),T:r('.T'),cols:r('.cols'),st:r('.st'),mast:r('.mast'),deck:r('.deck')})}"""))
        for v in ('base', 'sp', 'G', 'B', 'O', 'T', 'st'): await g.evaluate(f"document.body.dataset.v='{v}'"); await g.screenshot(path=f'calque_{v}.png')
        await b.close()
asyncio.run(f())
