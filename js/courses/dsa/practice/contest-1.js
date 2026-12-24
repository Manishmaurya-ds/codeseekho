// DSA › Contest and interview sets › Contest set 1 (easy). Original wording and data for CodeSeekho.
import { c, p, h, tip, quiz, mcq, prog, lesson } from '../kit.js';

export default lesson('contest-1', 'Contest set 1: first contests', 'Contest set 1: pehle contests',
  p(`In online programming contests every problem has a **difficulty**, from beginner to nearly impossible. The problems here are of the **easiest two levels**, told with our own stories and numbers.

What is special about these problems:

- The story hides a **very short** solution. Ten lines are usually enough.
- Look for the **pattern**: parity, remainder, first/last, counting.
- Many tasks have \`t\` test cases in one input: \`for _ in range(int(input())):\`.
- Edge cases decide: n = 1, everything equal, the largest values.

Goal: solve each one in less than ten minutes. If you can do all of them, you are ready for your first beginner contest.`,
    `Online programming contests mein har problem ki **difficulty** hoti hai, beginner se lekar lagbhag namumkin tak. Yahan ke problems **sabse aasaan do levels** ke hain, hamari apni kahaniyon aur numbers ke saath.

In problems mein khaas kya hai:

- Kahani ek **bahut chhota** solution chhupati hai. Aksar das lines kaafi.
- **Pattern** dhoondho: parity, remainder, pehla/aakhri, ginti.
- Kai tasks mein ek input mein \`t\` test cases: \`for _ in range(int(input())):\`.
- Edge cases faisla karte hain: n = 1, sab barabar, sabse badi values.

Goal: har ek das minute se kam mein. Sab ho jaayein to tum apne pehle beginner contest ke liye taiyaar ho.`),
  quiz(
    mcq('How many 1 × 2 tiles fit at most into an m × n rectangle?', 'm × n rectangle mein zyada se zyada kitni 1 × 2 tiles?', ['m·n // 2', 'm + n', 'm·n', '(m // 2)·(n // 2)'], 0, 'Only at most one cell stays free.', 'Zyada se zyada ek cell khaali rehta hai.'),
    mcq('⌈a / b⌉ for positive integers in Python without floats?', 'Python mein bina floats ⌈a / b⌉ (positive integers)?', ['(a + b - 1) // b', 'a // b + 1', 'round(a / b)', 'a % b'], 0, 'a // b + 1 is wrong when b divides a.', 'b, a ko divide kare to a // b + 1 galat hai.'),
  ),

  h('Level 1: the easiest', 'Level 1: sabse aasaan'),
  prog({ en: '**The melon.** Can a melon of w kg be cut into two parts that both weigh an even number of kilos (each > 0)? Print `YES` or `NO`.', hi: '**Kharbooja.** Kya w kg ka kharbooja do hisson mein kat sakta hai jo dono even kilo (har ek > 0) ke hon? `YES` ya `NO` print karo.',
    sol: c`w = int(input())
print("YES" if w % 2 == 0 and w > 2 else "NO")`, inputs: ['10', '2', '7'], gen: 'str(R.randint(1, 20))' }),
  prog({ en: '**Paving the square.** A square of n × m metres is paved with a × a stones. Stones can\'t be cut, but may stick out. Read `n m a`, print the fewest stones.', hi: '**Chowk ka farsh.** n × m metre ka chowk a × a pattharon se. Patthar kat nahi sakte, bahar nikal sakte hain. `n m a` padho, kam se kam patthar print karo.',
    sol: c`n, m, a = map(int, input().split())
print(-(-n // a) * -(-m // a))`, inputs: ['7 5 3', '1000000000 1000000000 1'], gen: 'f"{R.randint(1, 50)} {R.randint(1, 50)} {R.randint(1, 12)}"' }),
  prog({ en: '**Next round.** n people in falling order of points; everybody with at least the points of place k **and** more than 0 points goes on. Read `n k` and the points; print how many go on.', hi: '**Agla round.** n log points ke ghat-te kram mein; jagah k jitne ya zyada points **aur** 0 se zyada wale aage jaate hain. `n k` aur points padho; kitne aage jaate hain, print karo.',
    sol: c`n, k = map(int, input().split())
a = list(map(int, input().split()))
print(sum(x >= a[k - 1] and x > 0 for x in a))`, inputs: ['7 3\n12 9 9 9 5 3 1', '3 2\n0 0 0'], gen: '(lambda n: f"{n} {R.randint(1, n)}\\n" + " ".join(map(str, sorted((R.randint(0, 6) for _ in range(n)), reverse=True))))(R.randint(1, 9))' }),
  prog({ en: '**The tiny language.** The only variable x begins with 0. Each line is `x++`, `++x`, `x--` or `--x`. Read n and the lines; print x.', hi: '**Chhoti si language.** Ek hi variable x, 0 se shuru. Har line `x++`, `++x`, `x--` ya `--x`. n aur lines padho; x print karo.',
    sol: c`x = 0
for _ in range(int(input())):
    x += 1 if "+" in input() else -1
print(x)`, inputs: ['4\n++x\nx--\nx++\nx++'], gen: '(lambda n: f"{n}\\n" + "\\n".join(R.choice(["x++", "++x", "x--", "--x"]) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**One in the middle.** A 5 × 5 table contains a single 1, otherwise 0. One move swaps two neighbouring rows or columns. Read the table; print the fewest moves to bring the 1 into the centre.', hi: '**Ek beech mein.** 5 × 5 table mein ek hi 1, baaki 0. Ek move do padosi rows ya columns badalta hai. Table padho; 1 ko beech mein laane ke kam se kam moves print karo.',
    sol: c`for i in range(5):
    row = input().split()
    if "1" in row:
        print(abs(i - 2) + abs(row.index("1") - 2))`, inputs: ['0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n1 0 0 0 0\n0 0 0 0 0'], gen: '(lambda k: "\\n".join(" ".join(str(int(5 * i + j == k)) for j in range(5)) for i in range(5)))(R.randrange(25))' }),
  prog({ en: '**Seven in a row.** A text of 0 and 1 shows which team each player belongs to. It is dangerous if at least 7 players of one team stand side by side. Print `YES` or `NO`.', hi: '**Saat lagatar.** 0 aur 1 ka text batata hai kaunsa player kis team ka. Khatarnak agar ek team ke kam se kam 7 players saath khade hon. `YES` ya `NO` print karo.',
    sol: c`s = input()
print("YES" if "0" * 7 in s or "1" * 7 in s else "NO")`, inputs: ['1000000011', '0101011111101'], gen: '"".join(R.choice("01") * R.randint(1, 8) for _ in range(R.randint(1, 5)))' }),
  prog({ en: '**Soldiers and height.** For a photo a tallest soldier must stand first and a shortest one last (the others anywhere). One move swaps two neighbours. Read n and the heights; print the fewest moves.', hi: '**Fauji aur height.** Photo ke liye koi sabse lamba pehle aur koi sabse chhota aakhri khada ho (baaki kahin bhi). Ek move do padosi badalta hai. n aur heights padho; kam se kam moves print karo.',
    sol: c`n = int(input())
a = list(map(int, input().split()))
i = a.index(max(a))                                # the first largest
j = n - 1 - a[::-1].index(min(a))                  # the last smallest
print(i + n - 1 - j - (i > j))                     # if they pass each other, one move counts for both`, inputs: ['5\n30 10 50 20 40', '4\n5 5 5 5'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.randint(1, 6)) for _ in range(n)))(R.randint(2, 7))' }),
  prog({ en: '**School queue.** `B` and `G` in a row. Every second, wherever B stands directly before G, the two change places (all at the same time). Read `n t` and the row; print the row after t seconds.', hi: '**School ki line.** Line mein `B` aur `G`. Har second jahan B theek G se pehle ho, dono jagah badalte hain (sab ek saath). `n t` aur line padho; t seconds baad ki line print karo.',
    sol: c`n, t = map(int, input().split())
s = input().strip()
for _ in range(t):
    s = s.replace("BG", "GB")                       # replace doesn't look at a changed pair again
print(s)`, inputs: ['6 2\nBBGGBG', '3 5\nGGG'], gen: '(lambda n: f"{n} {R.randint(1, 6)}\\n" + rand_str(R, n, "BG"))(R.randint(1, 9))' }),
  prog({ en: '**Strange subtraction.** One step: if the last digit is not 0, subtract 1, else divide by 10. Read `n k`; print the number after k steps.', hi: '**Ajeeb ghatana.** Ek kadam: aakhri digit 0 nahi to 1 ghatao, warna 10 se bhaag. `n k` padho; k kadam baad number print karo.',
    sol: c`n, k = map(int, input().split())
for _ in range(k):
    n = n // 10 if n % 10 == 0 else n - 1
print(n)`, inputs: ['743 5', '1000 2'], gen: 'f"{R.randint(100, 99999)} {R.randint(1, 9)}"' }),
  prog({ en: '**Lucky neighbours.** A lucky number has only the digits 4 and 7. A number is *nearly lucky* if the **count** of its digits 4 and 7 is a lucky number. Read n (up to 10¹⁸); print `YES` or `NO`.', hi: '**Lucky padosi.** Lucky number mein sirf digits 4 aur 7. Number *lagbhag lucky* hai agar uske 4 aur 7 digits ki **ginti** lucky number ho. n (10¹⁸ tak) padho; `YES` ya `NO` print karo.',
    sol: c`s = input()
print("YES" if s.count("4") + s.count("7") in (4, 7) else "NO")`, inputs: ['40047', '4744', '7777777'], gen: 'rand_str(R, R.randint(1, 12), "4711")' }),
  prog({ en: '**The magnets.** n magnets are laid in a row, each `10` or `01`; two that meet with equal poles push off and begin a new group. Read n and the lines; print the number of groups.', hi: '**Magnets.** n magnets line mein, har ek `10` ya `01`; barabar poles mile to ek doosre ko dhakelte hain aur naya group. n aur lines padho; groups ki ginti print karo.',
    sol: c`last, groups = "", 0
for _ in range(int(input())):
    m = input().strip()
    groups += m != last
    last = m
print(groups)`, inputs: ['5\n01\n01\n10\n10\n01'], gen: '(lambda n: f"{n}\\n" + "\\n".join(R.choice(["10", "01"]) for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**Police on duty.** Events in order: a number x > 0 = x officers are hired, −1 = a crime. Each officer handles one crime in his life; without a free officer the crime stays unsolved. Read n and the events; print the unsolved ones.', hi: '**Duty par police.** Events kram mein: number x > 0 = x officers bharti, −1 = crime. Har officer zindagi mein ek crime sambhalta hai; khaali officer na ho to crime unsolved. n aur events padho; unsolved print karo.',
    sol: c`input()
free = unsolved = 0
for x in map(int, input().split()):
    if x > 0:
        free += x
    elif free:
        free -= 1
    else:
        unsolved += 1
print(unsolved)`, inputs: ['8\n-1 2 -1 -1 -1 1 -1 -1'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.choice([-1, -1, 1, 2])) for _ in range(n)))(R.randint(1, 12))' }),

  h('Level 2: one small idea', 'Level 2: ek chhota idea'),
  prog({ en: '**Taxis.** Groups of 1 to 4 friends; a group rides in one taxi, a taxi takes 4 people and may take several groups. Read n and the sizes; print the fewest taxis.', hi: '**Taxis.** 1 se 4 doston ke groups; group ek hi taxi mein, taxi 4 log aur kai groups le sakti hai. n aur sizes padho; kam se kam taxis print karo.',
    sol: c`input()
s = input().split()
one, two, three, four = (s.count(x) for x in "1234")
one = max(0, one - three)                          # a single rides with a group of three
print(four + three + -(-(2 * two + one) // 4))`, inputs: ['6\n1 3 2 2 4 1', '1\n1'], gen: '(lambda n: f"{n}\\n" + " ".join(R.choice("1234") for _ in range(n)))(R.randint(1, 9))' }),
  prog({ en: '**The DJ\'s remix.** Before, between and after the words of a song the DJ put any number of `WUB` (at least one between words). Read the remix; print the words with single spaces.', hi: '**DJ ka remix.** Gaane ke words se pehle, beech mein aur baad DJ ne kitne bhi `WUB` daale (words ke beech kam se kam ek). Remix padho; words ek-ek space ke saath print karo.',
    sol: c`print(*input().replace("WUB", " ").split())`, inputs: ['WUBWESEEWUBWUBTHEWUBSEAWUB', 'GO'], gen: '"WUB" * R.randint(0, 2) + ("".join(R.choice(["LA", "BU", "WE", "RUB"]) + "WUB" * R.randint(1, 3) for _ in range(R.randint(1, 5))))' }),
  prog({ en: '**Puzzle prices.** m puzzle boxes with a[i] pieces; n children get one box each. Read `n m` and the sizes; print the smallest possible difference between the largest and the smallest box given out.', hi: '**Puzzle prices.** m puzzle boxes, a[i] pieces wale; n bachchon ko ek-ek. `n m` aur sizes padho; diye gaye sabse bade aur chhote box ka sabse chhota mumkin farq print karo.',
    sol: c`n, m = map(int, input().split())
a = sorted(map(int, input().split()))
print(min(a[i + n - 1] - a[i] for i in range(m - n + 1)))`, inputs: ['3 7\n9 14 5 8 30 16 10', '2 2\n4 9'], gen: '(lambda m: f"{R.randint(1, m)} {m}\\n" + " ".join(str(R.randint(1, 40)) for _ in range(m)))(R.randint(1, 9))' }),
  prog({ en: '**How often the block?** Read t; for each test a word. The word is some block written k times. Print the largest possible k.', hi: '**Block kitni baar.** t; har test ek word padho. Word kisi block ka k baar repeat hai; sabse bada mumkin k print karo.',
    sol: c`for _ in range(int(input())):
    s = input().strip()
    print(len(s) // (s + s).index(s, 1))          # the first shift that maps s onto itself`, inputs: ['4\nabab\naaaa\nabcab\nxyxyxy'], gen: '(lambda n: f"{n}\\n" + "\\n".join(rand_str(R, R.randint(1, 3), "ab") * R.randint(1, 4) for _ in range(n)))(R.randint(1, 5))' }),
  prog({ en: '**Sum with one parity.** Read t; for each test `n k`. Write n as a sum of k positive numbers of the **same** parity: print `YES` and one solution of the form 1 … 1 rest or 2 … 2 rest (try the ones first), or `NO`.', hi: '**Ek parity ka jod.** t; har test `n k`. n ko **same** parity ke k positive numbers ke jod mein likho: `YES` aur 1 … 1 baaki ya 2 … 2 baaki roop ka solution (pehle ones aazmao), ya `NO` print karo.',
    sol: c`for _ in range(int(input())):
    n, k = map(int, input().split())
    for x in (1, 2):
        rest = n - x * (k - 1)
        if rest > 0 and rest % 2 == x % 2:
            print("YES")
            print(*[x] * (k - 1), rest)
            break
    else:
        print("NO")`, inputs: ['4\n10 3\n100 4\n8 7\n9 9'], gen: '(lambda t: f"{t}\\n" + "\\n".join(f"{R.randint(1, 30)} {R.randint(1, 9)}" for _ in range(t)))(R.randint(1, 5))' }),
  prog({ en: '**k-th number not divisible by n.** Read t; for each test `n k` (n ≥ 2, k up to 10⁹). Print the k-th positive number that is not divisible by n.', hi: '**n se divide na hone wala k-va.** t; har test `n k` (n ≥ 2, k 10⁹ tak). n se divide na hone wala k-va positive number print karo.',
    sol: c`for _ in range(int(input())):
    n, k = map(int, input().split())
    print(k + (k - 1) // (n - 1))                 # one number is skipped after every n - 1`, inputs: ['4\n5 9\n2 1000000000\n7 6\n3 2'], gen: '(lambda t: f"{t}\\n" + "\\n".join(f"{R.randint(2, 9)} {R.randint(1, 60)}" for _ in range(t)))(R.randint(1, 5))' }),
  prog({ en: '**Socks.** Vera has n pairs of socks and puts on a new pair every day; on every m-th day (m, 2m, …) mum buys a new pair in the evening. Read `n m`; print for how many days in a row she has socks.', hi: '**Moze.** Vera ke paas n jode moze, har din naya joda; har m-ve din (m, 2m, …) shaam ko mummy ek naya joda laati hain. `n m` padho; kitne din chalega, print karo.',
    sol: c`n, m = map(int, input().split())
print(n + (n - 1) // (m - 1))`, inputs: ['3 3', '9 3', '1 2'], gen: 'f"{R.randint(1, 100)} {R.randint(2, 100)}"' }),
  prog({ en: '**Presents.** Person i gave a present to p[i]. Read n and p (an order of 1 … n); print for each person who gave **him** a present.', hi: '**Tohfe.** Insaan i ne p[i] ko tohfa diya. n aur p (1 … n ka kram) padho; har insaan ke liye print karo ki **use** kisne diya.',
    sol: c`n = int(input())
giver = [0] * (n + 1)
for i, x in enumerate(map(int, input().split()), 1):
    giver[x] = i
print(*giver[1:])`, inputs: ['5\n3 1 5 2 4', '1\n1'], gen: '(lambda n: f"{n}\\n" + " ".join(map(str, R.sample(range(1, n + 1), n))))(R.randint(1, 9))' }),
  prog({ en: '**The full tram.** At stop i first a[i] people get off, then b[i] get on. The tram is empty before the first stop. Read n and n lines `a b`; print the smallest capacity that is always enough.', hi: '**Bhari tram.** Stop i par pehle a[i] log utarte hain, phir b[i] chadhte hain. Pehle stop se pehle tram khaali. n aur n lines `a b` padho; hamesha kaafi hone wali sabse chhoti capacity print karo.',
    sol: c`inside = most = 0
for _ in range(int(input())):
    off, on = map(int, input().split())
    inside += on - off
    most = max(most, inside)
print(most)`, inputs: ['4\n0 5\n2 6\n4 1\n6 0'], gen: '(lambda f: f(f, R.randint(1, 7), 0, []))(lambda f, k, x, o: f"{len(o)}\\n" + "\\n".join(o) if k == 0 else (lambda a, b: f(f, k - 1, x - a + b, o + [f"{a} {b}"]))(R.randint(0, x), R.randint(0, 8)))' }),
  prog({ en: '**Alternating signs.** Read n and n numbers ≠ 0. Choose the longest subsequence whose signs alternate; among those the one with the largest sum. Print this sum.', hi: '**Baari-baari signs.** n aur n numbers ≠ 0 padho. Sabse lambi subsequence jiske signs baari-baari badlein; unme sabse bade jod wali. Ye jod print karo.',
    sol: c`from itertools import groupby
input()
a = list(map(int, input().split()))
print(sum(max(group) for _, group in groupby(a, key=lambda x: x > 0)))       # the best of each block`, inputs: ['7\n3 5 -2 -7 4 6 -1', '1\n-5'], gen: '(lambda n: f"{n}\\n" + " ".join(str(R.choice([-1, 1]) * R.randint(1, 9)) for _ in range(n)))(R.randint(1, 10))' }),
  prog({ en: '**All three kinds.** A string of 1, 2, 3. Print the length of the shortest substring that contains all three, or 0. Read t and t strings.', hi: '**Teeno tarah.** 1, 2, 3 ki string. Teeno wale sabse chhote substring ki length ya 0 print karo. t aur t strings padho.',
    sol: c`for _ in range(int(input())):
    s, last, best = input().strip(), {}, float("inf")
    for i, ch in enumerate(s):
        last[ch] = i
        if len(last) == 3:
            best = min(best, i - min(last.values()) + 1)
    print(best if last and len(last) == 3 else 0)`, inputs: ['4\n1231\n112233\n1212\n3332211'], gen: '(lambda t: f"{t}\\n" + "\\n".join(rand_str(R, R.randint(1, 9), "123") for _ in range(t)))(R.randint(1, 5))' }),
);
