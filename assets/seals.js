// Engraved charges occupy a 64-unit field. No shared SVG ids, fonts or external art.
(() => {
    const enamels = {
        green: ['#28564e', '#143733'],
        blue: ['#345472', '#1b3349'],
        red: ['#984438', '#622927'],
        amber: ['#89572d', '#532f22'],
        violet: ['#65506d', '#382d46']
    };
    const shields = { peace: 'green', crew: 'blue', guild: 'amber', crypt: 'violet', bank: 'green', crown: 'red' };
    const medals = {
        first: 'amber', solitary: 'red', sweep: 'blue', builder: 'green', rainbow: 'violet',
        double: 'blue', vault: 'green', cap: 'amber', grave: 'violet', truce: 'blue',
        trade: 'green', fame: 'red', seal: 'amber', laurels: 'green', legend: 'red'
    };

    window.sealArt = function sealArt(key, state = 'open') {
        const locked = state === 'locked';
        const heroic = state === 'heroic';
        const gilded = heroic || state === 'earned';
        const shield = Object.prototype.hasOwnProperty.call(shields, key);
        const family = shield ? shields[key] : Object.prototype.hasOwnProperty.call(medals, key) ? medals[key] : 'amber';
        const [field, shade] = locked ? ['#40474d', '#2c3237'] : heroic ? ['#a2372d', '#651f22'] : enamels[family];
        const ink = locked ? '#171c22' : '#1a1517';
        const paper = locked ? '#bfc3c4' : '#fff1ce';
        const gold = locked ? '#838a8e' : gilded ? '#ffce67' : '#deb070';
        const brass = locked ? '#575e64' : gilded ? '#b37435' : '#97633c';
        const ruby = locked ? '#666c71' : '#bd4737';

        const path = (d, fill = paper, width = 3) => `<path d="${d}" fill="${fill}" stroke-width="${width}"/>`;
        const cut = (d, fill = ink) => path(d, fill, 0);
        const line = (d, width = 2.3) => path(d, 'none', width);
        const disk = (x, y, r, fill = gold, width = 2.7) =>
            `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${width}"/>`;
        const mirror = (art, span = 64) => art + `<g transform="translate(${span}) scale(-1 1)">${art}</g>`;
        const star = (x, y, r, color = paper) => cut(`M${x} ${y-r}l${.3*r} ${.7*r} ${.7*r} ${.3*r} ${-.7*r} ${.3*r} ${-.3*r} ${.7*r} ${-.3*r} ${-.7*r} ${-.7*r} ${-.3*r} ${.7*r} ${-.3*r}Z`, color);
        // A heraldic shield distinguishes the scenarios from the round achievement tokens.
        const rim = gilded ? gold : brass;
        const frame = shield
            ? path('M50 2 76 8 95 8 93 48Q90 79 50 98Q10 79 7 48L5 8H24Z', rim, 3.5)
                + cut('M50 4 25 10H7L14 17 50 11 84 17 93 10 75 10Z', gilded ? paper : gold)
                + path('M50 11 73 16H86L84 47Q81 73 50 88Q19 73 16 47L14 16H27Z', field, 3.2)
                + cut('M18 24 42 34 19 39 41 44 21 55 45 51 31 70 49 56 50 86Q79 70 82 47L84 19 67 35 67 21 53 34 50 13 44 33Z', shade)
                + mirror(cut('M9 14 13 18 14 46 17 58 12 48Z M18 62 31 77 44 88 31 81Z', gilded ? brass : ink), 100)
            : path('M50 2 69 6 84 16 94 31 98 50 94 69 84 84 69 94 50 98 31 94 16 84 6 69 2 50 6 31 16 16 31 6Z', rim)
                + cut('M4 50 8 31 18 17 32 8 50 4 68 8 82 17 94 36 72 27 35 25Z', gilded ? paper : gold)
                + disk(50, 50, 40, field, 3.2)
                + cut('M13 46 38 53 17 63 42 60 28 79 47 66 50 88Q84 85 88 50L74 57 84 34 63 45 62 17 50 37 37 16 41 36 20 29 31 43Z', shade)
                + mirror(cut('M9 36 16 23 24 16 16 27Z M8 58 13 68 20 79 12 71Z M21 81 40 91 32 91Z', ink));
        const fittings = mirror(path('M4 45 10 50 5 55 1 50Z', gold, 1.7), 100)
            + (heroic
                ? path('M34 6 44 11 50 1 56 11 66 6 62 18H38Z', gold, 2.4) + cut('M50 7 53 12 50 16 47 12Z', ruby)
                : path('M50 1 57 8 50 15 43 8Z', gilded ? ruby : gold, 2))
            + (gilded
                ? path('M34 81 46 85 50 80 54 85 66 81 57 93 50 99 43 93Z', gold, 2)
                    + cut('M50 86 53 90 50 95 47 90Z', ruby)
                    + mirror(star(20, 27, 5) + star(24, 62, 4), 100)
                : path('M50 84 56 90 50 97 44 90Z', gold, 2));

        function charge() {
            switch (key) {
                case 'peace': // Dove with an olive sprig
                    return path('M23 37Q7 24 12 4L24 13 25 8Q40 19 37 30L45 23Q57 21 55 30L62 33 51 36Q46 54 27 49L14 57 15 50 4 47Z')
                        + cut('M15 13 28 28 16 21 30 37 23 35Q34 42 35 28L31 30Z M25 46 43 40 37 46Z')
                        + disk(50, 28, 1.8, ink, 0)
                        + cut('M51 34 60 33 55 30Z', gold)
                        + path('M55 35Q60 46 46 54', 'none', 1.8)
                        + cut('M55 44Q44 42 47 36Q54 37 55 44M54 48Q64 47 62 40Q56 41 54 48M50 51 49 45 45 45Z', gold);
                case 'crew':
                    return path('M29 36 37 32 35 17Q41 7 51 14L53 24 49 32Q61 35 61 44L45 55 29 48Z', gold)
                        + cut('M34 18 42 11 51 14 54 22 42 19 40 26 35 24Z M46 34 52 32 43 43Z')
                        + path('M5 43Q6 36 16 33L14 21Q12 10 23 10Q34 10 33 20L31 33Q45 36 44 54L23 59 6 49Z')
                        + path('M7 20 13 16 16 6 29 4 34 16 40 19Z', gold)
                        + cut('M13 23 23 25 21 28 18 28Z M26 25 32 22 30 27 26 27Z M12 34 23 43 35 33 27 56 21 56Z')
                        + line('M12 42 15 50M34 49 36 44', 1.7);
                case 'guild':
                    return path('M14 50 39 18 49 25 24 58 16 56Z', gold)
                        + cut('M20 54 42 28 24 55Z', brass)
                        + path('M13 19Q23 1 38 12L53 22 48 25 54 29 59 28 50 41 39 34 42 29 30 20Q24 16 13 19Z')
                        + cut('M21 15 29 11 41 20 36 19 42 25 30 17Z M48 27 44 34 51 36 53 32Z', brass)
                        + path('M6 34 10 29 33 45 32 49Z', paper, 2.3)
                        + star(13, 23, 6, gold) + star(43, 48, 6);
                case 'crypt':
                    return path('M13 49 15 20Q15 7 31 6Q47 6 48 20L51 49Z')
                        + cut('M38 10Q47 17 45 26L48 46 17 46 19 43 42 39 39 35 44 32Z', gold)
                        + cut('M28 14 35 14 34 20 42 20 41 26 34 25 34 37 28 37 29 25 21 26 21 20 29 20Z')
                        + line('M16 30 22 33 19 37 23 39', 1.7)
                        + path('M10 46 53 45 57 53 31 57 7 52Z', gold)
                        + cut('M11 51 52 48 53 51 32 54Z', brass)
                        + star(53, 14, 6);
                case 'bank':
                    return path('M22 21 14 8 26 11 32 3 37 11 50 7 42 22Q63 40 53 50Q48 57 32 57Q7 56 8 44Q8 33 22 21Z', gold)
                        + cut('M12 44Q12 34 25 24L20 33 26 30 18 48Z M42 25Q65 52 33 54L46 49 42 48 48 44Z M23 13 28 20 25 20Z', brass)
                        + path('M20 18 44 17 46 23 20 24Z', ruby, 2.3)
                        + path('M25 30 42 29 41 35 33 34 33 38 39 37 39 42 33 42 33 49 27 49Z', paper, 2)
                        + star(54, 21, 6);
                case 'crown':
                    return path('M6 20 21 29 32 8 43 29 58 20 50 48 14 48Z', gold)
                        + cut('M10 25 17 41 25 42 21 32Z M32 13 27 31 33 23 40 30Z M44 34 39 42 48 40 55 25Z', brass)
                        + path('M32 23 39 33 32 42 25 33Z', ruby, 2.4)
                        + cut('M32 26 31 34 28 33Z', paper)
                        + path('M13 42H51V50L32 54 13 50Z', gold)
                        + line('M18 47H25M39 47H46', 2)
                        + disk(6, 19, 4, paper) + disk(58, 19, 4, paper) + disk(32, 8, 4.5, paper);
                case 'first': // The inn opens
                    return path('M13 53V25L32 10 51 25V53Z')
                        + path('M4 26 32 4 43 13 43 8H51V19L60 27 54 32 32 16 9 32Z', ruby)
                        + cut('M24 54V39A8 8 0 0 1 40 39V54Z M17 31H21V40H17Z M43 31H47V40H43Z')
                        + cut('M28 51V37L34 35V48Z', gold)
                        + line('M10 54H54', 4) + disk(32, 24, 3, gold, 2);
                case 'solitary':
                    return path('M15 12H5Q5 31 24 33H40Q59 31 59 12H49V19H53Q48 29 38 26H28Q15 29 11 19H15Z', gold, 2.5)
                        + path('M13 7H51Q49 32 36 37V43L46 49 45 54H19L18 49 28 43V37Q15 34 13 7Z', gold)
                        + cut('M17 10Q20 32 30 32L22 11Z M23 50H41L33 46Z', paper)
                        + cut('M26 19 33 13H36V27L40 30H27L31 27V20Z');
                case 'sweep':
                    return path('M10 26 4 20 13 14 17 24 26 27 32 17 39 27 48 24 52 14 61 20 54 26 58 46 40 53 32 44 24 53 6 46Z', gold)
                        + mirror(path('M8 32 21 28 24 43 12 46Z', paper, 2) + cut('M12 34 18 32 18 38 14 40Z'))
                        + path('M18 18 32 3 46 18 46 36 32 58 18 36Z')
                        + cut('M30 14 36 14 28 29 34 29 34 22 39 22 39 29 42 29 42 35 39 35 39 42 33 42 33 35 22 35Z');
                case 'builder':
                    return path('M7 40 24 30 53 34 57 47 34 57 8 51Z', ruby)
                        + line('M7 40 34 46 54 36M34 46V56M19 43V52M46 41V51')
                        + path('M13 16 40 7 49 31 16 43Z')
                        + cut('M16 18 38 11 19 30Z', gold)
                        + line('M19 34 36 28 41 35', 3.5)
                        + path('M37 29 51 21 56 27 42 36Z', gold, 2.5);
                case 'rainbow': {
                    const colors = locked ? [paper, gold, brass, shade] : ['#eb6953', '#65adcf', '#bd8ecd', '#6ab28a'];
                    return path('M32 2 53 11 62 32 53 53 32 62 11 53 2 32 11 11Z', gold)
                        + colors.map((color, i) => `<g transform="rotate(${90*i} 32 32)">`
                            + path('M32 7 46 19 32 32 18 19Z', color, 2.5)
                            + cut('M32 10 22 19 27 19Z', paper) + '</g>').join('')
                        + star(32, 32, 13);
                }
                case 'double':
                    return mirror(path('M6 19 25 9 42 42 22 53Z', gold) + cut('M11 21 24 13 32 36Z', brass))
                        + path('M21 19 43 19 45 56 19 56Z')
                        + cut('M24 32Q24 24 33 24Q42 25 39 34L31 43H39V49H25V44L34 33Q35 27 30 31L29 34Z');
                case 'vault':
                    return path('M4 25 38 7 51 32 15 51Z', gold)
                        + path('M7 19 61 24 54 51 3 45Z')
                        + line('M13 27 33 29M12 34 26 36M13 40 36 42')
                        + disk(46, 37, 9, ruby, 2.4)
                        + star(46, 37, 6);
                case 'cap':
                    return path('M11 18Q18 12 38 17V48Q20 55 11 48Z', gold)
                        + line('M11 24Q22 28 38 24M11 32Q22 36 38 32M11 40Q22 44 38 40')
                        + path('M11 17Q23 7 38 17Q33 24 11 19Z', paper, 2.4)
                        + disk(42, 41, 16) + disk(42, 41, 11, brass, 1.8)
                        + cut('M36 34H49V38H42V41H47V44H42V49H37Z', paper)
                        + star(48, 16, 10);
                case 'grave':
                    return path('M14 18Q16 5 33 5Q52 6 52 25L50 38 44 41 43 53 31 59 20 54 20 45 12 41Z')
                        + cut('M14 33 16 19 20 12 19 32 24 40 16 39Z M38 9Q52 13 48 34L46 21 43 25Z', gold)
                        + mirror(cut('M17 29 29 26Q30 40 20 36Z'))
                        + cut('M32 34 36 42 28 42Z M24 47H40L38 50H26Z')
                        + line('M26 49V55M32 49V57M38 49V54M35 7 31 14 36 17 33 21', 2);
                case 'truce':
                    return path('M31 24 30 17Q29 9 36 2Q47 15 39 22L33 26Z', gold)
                        + path('M14 20Q32 23 49 19L46 51 31 56 16 52Z')
                        + cut('M40 23 45 22 43 49 29 53 38 46Z', gold)
                        + path('M13 20Q31 22 50 18L48 28 42 27Q40 40 35 39L32 28 24 27Q20 44 17 34Z', paper, 2.3)
                        + line('M32 21V15') + star(19, 10, 6) + star(51, 39, 7, gold);
                case 'trade':
                    return path('M5 30Q14 6 39 11L41 4 57 20 37 28 39 21Q20 16 5 30Z', gold)
                        + path('M59 34Q50 58 25 53L23 60 7 44 27 36 25 43Q44 48 59 34Z')
                        + disk(32, 32, 12) + cut('M32 24 38 32 32 40 26 32Z', brass);
                case 'fame':
                    return path('M10 41 22 39 29 21 36 4 43 23 47 43 32 56Z', gold)
                        + cut('M22 42 31 51 39 44 33 37 35 25Z', ruby)
                        + path('M5 31Q19 25 24 12L31 36 30 53Q19 55 5 31Z')
                        + path('M60 19Q48 27 41 18L35 38 33 55Q52 52 60 19Z')
                        + cut('M12 33 22 31 18 36 26 35 26 48Z M52 29 40 42 47 39 37 50Z', brass);
                case 'seal':
                    return path('M18 34 36 36 23 61 19 52 8 53Z M32 36 48 33 56 52 46 51 42 61Z', ruby)
                        + path('M32 4 41 9 50 11 51 19 56 27 50 36 47 44 38 45 31 49 23 44 14 42 12 33 7 26 12 18 14 10 24 9Z', gold)
                        + disk(32, 26, 16, ruby, 2.5)
                        + cut('M19 26 24 23 30 28 40 16 45 21 30 37Z', paper);
                case 'laurels':
                    return mirror(path('M34 54Q7 50 10 19Q8 12 20 7Q22 14 13 21Q12 32 19 41L31 50 36 55Z', gold, 2)
                        + path('M13 35Q3 31 4 21Q12 24 13 35Z M22 47Q9 47 6 37Q18 37 22 47Z M29 52Q20 59 14 51Q23 47 29 52Z M15 39Q11 25 21 21Q23 32 15 39Z', gold, 2))
                        + path('M32 12 37 24 49 25 40 33 43 46 32 39 21 46 24 33 15 25 27 24Z', paper, 2.3)
                        + cut('M32 18V32L39 41 32 37 24 41 32 31 21 27 29 27Z', brass);
                case 'legend':
                default:
                    return path('M5 19Q18 15 32 24Q44 14 59 19L57 50Q43 47 32 55Q21 49 7 51Z', gold)
                        + path('M10 14Q21 12 32 21Q45 11 54 14V44Q43 41 32 50Q23 43 10 45Z')
                        + line('M32 21V50M15 26 26 29M15 33 26 36M38 36 48 32')
                        + path('M25 14 29 3 36 10 44 5 43 17 33 23Z', gold, 2.2)
                        + path('M35 44 40 40 45 39V59L40 54 35 60Z', ruby, 2);
            }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" class="seal-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">`
            + frame + fittings + `<g transform="translate(18 ${shield ? 15 : 18})">${charge()}</g></svg>`;
    };
})();
