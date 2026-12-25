function UpdateStreakMessageTranslate() {
    if(localStorage.getItem("language") === "en") {
        if(streakMessages) {
            streakMessages = [
                "New streak unlocked! 🚀 Consistency over intensity. Every single day counts.",
                "Streak continues! 🔥 Not fast, but steady. That's how you win.",
                "Another day, another step. 🐢 Your streak is growing. Keep going.",
                "You showed up again. 💪 That's the whole secret. Streak alive.",
                "No zero days. ✅ Streak preserved. Tomorrow is the next battle.",
                "Brick by brick. 🧱 Your streak is becoming a wall. Don't stop.",
                "1 day closer to the goal. 🎯 Streak intact. Respect.",
                "Not every day is a leap. But every day counts. 🦾 Streak updated.",
                "You didn't quit today. 🔥 That's the win. Streak lives.",
                "Small step, big streak. 🐢 Consistency > talent. Every time.",
                "Streak extended. 📈 Not perfect, but present. That's enough.",
                "Another day in the books. 📚 Streak = proof you can trust yourself.",
                "The streak is a mirror. 🪞 It shows who you really are. Today: strong.",
                "You could've skipped. You didn't. 👊 Streak honored.",
                "One more day. One more commit. One more step toward the life you want. 🚀 Streak secured."
            ];
        } else {
            let streakMessages = [
                "New streak unlocked! 🚀 Consistency over intensity. Every single day counts.",
                "Streak continues! 🔥 Not fast, but steady. That's how you win.",
                "Another day, another step. 🐢 Your streak is growing. Keep going.",
                "You showed up again. 💪 That's the whole secret. Streak alive.",
                "No zero days. ✅ Streak preserved. Tomorrow is the next battle.",
                "Brick by brick. 🧱 Your streak is becoming a wall. Don't stop.",
                "1 day closer to the goal. 🎯 Streak intact. Respect.",
                "Not every day is a leap. But every day counts. 🦾 Streak updated.",
                "You didn't quit today. 🔥 That's the win. Streak lives.",
                "Small step, big streak. 🐢 Consistency > talent. Every time.",
                "Streak extended. 📈 Not perfect, but present. That's enough.",
                "Another day in the books. 📚 Streak = proof you can trust yourself.",
                "The streak is a mirror. 🪞 It shows who you really are. Today: strong.",
                "You could've skipped. You didn't. 👊 Streak honored.",
                "One more day. One more commit. One more step toward the life you want. 🚀 Streak secured."
            ];
        }
    } else if(localStorage.getItem("language") === "ru") {
        if(streakMessages) {
            streakMessages = [
                "Новый стрик разблокирован! 🚀 Постоянство важнее интенсивности. Каждый день имеет значение.",
                "Стрик продолжается! 🔥 Не быстро, но стабильно. Вот как побеждают.",
                "Ещё один день, ещё один шаг. 🐢 Твой стрик растёт. Продолжай в том же духе.",
                "Ты снова появился. 💪 В этом весь секрет. Стрик жив.",
                "Ни одного пропущенного дня. ✅ Стрик сохранён. Завтра — следующая битва.",
                "Кирпичик за кирпичиком. 🧱 Твой стрик становится стеной. Не останавливайся.",
                "Ещё на один день ближе к цели. 🎯 Стрик цел. Респект.",
                "Не каждый день — прорыв. Но каждый день имеет значение. 🦾 Стрик обновлён.",
                "Ты не сдался сегодня. 🔥 Это победа. Стрик жив.",
                "Маленький шаг, большой стрик. 🐢 Постоянство > талант. Всегда.",
                "Стрик продлён. 📈 Не идеально, но присутствие — уже достаточно.",
                "Ещё один день в копилку. 📚 Стрик = доказательство того, что ты можешь доверять себе.",
                "Стрик — это зеркало. 🪞 Оно показывает, кто ты на самом деле. Сегодня: сильный.",
                "Ты мог пропустить. Но не пропустил. 👊 Стрик подтверждён.",
                "Ещё один день. Ещё один коммит. Ещё один шаг к жизни, которую ты хочешь. 🚀 Стрик сохранён."
            ];
        } else {
            let streakMessages = [
                "Новый стрик разблокирован! 🚀 Постоянство важнее интенсивности. Каждый день имеет значение.",
                "Стрик продолжается! 🔥 Не быстро, но стабильно. Вот как побеждают.",
                "Ещё один день, ещё один шаг. 🐢 Твой стрик растёт. Продолжай в том же духе.",
                "Ты снова появился. 💪 В этом весь секрет. Стрик жив.",
                "Ни одного пропущенного дня. ✅ Стрик сохранён. Завтра — следующая битва.",
                "Кирпичик за кирпичиком. 🧱 Твой стрик становится стеной. Не останавливайся.",
                "Ещё на один день ближе к цели. 🎯 Стрик цел. Респект.",
                "Не каждый день — прорыв. Но каждый день имеет значение. 🦾 Стрик обновлён.",
                "Ты не сдался сегодня. 🔥 Это победа. Стрик жив.",
                "Маленький шаг, большой стрик. 🐢 Постоянство > талант. Всегда.",
                "Стрик продлён. 📈 Не идеально, но присутствие — уже достаточно.",
                "Ещё один день в копилку. 📚 Стрик = доказательство того, что ты можешь доверять себе.",
                "Стрик — это зеркало. 🪞 Оно показывает, кто ты на самом деле. Сегодня: сильный.",
                "Ты мог пропустить. Но не пропустил. 👊 Стрик подтверждён.",
                "Ещё один день. Ещё один коммит. Ещё один шаг к жизни, которую ты хочешь. 🚀 Стрик сохранён."
            ];
        }
    } else if(localStorage.getItem("language") === "de") {
        if(streakMessages) {
            streakMessages = [
                "Neuer Streak freigeschaltet! 🚀 Beständigkeit über Intensität. Jeder einzelne Tag zählt.",
                "Streak geht weiter! 🔥 Nicht schnell, aber stetig. So gewinnt man.",
                "Ein weiterer Tag, ein weiterer Schritt. 🐢 Dein Streak wächst. Mach weiter so.",
                "Du warst wieder da. 💪 Das ist das ganze Geheimnis. Streak lebt.",
                "Keine Null-Tage. ✅ Streak erhalten. Morgen die nächste Schlacht.",
                "Stein für Stein. 🧱 Dein Streak wird zur Mauer. Hör nicht auf.",
                "Einen Tag näher am Ziel. 🎯 Streak intakt. Respekt.",
                "Nicht jeder Tag ist ein Sprung. Aber jeder Tag zählt. 🦾 Streak aktualisiert.",
                "Du hast heute nicht aufgegeben. 🔥 Das ist der Sieg. Streak lebt.",
                "Kleiner Schritt, großer Streak. 🐢 Beständigkeit > Talent. Jedes Mal.",
                "Streak verlängert. 📈 Nicht perfekt, aber anwesend. Das reicht.",
                "Ein weiterer Tag in den Büchern. 📚 Streak = Beweis, dass du dir vertrauen kannst.",
                "Der Streak ist ein Spiegel. 🪞 Er zeigt, wer du wirklich bist. Heute: stark.",
                "Du hättest auslassen können. Hast du nicht. 👊 Streak geehrt.",
                "Ein weiterer Tag. Ein weiterer Commit. Ein weiterer Schritt in Richtung des Lebens, das du willst. 🚀 Streak gesichert."
            ];
        } else {
            let streakMessages = [
                "Neuer Streak freigeschaltet! 🚀 Beständigkeit über Intensität. Jeder einzelne Tag zählt.",
                "Streak geht weiter! 🔥 Nicht schnell, aber stetig. So gewinnt man.",
                "Ein weiterer Tag, ein weiterer Schritt. 🐢 Dein Streak wächst. Mach weiter so.",
                "Du warst wieder da. 💪 Das ist das ganze Geheimnis. Streak lebt.",
                "Keine Null-Tage. ✅ Streak erhalten. Morgen die nächste Schlacht.",
                "Stein für Stein. 🧱 Dein Streak wird zur Mauer. Hör nicht auf.",
                "Einen Tag näher am Ziel. 🎯 Streak intakt. Respekt.",
                "Nicht jeder Tag ist ein Sprung. Aber jeder Tag zählt. 🦾 Streak aktualisiert.",
                "Du hast heute nicht aufgegeben. 🔥 Das ist der Sieg. Streak lebt.",
                "Kleiner Schritt, großer Streak. 🐢 Beständigkeit > Talent. Jedes Mal.",
                "Streak verlängert. 📈 Nicht perfekt, aber anwesend. Das reicht.",
                "Ein weiterer Tag in den Büchern. 📚 Streak = Beweis, dass du dir vertrauen kannst.",
                "Der Streak ist ein Spiegel. 🪞 Er zeigt, wer du wirklich bist. Heute: stark.",
                "Du hättest auslassen können. Hast du nicht. 👊 Streak geehrt.",
                "Ein weiterer Tag. Ein weiterer Commit. Ein weiterer Schritt in Richtung des Lebens, das du willst. 🚀 Streak gesichert."
            ];
        }
    } else if(localStorage.getItem("language") === "pl") {
        if(streakMessages) {
            streakMessages = [
                "Nowy streak odblokowany! 🚀 Konsekwencja ponad intensywność. Każdy dzień się liczy.",
                "Streak trwa! 🔥 Nie szybko, ale stabilnie. Tak się wygrywa.",
                "Kolejny dzień, kolejny krok. 🐢 Twój streak rośnie. Tak trzymaj.",
                "Znowu się pojawiłeś. 💪 To cały sekret. Streak żyje.",
                "Ani jednego dnia przerwy. ✅ Streak zachowany. Jutro następna bitwa.",
                "Cegiełka po cegiełce. 🧱 Twój streak staje się ścianą. Nie przestawaj.",
                "Jeden dzień bliżej celu. 🎯 Streak nienaruszony. Szacunek.",
                "Nie każdy dzień to skok. Ale każdy dzień się liczy. 🦾 Streak zaktualizowany.",
                "Nie poddałeś się dzisiaj. 🔥 To zwycięstwo. Streak żyje.",
                "Mały krok, wielki streak. 🐢 Konsekwencja > talent. Zawsze.",
                "Streak przedłużony. 📈 Nie idealnie, ale obecność wystarczy.",
                "Kolejny dzień w księgach. 📚 Streak = dowód, że możesz sobie ufać.",
                "Streak to lustro. 🪞 Pokazuje, kim naprawdę jesteś. Dziś: silny.",
                "Mogłeś odpuścić. Nie odpuściłeś. 👊 Streak uhonorowany.",
                "Jeszcze jeden dzień. Jeszcze jeden commit. Jeszcze jeden krok w stronę życia, które chcesz. 🚀 Streak zabezpieczony."
            ];
        } else {
            let streakMessages = [
                "Nowy streak odblokowany! 🚀 Konsekwencja ponad intensywność. Każdy dzień się liczy.",
                "Streak trwa! 🔥 Nie szybko, ale stabilnie. Tak się wygrywa.",
                "Kolejny dzień, kolejny krok. 🐢 Twój streak rośnie. Tak trzymaj.",
                "Znowu się pojawiłeś. 💪 To cały sekret. Streak żyje.",
                "Ani jednego dnia przerwy. ✅ Streak zachowany. Jutro następna bitwa.",
                "Cegiełka po cegiełce. 🧱 Twój streak staje się ścianą. Nie przestawaj.",
                "Jeden dzień bliżej celu. 🎯 Streak nienaruszony. Szacunek.",
                "Nie każdy dzień to skok. Ale każdy dzień się liczy. 🦾 Streak zaktualizowany.",
                "Nie poddałeś się dzisiaj. 🔥 To zwycięstwo. Streak żyje.",
                "Mały krok, wielki streak. 🐢 Konsekwencja > talent. Zawsze.",
                "Streak przedłużony. 📈 Nie idealnie, ale obecność wystarczy.",
                "Kolejny dzień w księgach. 📚 Streak = dowód, że możesz sobie ufać.",
                "Streak to lustro. 🪞 Pokazuje, kim naprawdę jesteś. Dziś: silny.",
                "Mogłeś odpuścić. Nie odpuściłeś. 👊 Streak uhonorowany.",
                "Jeszcze jeden dzień. Jeszcze jeden commit. Jeszcze jeden krok w stronę życia, które chcesz. 🚀 Streak zabezpieczony."
            ];
        }
    } else if(localStorage.getItem("language") === "sr") {
        if(streakMessages) {
            streakMessages = [
                "Novi streak otključan! 🚀 Doslednost pre intenziteta. Svaki dan se računa.",
                "Streak se nastavlja! 🔥 Ne brzo, ali stabilno. Tako se pobjeđuje.",
                "Još jedan dan, još jedan korak. 🐢 Tvoj streak raste. Samo nastavi.",
                "Opet si se pojavio. 💪 To je cijela tajna. Streak živ.",
                "Nijedan dan nije propušten. ✅ Streak sačuvan. Sutra sljedeća bitka.",
                "Ciglu po ciglu. 🧱 Tvoj streak postaje zid. Ne staj.",
                "Jedan dan bliže cilju. 🎯 Streak netaknut. Respekt.",
                "Nije svaki dan skok. Ali svaki dan se računa. 🦾 Streak ažuriran.",
                "Nisi odustao danas. 🔥 To je pobeda. Streak živ.",
                "Mali korak, veliki streak. 🐢 Doslednost > talenat. Uvek.",
                "Streak produžen. 📈 Nije savršeno, ali prisustvo je dovoljno.",
                "Još jedan dan u knjigama. 📚 Streak = dokaz da možeš verovati sebi.",
                "Streak je ogledalo. 🪞 Pokazuje ko si zaista. Danas: jak.",
                "Mogao si preskočiti. Nisi. 👊 Streak počastvovan.",
                "Još jedan dan. Još jedan commit. Još jedan korak ka životu koji želiš. 🚀 Streak obezbeđen."
            ];
        } else {
            let streakMessages = [
                "Novi streak otključan! 🚀 Doslednost pre intenziteta. Svaki dan se računa.",
                "Streak se nastavlja! 🔥 Ne brzo, ali stabilno. Tako se pobjeđuje.",
                "Još jedan dan, još jedan korak. 🐢 Tvoj streak raste. Samo nastavi.",
                "Opet si se pojavio. 💪 To je cijela tajna. Streak živ.",
                "Nijedan dan nije propušten. ✅ Streak sačuvan. Sutra sljedeća bitka.",
                "Ciglu po ciglu. 🧱 Tvoj streak postaje zid. Ne staj.",
                "Jedan dan bliže cilju. 🎯 Streak netaknut. Respekt.",
                "Nije svaki dan skok. Ali svaki dan se računa. 🦾 Streak ažuriran.",
                "Nisi odustao danas. 🔥 To je pobeda. Streak živ.",
                "Mali korak, veliki streak. 🐢 Doslednost > talenat. Uvek.",
                "Streak produžen. 📈 Nije savršeno, ali prisustvo je dovoljno.",
                "Još jedan dan u knjigama. 📚 Streak = dokaz da možeš verovati sebi.",
                "Streak je ogledalo. 🪞 Pokazuje ko si zaista. Danas: jak.",
                "Mogao si preskočiti. Nisi. 👊 Streak počastvovan.",
                "Još jedan dan. Još jedan commit. Još jedan korak ka životu koji želiš. 🚀 Streak obezbeđen."
            ];
        }
    } else if(localStorage.getItem("language") === "ja") {
        if(streakMessages) {
            streakMessages = [
                "新しい連続記録を解除！🚀 強度より一貫性。毎日が大切です。",
                "連続記録継続中！🔥 速くなくても安定して。それが勝つ方法です。",
                "もう一日、もう一歩。🐢 あなたの連続記録は成長しています。この調子で続けてください。",
                "また現れたね。💪 それが全ての秘密。連続記録は生きている。",
                "ゼロデイなし。✅ 連続記録を維持。明日は次の戦い。",
                "一歩一歩。🧱 あなたの連続記録は壁になっている。止まらないで。",
                "目標にあと一日。🎯 連続記録は無事。尊敬。",
                "すべての日が飛躍ではない。しかし、すべての日が重要だ。🦾 連続記録を更新。",
                "今日は諦めなかった。🔥 それが勝利だ。連続記録は生きている。",
                "小さな一歩、大きな連続記録。🐢 一貫性 > 才能。常に。",
                "連続記録を延長。📈 完璧じゃなくても、存在しているだけで十分。",
                "本にまた一日。📚 連続記録 = 自分を信じられる証拠。",
                "連続記録は鏡です。🪞 それはあなたが本当に誰であるかを示しています。今日：強い。",
                "スキップできたのに、しなかった。👊 連続記録に敬意を表して。",
                "もう一日。もう一つのコミット。あなたが望む人生へのもう一歩。🚀 連続記録を確保。"
            ];
        } else {
            let streakMessages = [
                "新しい連続記録を解除！🚀 強度より一貫性。毎日が大切です。",
                "連続記録継続中！🔥 速くなくても安定して。それが勝つ方法です。",
                "もう一日、もう一歩。🐢 あなたの連続記録は成長しています。この調子で続けてください。",
                "また現れたね。💪 それが全ての秘密。連続記録は生きている。",
                "ゼロデイなし。✅ 連続記録を維持。明日は次の戦い。",
                "一歩一歩。🧱 あなたの連続記録は壁になっている。止まらないで。",
                "目標にあと一日。🎯 連続記録は無事。尊敬。",
                "すべての日が飛躍ではない。しかし、すべての日が重要だ。🦾 連続記録を更新。",
                "今日は諦めなかった。🔥 それが勝利だ。連続記録は生きている。",
                "小さな一歩、大きな連続記録。🐢 一貫性 > 才能。常に。",
                "連続記録を延長。📈 完璧じゃなくても、存在しているだけで十分。",
                "本にまた一日。📚 連続記録 = 自分を信じられる証拠。",
                "連続記録は鏡です。🪞 それはあなたが本当に誰であるかを示しています。今日：強い。",
                "スキップできたのに、しなかった。👊 連続記録に敬意を表して。",
                "もう一日。もう一つのコミット。あなたが望む人生へのもう一歩。🚀 連続記録を確保。"
            ];
        }
    } else if(localStorage.getItem("language") === "ka") {
        if(streakMessages) {
            streakMessages = [
                "ახალი სერია განბლოკილია! 🚀 თანმიმდევრულობა უფრო მნიშვნელოვანია, ვიდრე ინტენსივობა. ყოველი დღე ითვლის.",
                "სერია გრძელდება! 🔥 არა სწრაფად, მაგრამ სტაბილურად. ასე იგებენ.",
                "კიდევ ერთი დღე, კიდევ ერთი ნაბიჯი. 🐢 შენი სერია იზრდება. განაგრძე.",
                "ისევ გამოჩნდი. 💪 ეს არის მთელი საიდუმლო. სერია ცოცხალია.",
                "არც ერთი გამოტოვებული დღე. ✅ სერია შენარჩუნებულია. ხვალ — შემდეგი ბრძოლა.",
                "აგური-აგური. 🧱 შენი სერია კედლად იქცევა. ნუ გაჩერდები.",
                "მიზნამდე ერთი დღით უფრო ახლოს. 🎯 სერია ხელუხლებელია. პატივისცემა.",
                "ყოველი დღე არ არის ნახტომი. მაგრამ ყოველი დღე ითვლის. 🦾 სერია განახლებულია.",
                "დღეს არ დანებებულხარ. 🔥 ეს არის გამარჯვება. სერია ცოცხალია.",
                "პატარა ნაბიჯი, დიდი სერია. 🐢 თანმიმდევრულობა > ნიჭი. ყოველთვის.",
                "სერია გაგრძელდა. 📈 არა იდეალურად, მაგრამ ყოფნა საკმარისია.",
                "კიდევ ერთი დღე წიგნებში. 📚 სერია = მტკიცებულება, რომ საკუთარი თავის ნდობა შეგიძლია.",
                "სერია სარკეა. 🪞 ის გვიჩვენებს, ვინ ხარ სინამდვილეში. დღეს: ძლიერი.",
                "შეგეძლო გამოტოვება. არ გამოტოვე. 👊 სერია პატივსაცემია.",
                "კიდევ ერთი დღე. კიდევ ერთი კომიტი. კიდევ ერთი ნაბიჯი იმ ცხოვრებისკენ, რაც გინდა. 🚀 სერია დაცულია."
            ];
        } else {
            let streakMessages = [
                "ახალი სერია განბლოკილია! 🚀 თანმიმდევრულობა უფრო მნიშვნელოვანია, ვიდრე ინტენსივობა. ყოველი დღე ითვლის.",
                "სერია გრძელდება! 🔥 არა სწრაფად, მაგრამ სტაბილურად. ასე იგებენ.",
                "კიდევ ერთი დღე, კიდევ ერთი ნაბიჯი. 🐢 შენი სერია იზრდება. განაგრძე.",
                "ისევ გამოჩნდი. 💪 ეს არის მთელი საიდუმლო. სერია ცოცხალია.",
                "არც ერთი გამოტოვებული დღე. ✅ სერია შენარჩუნებულია. ხვალ — შემდეგი ბრძოლა.",
                "აგური-აგური. 🧱 შენი სერია კედლად იქცევა. ნუ გაჩერდები.",
                "მიზნამდე ერთი დღით უფრო ახლოს. 🎯 სერია ხელუხლებელია. პატივისცემა.",
                "ყოველი დღე არ არის ნახტომი. მაგრამ ყოველი დღე ითვლის. 🦾 სერია განახლებულია.",
                "დღეს არ დანებებულხარ. 🔥 ეს არის გამარჯვება. სერია ცოცხალია.",
                "პატარა ნაბიჯი, დიდი სერია. 🐢 თანმიმდევრულობა > ნიჭი. ყოველთვის.",
                "სერია გაგრძელდა. 📈 არა იდეალურად, მაგრამ ყოფნა საკმარისია.",
                "კიდევ ერთი დღე წიგნებში. 📚 სერია = მტკიცებულება, რომ საკუთარი თავის ნდობა შეგიძლია.",
                "სერია სარკეა. 🪞 ის გვიჩვენებს, ვინ ხარ სინამდვილეში. დღეს: ძლიერი.",
                "შეგეძლო გამოტოვება. არ გამოტოვე. 👊 სერია პატივსაცემია.",
                "კიდევ ერთი დღე. კიდევ ერთი კომიტი. კიდევ ერთი ნაბიჯი იმ ცხოვრებისკენ, რაც გინდა. 🚀 სერია დაცულია."
            ];
        }
    } else if(localStorage.getItem("language") === "el") {
        if(streakMessages) {
            streakMessages = [
                "Ξεκλειδώθηκε νέο σερί! 🚀 Συνέπεια έναντι έντασης. Κάθε μέρα μετράει.",
                "Το σερί συνεχίζεται! 🔥 Όχι γρήγορα, αλλά σταθερά. Έτσι κερδίζεις.",
                "Άλλη μια μέρα, άλλο ένα βήμα. 🐢 Το σερί σου μεγαλώνει. Συνέχισε έτσι.",
                "Εμφανίστηκες ξανά. 💪 Αυτό είναι όλο το μυστικό. Το σερί ζει.",
                "Καμία μέρα χωρίς δράση. ✅ Το σερί διατηρήθηκε. Αύριο η επόμενη μάχη.",
                "Τούβλο τούβλο. 🧱 Το σερί σου γίνεται τοίχος. Μη σταματάς.",
                "Μια μέρα πιο κοντά στον στόχο. 🎯 Το σερί άθικτο. Σεβασμός.",
                "Δεν είναι κάθε μέρα άλμα. Αλλά κάθε μέρα μετράει. 🦾 Το σερί ενημερώθηκε.",
                "Δεν τα παράτησες σήμερα. 🔥 Αυτή είναι η νίκη. Το σερί ζει.",
                "Μικρό βήμα, μεγάλο σερί. 🐢 Συνέπεια > ταλέντο. Πάντα.",
                "Το σερί επεκτάθηκε. 📈 Όχι τέλειο, αλλά παρόν. Αρκετό.",
                "Άλλη μια μέρα στο βιβλίο. 📚 Σερί = απόδειξη ότι μπορείς να εμπιστευτείς τον εαυτό σου.",
                "Το σερί είναι καθρέφτης. 🪞 Δείχνει ποιος είσαι πραγματικά. Σήμερα: δυνατός.",
                "Μπορούσες να το παραλείψεις. Δεν το έκανες. 👊 Το σερί τιμήθηκε.",
                "Μια ακόμη μέρα. Μια ακόμη δέσμευση. Ένα ακόμη βήμα προς τη ζωή που θέλεις. 🚀 Το σερί εξασφαλίστηκε."
            ];
        } else {
            let streakMessages = [
                "Ξεκλειδώθηκε νέο σερί! 🚀 Συνέπεια έναντι έντασης. Κάθε μέρα μετράει.",
                "Το σερί συνεχίζεται! 🔥 Όχι γρήγορα, αλλά σταθερά. Έτσι κερδίζεις.",
                "Άλλη μια μέρα, άλλο ένα βήμα. 🐢 Το σερί σου μεγαλώνει. Συνέχισε έτσι.",
                "Εμφανίστηκες ξανά. 💪 Αυτό είναι όλο το μυστικό. Το σερί ζει.",
                "Καμία μέρα χωρίς δράση. ✅ Το σερί διατηρήθηκε. Αύριο η επόμενη μάχη.",
                "Τούβλο τούβλο. 🧱 Το σερί σου γίνεται τοίχος. Μη σταματάς.",
                "Μια μέρα πιο κοντά στον στόχο. 🎯 Το σερί άθικτο. Σεβασμός.",
                "Δεν είναι κάθε μέρα άλμα. Αλλά κάθε μέρα μετράει. 🦾 Το σερί ενημερώθηκε.",
                "Δεν τα παράτησες σήμερα. 🔥 Αυτή είναι η νίκη. Το σερί ζει.",
                "Μικρό βήμα, μεγάλο σερί. 🐢 Συνέπεια > ταλέντο. Πάντα.",
                "Το σερί επεκτάθηκε. 📈 Όχι τέλειο, αλλά παρόν. Αρκετό.",
                "Άλλη μια μέρα στο βιβλίο. 📚 Σερί = απόδειξη ότι μπορείς να εμπιστευτείς τον εαυτό σου.",
                "Το σερί είναι καθρέφτης. 🪞 Δείχνει ποιος είσαι πραγματικά. Σήμερα: δυνατός.",
                "Μπορούσες να το παραλείψεις. Δεν το έκανες. 👊 Το σερί τιμήθηκε.",
                "Μια ακόμη μέρα. Μια ακόμη δέσμευση. Ένα ακόμη βήμα προς τη ζωή που θέλεις. 🚀 Το σερί εξασφαλίστηκε."
            ];
        }
    } else if(localStorage.getItem("language") === "es") {
        if(streakMessages) {
            streakMessages = [
                "¡Nueva racha desbloqueada! 🚀 Consistencia sobre intensidad. Cada día cuenta.",
                "¡La racha continúa! 🔥 No rápido, pero constante. Así es como se gana.",
                "Otro día, otro paso. 🐢 Tu racha está creciendo. Sigue así.",
                "Apareciste de nuevo. 💪 Ese es todo el secreto. La racha vive.",
                "Sin días cero. ✅ Racha preservada. Mañana es la siguiente batalla.",
                "Ladrillo a ladrillo. 🧱 Tu racha se está convirtiendo en un muro. No pares.",
                "Un día más cerca del objetivo. 🎯 Racha intacta. Respeto.",
                "No todos los días son un salto. Pero todos los días cuentan. 🦾 Racha actualizada.",
                "No te rendiste hoy. 🔥 Eso es la victoria. La racha vive.",
                "Pequeño paso, gran racha. 🐢 Consistencia > talento. Siempre.",
                "Racha extendida. 📈 No perfecto, pero presente. Eso es suficiente.",
                "Otro día en los libros. 📚 Racha = prueba de que puedes confiar en ti mismo.",
                "La racha es un espejo. 🪞 Muestra quién eres realmente. Hoy: fuerte.",
                "Podrías haber saltado. No lo hiciste. 👊 Racha honrada.",
                "Un día más. Un commit más. Un paso más hacia la vida que quieres. 🚀 Racha asegurada."
            ];
        } else {
            let streakMessages = [
                "¡Nueva racha desbloqueada! 🚀 Consistencia sobre intensidad. Cada día cuenta.",
                "¡La racha continúa! 🔥 No rápido, pero constante. Así es como se gana.",
                "Otro día, otro paso. 🐢 Tu racha está creciendo. Sigue así.",
                "Apareciste de nuevo. 💪 Ese es todo el secreto. La racha vive.",
                "Sin días cero. ✅ Racha preservada. Mañana es la siguiente batalla.",
                "Ladrillo a ladrillo. 🧱 Tu racha se está convirtiendo en un muro. No pares.",
                "Un día más cerca del objetivo. 🎯 Racha intacta. Respeto.",
                "No todos los días son un salto. Pero todos los días cuentan. 🦾 Racha actualizada.",
                "No te rendiste hoy. 🔥 Eso es la victoria. La racha vive.",
                "Pequeño paso, gran racha. 🐢 Consistencia > talento. Siempre.",
                "Racha extendida. 📈 No perfecto, pero presente. Eso es suficiente.",
                "Otro día en los libros. 📚 Racha = prueba de que puedes confiar en ti mismo.",
                "La racha es un espejo. 🪞 Muestra quién eres realmente. Hoy: fuerte.",
                "Podrías haber saltado. No lo hiciste. 👊 Racha honrada.",
                "Un día más. Un commit más. Un paso más hacia la vida que quieres. 🚀 Racha asegurada."
            ];
        }
    } else if(localStorage.getItem("language") === "pt") {
        if(streakMessages) {
            streakMessages = [
                "Nova sequência desbloqueada! 🚀 Consistência sobre intensidade. Cada dia conta.",
                "A sequência continua! 🔥 Não rápido, mas constante. É assim que se ganha.",
                "Outro dia, outro passo. 🐢 Sua sequência está crescendo. Continue assim.",
                "Você apareceu de novo. 💪 Esse é todo o segredo. A sequência vive.",
                "Sem dias zero. ✅ Sequência preservada. Amanhã é a próxima batalha.",
                "Tijolo por tijolo. 🧱 Sua sequência está se tornando um muro. Não pare.",
                "Um dia mais perto do objetivo. 🎯 Sequência intacta. Respeito.",
                "Nem todo dia é um salto. Mas todo dia conta. 🦾 Sequência atualizada.",
                "Você não desistiu hoje. 🔥 Essa é a vitória. A sequência vive.",
                "Pequeno passo, grande sequência. 🐢 Consistência > talento. Sempre.",
                "Sequência estendida. 📈 Não perfeito, mas presente. Isso é suficiente.",
                "Mais um dia nos livros. 📚 Sequência = prova de que você pode confiar em si mesmo.",
                "A sequência é um espelho. 🪞 Mostra quem você realmente é. Hoje: forte.",
                "Você poderia ter pulado. Não pulou. 👊 Sequência honrada.",
                "Mais um dia. Mais um commit. Mais um passo em direção à vida que você quer. 🚀 Sequência garantida."
            ];
        } else {
            let streakMessages = [
                "Nova sequência desbloqueada! 🚀 Consistência sobre intensidade. Cada dia conta.",
                "A sequência continua! 🔥 Não rápido, mas constante. É assim que se ganha.",
                "Outro dia, outro passo. 🐢 Sua sequência está crescendo. Continue assim.",
                "Você apareceu de novo. 💪 Esse é todo o segredo. A sequência vive.",
                "Sem dias zero. ✅ Sequência preservada. Amanhã é a próxima batalha.",
                "Tijolo por tijolo. 🧱 Sua sequência está se tornando um muro. Não pare.",
                "Um dia mais perto do objetivo. 🎯 Sequência intacta. Respeito.",
                "Nem todo dia é um salto. Mas todo dia conta. 🦾 Sequência atualizada.",
                "Você não desistiu hoje. 🔥 Essa é a vitória. A sequência vive.",
                "Pequeno passo, grande sequência. 🐢 Consistência > talento. Sempre.",
                "Sequência estendida. 📈 Não perfeito, mas presente. Isso é suficiente.",
                "Mais um dia nos livros. 📚 Sequência = prova de que você pode confiar em si mesmo.",
                "A sequência é um espelho. 🪞 Mostra quem você realmente é. Hoje: forte.",
                "Você poderia ter pulado. Não pulou. 👊 Sequência honrada.",
                "Mais um dia. Mais um commit. Mais um passo em direção à vida que você quer. 🚀 Sequência garantida."
            ];
        }
    } else if(localStorage.getItem("language") === "fi") {
        if(streakMessages) {
            streakMessages = [
                "Uusi putki avattu! 🚀 Johdonmukaisuus ennen intensiteettiä. Jokainen päivä lasketaan.",
                "Putki jatkuu! 🔥 Ei nopeasti, mutta tasaisesti. Näin voitat.",
                "Toinen päivä, toinen askel. 🐢 Putkesi kasvaa. Jatka samaan malliin.",
                "Ilmaannuit jälleen. 💪 Se on koko salaisuus. Putki elää.",
                "Ei nollapäiviä. ✅ Putki säilytetty. Huominen on seuraava taistelu.",
                "Tiili tiileltä. 🧱 Putkestasi on tulossa muuri. Älä lopeta.",
                "Yksi päivä lähempänä tavoitetta. 🎯 Putki ehjä. Kunnioitus.",
                "Kaikki päivät eivät ole harppauksia. Mutta jokainen päivä lasketaan. 🦾 Putki päivitetty.",
                "Et luovuttanut tänään. 🔥 Se on voitto. Putki elää.",
                "Pieni askel, iso putki. 🐢 Johdonmukaisuus > lahjakkuus. Aina.",
                "Putki pidennetty. 📈 Ei täydellinen, mutta läsnäolo riittää.",
                "Toinen päivä kirjoissa. 📚 Putki = todiste siitä, että voit luottaa itseesi.",
                "Putki on peili. 🪞 Se näyttää, kuka todella olet. Tänään: vahva.",
                "Olisit voinut jättää väliin. Et jättänyt. 👊 Putki kunnialla.",
                "Yksi päivä lisää. Yksi commit lisää. Yksi askel kohti elämää, jota haluat. 🚀 Putki turvattu."
            ];
        } else {
            let streakMessages = [
                "Uusi putki avattu! 🚀 Johdonmukaisuus ennen intensiteettiä. Jokainen päivä lasketaan.",
                "Putki jatkuu! 🔥 Ei nopeasti, mutta tasaisesti. Näin voitat.",
                "Toinen päivä, toinen askel. 🐢 Putkesi kasvaa. Jatka samaan malliin.",
                "Ilmaannuit jälleen. 💪 Se on koko salaisuus. Putki elää.",
                "Ei nollapäiviä. ✅ Putki säilytetty. Huominen on seuraava taistelu.",
                "Tiili tiileltä. 🧱 Putkestasi on tulossa muuri. Älä lopeta.",
                "Yksi päivä lähempänä tavoitetta. 🎯 Putki ehjä. Kunnioitus.",
                "Kaikki päivät eivät ole harppauksia. Mutta jokainen päivä lasketaan. 🦾 Putki päivitetty.",
                "Et luovuttanut tänään. 🔥 Se on voitto. Putki elää.",
                "Pieni askel, iso putki. 🐢 Johdonmukaisuus > lahjakkuus. Aina.",
                "Putki pidennetty. 📈 Ei täydellinen, mutta läsnäolo riittää.",
                "Toinen päivä kirjoissa. 📚 Putki = todiste siitä, että voit luottaa itseesi.",
                "Putki on peili. 🪞 Se näyttää, kuka todella olet. Tänään: vahva.",
                "Olisit voinut jättää väliin. Et jättänyt. 👊 Putki kunnialla.",
                "Yksi päivä lisää. Yksi commit lisää. Yksi askel kohti elämää, jota haluat. 🚀 Putki turvattu."
            ];
        }
    } else if(localStorage.getItem("language") === "zh") {
        if(streakMessages) {
            streakMessages = [
                "新连续记录已解锁！🚀 坚持比强度更重要。每一天都很重要。",
                "连续记录继续！🔥 不快但稳定。这就是获胜的方式。",
                "又一天，又一步。🐢 你的连续记录在增长。继续加油。",
                "你又出现了。💪 这就是全部秘密。连续记录还活着。",
                "没有零日。✅ 连续记录已保存。明天是下一场战斗。",
                "一块一块。🧱 你的连续记录正在变成一堵墙。不要停下。",
                "离目标又近了一天。🎯 连续记录完好。尊重。",
                "并非每一天都是飞跃。但每一天都很重要。🦾 连续记录已更新。",
                "你今天没有放弃。🔥 这就是胜利。连续记录还活着。",
                "一小步，大连续记录。🐢 坚持 > 天赋。每次都是。",
                "连续记录延长了。📈 不完美，但存在就足够了。",
                "又一天记录在册。📚 连续记录 = 你可以信任自己的证明。",
                "连续记录是一面镜子。🪞 它展示了你真正的样子。今天：坚强。",
                "你本可以跳过。你没有。👊 连续记录值得尊重。",
                "又一天。又一次提交。又一步走向你想要的生活。🚀 连续记录已确保。"
            ];
        } else {
            let streakMessages = [
                "新连续记录已解锁！🚀 坚持比强度更重要。每一天都很重要。",
                "连续记录继续！🔥 不快但稳定。这就是获胜的方式。",
                "又一天，又一步。🐢 你的连续记录在增长。继续加油。",
                "你又出现了。💪 这就是全部秘密。连续记录还活着。",
                "没有零日。✅ 连续记录已保存。明天是下一场战斗。",
                "一块一块。🧱 你的连续记录正在变成一堵墙。不要停下。",
                "离目标又近了一天。🎯 连续记录完好。尊重。",
                "并非每一天都是飞跃。但每一天都很重要。🦾 连续记录已更新。",
                "你今天没有放弃。🔥 这就是胜利。连续记录还活着。",
                "一小步，大连续记录。🐢 坚持 > 天赋。每次都是。",
                "连续记录延长了。📈 不完美，但存在就足够了。",
                "又一天记录在册。📚 连续记录 = 你可以信任自己的证明。",
                "连续记录是一面镜子。🪞 它展示了你真正的样子。今天：坚强。",
                "你本可以跳过。你没有。👊 连续记录值得尊重。",
                "又一天。又一次提交。又一步走向你想要的生活。🚀 连续记录已确保。"
            ];
        }
    } else if(localStorage.getItem("language") === "hi") {
        if(streakMessages) {
            streakMessages = [
                "नई लगातार शुरू! 🚀 तीव्रता से अधिक निरंतरता। हर दिन मायने रखता है।",
                "लगातार जारी है! 🔥 तेज़ नहीं, लेकिन स्थिर। इसी तरह जीतते हैं।",
                "एक और दिन, एक और कदम। 🐢 आपकी लगातार बढ़ रही है। चलते रहें।",
                "आप फिर आए। 💪 यही पूरा रहस्य है। लगातार जीवित है।",
                "कोई शून्य दिन नहीं। ✅ लगातार सुरक्षित। कल अगली लड़ाई है।",
                "ईंट दर ईंट। 🧱 आपकी लगातार दीवार बन रही है। रुकें नहीं।",
                "लक्ष्य से एक दिन करीब। 🎯 लगातार बरकरार। सम्मान।",
                "हर दिन छलांग नहीं है। लेकिन हर दिन मायने रखता है। 🦾 लगातार अपडेट।",
                "आज आपने हार नहीं मानी। 🔥 यही जीत है। लगातार जीवित है।",
                "छोटा कदम, बड़ी लगातार। 🐢 निरंतरता > प्रतिभा। हर बार।",
                "लगातार बढ़ी। 📈 सही नहीं, लेकिन मौजूद। यही काफी है।",
                "एक और दिन किताबों में। 📚 लगातार = सबूत कि आप खुद पर भरोसा कर सकते हैं।",
                "लगातार एक दर्पण है। 🪞 यह दिखाता है कि आप वास्तव में कौन हैं। आज: मजबूत।",
                "आप छोड़ सकते थे। नहीं छोड़ा। 👊 लगातार सम्मानित।",
                "एक और दिन। एक और कमिट। एक और कदम उस जीवन की ओर जो आप चाहते हैं। 🚀 लगातार सुरक्षित।"
            ];
        } else {
            let streakMessages = [
                "नई लगातार शुरू! 🚀 तीव्रता से अधिक निरंतरता। हर दिन मायने रखता है।",
                "लगातार जारी है! 🔥 तेज़ नहीं, लेकिन स्थिर। इसी तरह जीतते हैं।",
                "एक और दिन, एक और कदम। 🐢 आपकी लगातार बढ़ रही है। चलते रहें।",
                "आप फिर आए। 💪 यही पूरा रहस्य है। लगातार जीवित है।",
                "कोई शून्य दिन नहीं। ✅ लगातार सुरक्षित। कल अगली लड़ाई है।",
                "ईंट दर ईंट। 🧱 आपकी लगातार दीवार बन रही है। रुकें नहीं।",
                "लक्ष्य से एक दिन करीब। 🎯 लगातार बरकरार। सम्मान।",
                "हर दिन छलांग नहीं है। लेकिन हर दिन मायने रखता है। 🦾 लगातार अपडेट।",
                "आज आपने हार नहीं मानी। 🔥 यही जीत है। लगातार जीवित है।",
                "छोटा कदम, बड़ी लगातार। 🐢 निरंतरता > प्रतिभा। हर बार।",
                "लगातार बढ़ी। 📈 सही नहीं, लेकिन मौजूद। यही काफी है।",
                "एक और दिन किताबों में। 📚 लगातार = सबूत कि आप खुद पर भरोसा कर सकते हैं।",
                "लगातार एक दर्पण है। 🪞 यह दिखाता है कि आप वास्तव में कौन हैं। आज: मजबूत।",
                "आप छोड़ सकते थे। नहीं छोड़ा। 👊 लगातार सम्मानित।",
                "एक और दिन। एक और कमिट। एक और कदम उस जीवन की ओर जो आप चाहते हैं। 🚀 लगातार सुरक्षित।"
            ];
        }
    } else if(localStorage.getItem("language") === "ar") {
        if(streakMessages) {
            streakMessages = [
                "تم فتح سلسلة جديدة! 🚀 الاستمرارية أهم من الشدة. كل يوم مهم.",
                "السلسلة مستمرة! 🔥 ليس سريعًا، لكن ثابتًا. هكذا تفوز.",
                "يوم آخر، خطوة أخرى. 🐢 سلسلتك تنمو. استمر.",
                "لقد ظهرت مرة أخرى. 💪 هذا هو السر كله. السلسلة حية.",
                "لا أيام صفرية. ✅ السلسلة محفوظة. الغد هو المعركة القادمة.",
                "طوبة فوق طوبة. 🧱 سلسلتك تصبح جدارًا. لا تتوقف.",
                "يوم أقرب للهدف. 🎯 السلسلة سليمة. احترام.",
                "ليس كل يوم قفزة. لكن كل يوم مهم. 🦾 السلسلة محدّثة.",
                "لم تستسلم اليوم. 🔥 هذا هو الفوز. السلسلة تعيش.",
                "خطوة صغيرة، سلسلة كبيرة. 🐢 الاستمرارية > الموهبة. كل مرة.",
                "تم تمديد السلسلة. 📈 ليست مثالية، لكنك حاضر. هذا يكفي.",
                "يوم آخر في السجلات. 📚 السلسلة = دليل أنك تثق بنفسك.",
                "السلسلة مرآة. 🪞 تُظهر من أنت حقًا. اليوم: قوي.",
                "كان بإمكانك التخطي. لم تفعل. 👊 السلسلة مُكرَّمة.",
                "يوم آخر. التزام آخر. خطوة أخرى نحو الحياة التي تريدها. 🚀 السلسلة مأمونة."
            ];
        } else {
            let streakMessages = [
                "تم فتح سلسلة جديدة! 🚀 الاستمرارية أهم من الشدة. كل يوم مهم.",
                "السلسلة مستمرة! 🔥 ليس سريعًا، لكن ثابتًا. هكذا تفوز.",
                "يوم آخر، خطوة أخرى. 🐢 سلسلتك تنمو. استمر.",
                "لقد ظهرت مرة أخرى. 💪 هذا هو السر كله. السلسلة حية.",
                "لا أيام صفرية. ✅ السلسلة محفوظة. الغد هو المعركة القادمة.",
                "طوبة فوق طوبة. 🧱 سلسلتك تصبح جدارًا. لا تتوقف.",
                "يوم أقرب للهدف. 🎯 السلسلة سليمة. احترام.",
                "ليس كل يوم قفزة. لكن كل يوم مهم. 🦾 السلسلة محدّثة.",
                "لم تستسلم اليوم. 🔥 هذا هو الفوز. السلسلة تعيش.",
                "خطوة صغيرة، سلسلة كبيرة. 🐢 الاستمرارية > الموهبة. كل مرة.",
                "تم تمديد السلسلة. 📈 ليست مثالية، لكنك حاضر. هذا يكفي.",
                "يوم آخر في السجلات. 📚 السلسلة = دليل أنك تثق بنفسك.",
                "السلسلة مرآة. 🪞 تُظهر من أنت حقًا. اليوم: قوي.",
                "كان بإمكانك التخطي. لم تفعل. 👊 السلسلة مُكرَّمة.",
                "يوم آخر. التزام آخر. خطوة أخرى نحو الحياة التي تريدها. 🚀 السلسلة مأمونة."
            ];
        }
    } else if(localStorage.getItem("language") === "fr") {
        if(streakMessages) {
            streakMessages = [
                "Nouvelle série débloquée ! 🚀 La régularité avant l'intensité. Chaque jour compte.",
                "La série continue ! 🔥 Pas rapide, mais régulier. C'est comme ça qu'on gagne.",
                "Un jour de plus, un pas de plus. 🐢 Ta série grandit. Continue.",
                "Tu es revenu encore une fois. 💪 C'est tout le secret. La série est vivante.",
                "Aucun jour zéro. ✅ Série préservée. Demain est la prochaine bataille.",
                "Brique par brique. 🧱 Ta série devient un mur. Ne t'arrête pas.",
                "Un jour de plus vers l'objectif. 🎯 Série intacte. Respect.",
                "Chaque jour n'est pas un bond. Mais chaque jour compte. 🦾 Série mise à jour.",
                "Tu n'as pas abandonné aujourd'hui. 🔥 C'est la victoire. La série vit.",
                "Petit pas, grande série. 🐢 La régularité > le talent. À chaque fois.",
                "Série prolongée. 📈 Pas parfaite, mais présente. Ça suffit.",
                "Un jour de plus dans les livres. 📚 Série = preuve que tu peux te faire confiance.",
                "La série est un miroir. 🪞 Elle montre qui tu es vraiment. Aujourd'hui : fort.",
                "Tu aurais pu sauter. Tu ne l'as pas fait. 👊 Série honorée.",
                "Un jour de plus. Un commit de plus. Un pas de plus vers la vie que tu veux. 🚀 Série assurée."
            ];
        } else {
            let streakMessages = [
                "Nouvelle série débloquée ! 🚀 La régularité avant l'intensité. Chaque jour compte.",
                "La série continue ! 🔥 Pas rapide, mais régulier. C'est comme ça qu'on gagne.",
                "Un jour de plus, un pas de plus. 🐢 Ta série grandit. Continue.",
                "Tu es revenu encore une fois. 💪 C'est tout le secret. La série est vivante.",
                "Aucun jour zéro. ✅ Série préservée. Demain est la prochaine bataille.",
                "Brique par brique. 🧱 Ta série devient un mur. Ne t'arrête pas.",
                "Un jour de plus vers l'objectif. 🎯 Série intacte. Respect.",
                "Chaque jour n'est pas un bond. Mais chaque jour compte. 🦾 Série mise à jour.",
                "Tu n'as pas abandonné aujourd'hui. 🔥 C'est la victoire. La série vit.",
                "Petit pas, grande série. 🐢 La régularité > le talent. À chaque fois.",
                "Série prolongée. 📈 Pas parfaite, mais présente. Ça suffit.",
                "Un jour de plus dans les livres. 📚 Série = preuve que tu peux te faire confiance.",
                "La série est un miroir. 🪞 Elle montre qui tu es vraiment. Aujourd'hui : fort.",
                "Tu aurais pu sauter. Tu ne l'as pas fait. 👊 Série honorée.",
                "Un jour de plus. Un commit de plus. Un pas de plus vers la vie que tu veux. 🚀 Série assurée."
            ];
        }
    } else if(localStorage.getItem("language") === "it") {
        if(streakMessages) {
            streakMessages = [
                "Nuova serie sbloccata! 🚀 Costanza prima dell'intensità. Ogni singolo giorno conta.",
                "La serie continua! 🔥 Non veloce, ma costante. È così che si vince.",
                "Un altro giorno, un altro passo. 🐢 La tua serie sta crescendo. Continua così.",
                "Ti sei presentato di nuovo. 💪 Questo è tutto il segreto. La serie è viva.",
                "Nessun giorno zero. ✅ Serie preservata. Domani è la prossima battaglia.",
                "Mattone dopo mattone. 🧱 La tua serie sta diventando un muro. Non fermarti.",
                "Un giorno più vicino all'obiettivo. 🎯 Serie intatta. Rispetto.",
                "Non ogni giorno è un salto. Ma ogni giorno conta. 🦾 Serie aggiornata.",
                "Non hai mollato oggi. 🔥 Questa è la vittoria. La serie vive.",
                "Piccolo passo, grande serie. 🐢 Costanza > talento. Ogni volta.",
                "Serie estesa. 📈 Non perfetta, ma presente. Basta questo.",
                "Un altro giorno nei libri. 📚 Serie = prova che puoi fidarti di te stesso.",
                "La serie è uno specchio. 🪞 Mostra chi sei davvero. Oggi: forte.",
                "Potevi saltare. Non l'hai fatto. 👊 Serie onorata.",
                "Un giorno in più. Un commit in più. Un passo in più verso la vita che vuoi. 🚀 Serie assicurata."
            ];
        } else {
            let streakMessages = [
                "Nuova serie sbloccata! 🚀 Costanza prima dell'intensità. Ogni singolo giorno conta.",
                "La serie continua! 🔥 Non veloce, ma costante. È così che si vince.",
                "Un altro giorno, un altro passo. 🐢 La tua serie sta crescendo. Continua così.",
                "Ti sei presentato di nuovo. 💪 Questo è tutto il segreto. La serie è viva.",
                "Nessun giorno zero. ✅ Serie preservata. Domani è la prossima battaglia.",
                "Mattone dopo mattone. 🧱 La tua serie sta diventando un muro. Non fermarti.",
                "Un giorno più vicino all'obiettivo. 🎯 Serie intatta. Rispetto.",
                "Non ogni giorno è un salto. Ma ogni giorno conta. 🦾 Serie aggiornata.",
                "Non hai mollato oggi. 🔥 Questa è la vittoria. La serie vive.",
                "Piccolo passo, grande serie. 🐢 Costanza > talento. Ogni volta.",
                "Serie estesa. 📈 Non perfetta, ma presente. Basta questo.",
                "Un altro giorno nei libri. 📚 Serie = prova che puoi fidarti di te stesso.",
                "La serie è uno specchio. 🪞 Mostra chi sei davvero. Oggi: forte.",
                "Potevi saltare. Non l'hai fatto. 👊 Serie onorata.",
                "Un giorno in più. Un commit in più. Un passo in più verso la vita che vuoi. 🚀 Serie assicurata."
            ];
        }
    } else if(localStorage.getItem("language") === "be") {
        if(streakMessages) {
            streakMessages = [
                "Новая серыя разблакавана! 🚀 Паслядоўнасць важнейшая за інтэнсіўнасць. Кожны дзень мае значэнне.",
                "Серыя працягваецца! 🔥 Не хутка, але стабільна. Вось як перамагаюць.",
                "Яшчэ адзін дзень, яшчэ адзін крок. 🐢 Твая серыя расце. Працягвай у тым жа духу.",
                "Ты зноў з'явіўся. 💪 У гэтым увесь сакрэт. Серыя жыве.",
                "Ніводнага прапушчанага дня. ✅ Серыя захавана. Заўтра — наступная бітва.",
                "Цэгла за цэглай. 🧱 Твая серыя становіцца сцяной. Не спыняйся.",
                "Яшчэ на адзін дзень бліжэй да мэты. 🎯 Серыя цэлая. Рэспект.",
                "Не кожны дзень — прарыў. Але кожны дзень мае значэнне. 🦾 Серыя абноўлена.",
                "Ты не здаўся сёння. 🔥 Гэта перамога. Серыя жыве.",
                "Маленькі крок, вялікая серыя. 🐢 Паслядоўнасць > талент. Заўсёды.",
                "Серыя працягнута. 📈 Не ідэальна, але прысутнасць — ужо дастаткова.",
                "Яшчэ адзін дзень у скарбонку. 📚 Серыя = доказ таго, што ты можаш давяраць сабе.",
                "Серыя — гэта люстэрка. 🪞 Яно паказвае, хто ты насамрэч. Сёння: моцны.",
                "Ты мог прапусціць. Але не прапусціў. 👊 Серыя пацверджана.",
                "Яшчэ адзін дзень. Яшчэ адзін коміт. Яшчэ адзін крок да жыцця, якога ты хочаш. 🚀 Серыя захавана."
            ];
        } else {
            let streakMessages = [
                "Новая серыя разблакавана! 🚀 Паслядоўнасць важнейшая за інтэнсіўнасць. Кожны дзень мае значэнне.",
                "Серыя працягваецца! 🔥 Не хутка, але стабільна. Вось як перамагаюць.",
                "Яшчэ адзін дзень, яшчэ адзін крок. 🐢 Твая серыя расце. Працягвай у тым жа духу.",
                "Ты зноў з'явіўся. 💪 У гэтым увесь сакрэт. Серыя жыве.",
                "Ніводнага прапушчанага дня. ✅ Серыя захавана. Заўтра — наступная бітва.",
                "Цэгла за цэглай. 🧱 Твая серыя становіцца сцяной. Не спыняйся.",
                "Яшчэ на адзін дзень бліжэй да мэты. 🎯 Серыя цэлая. Рэспект.",
                "Не кожны дзень — прарыў. Але кожны дзень мае значэнне. 🦾 Серыя абноўлена.",
                "Ты не здаўся сёння. 🔥 Гэта перамога. Серыя жыве.",
                "Маленькі крок, вялікая серыя. 🐢 Паслядоўнасць > талент. Заўсёды.",
                "Серыя працягнута. 📈 Не ідэальна, але прысутнасць — ужо дастаткова.",
                "Яшчэ адзін дзень у скарбонку. 📚 Серыя = доказ таго, што ты можаш давяраць сабе.",
                "Серыя — гэта люстэрка. 🪞 Яно паказвае, хто ты насамрэч. Сёння: моцны.",
                "Ты мог прапусціць. Але не прапусціў. 👊 Серыя пацверджана.",
                "Яшчэ адзін дзень. Яшчэ адзін коміт. Яшчэ адзін крок да жыцця, якога ты хочаш. 🚀 Серыя захавана."
            ];
        }
    } else if(localStorage.getItem("language") === "hy") {
        if(streakMessages) {
            streakMessages = [
                "Նոր շարքը բացվեց! 🚀 Հետևողականությունը գերազանցում է ինտենսիվությանը։ Ամեն մեկ օրը կարևոր է։",
                "Շարքը շարունակվում է! 🔥 Ոչ արագ, այլ կայուն։ Այդպես են հաղթում։",
                "Եվս մեկ օր, ևս մեկ քայլ։ 🐢 Քո շարքը աճում է։ Շարունակիր։",
                "Դու նորից հայտնվեցիր։ 💪 Ամբողջ գաղտնիքը սա է։ Շարքը կենդանի է։",
                "Ոչ մի զրոյական օր։ ✅ Շարքը պահպանված է։ Վաղը հաջորդ մարտն է։",
                "Աղյուս առ աղյուս։ 🧱 Քո շարքը դառնում է պատ։ Մի՛ կանգնիր։",
                "Եվս մեկ օր մոտ նպատակին։ 🎯 Շարքը անձեռնմխելի է։ Հարգանք։",
                "Ամեն օր չէ, որ թռիչք է։ Բայց ամեն օր կարևոր է։ 🦾 Շարքը թարմացված է։",
                "Այսօր չհանձնվեցիր։ 🔥 Դա է հաղթանակը։ Շարքը ապրում է։",
                "Փոքր քայլ, մեծ շարք։ 🐢 Հետևողականություն > տաղանդ։ Ամեն անգամ։",
                "Շարքը երկարացվեց։ 📈 Ոչ կատարյալ, բայց ներկա։ Դա բավական է։",
                "Եվս մեկ օր գրքերում։ 📚 Շարք = ապացույց, որ կարող ես վստահել ինքդ քեզ։",
                "Շարքը հայելի է։ 🪞 Այն ցույց է տալիս, թե ով ես իրականում։ Այսօր՝ ուժեղ։",
                "Կարող էիր բաց թողնել։ Չբաց թողեցիր։ 👊 Շարքը պատվի արժանացավ։",
                "Եվս մեկ օր։ Եվս մեկ commit։ Եվս մեկ քայլ դեպի այն կյանքը, որը ցանկանում ես։ 🚀 Շարքը ապահովված է։"
            ];
        } else {
            let streakMessages = [
                "Նոր շարքը բացվեց! 🚀 Հետևողականությունը գերազանցում է ինտենսիվությանը։ Ամեն մեկ օրը կարևոր է։",
                "Շարքը շարունակվում է! 🔥 Ոչ արագ, այլ կայուն։ Այդպես են հաղթում։",
                "Եվս մեկ օր, ևս մեկ քայլ։ 🐢 Քո շարքը աճում է։ Շարունակիր։",
                "Դու նորից հայտնվեցիր։ 💪 Ամբողջ գաղտնիքը սա է։ Շարքը կենդանի է։",
                "Ոչ մի զրոյական օր։ ✅ Շարքը պահպանված է։ Վաղը հաջորդ մարտն է։",
                "Աղյուս առ աղյուս։ 🧱 Քո շարքը դառնում է պատ։ Մի՛ կանգնիր։",
                "Եվս մեկ օր մոտ նպատակին։ 🎯 Շարքը անձեռնմխելի է։ Հարգանք։",
                "Ամեն օր չէ, որ թռիչք է։ Բայց ամեն օր կարևոր է։ 🦾 Շարքը թարմացված է։",
                "Այսօր չհանձնվեցիր։ 🔥 Դա է հաղթանակը։ Շարքը ապրում է։",
                "Փոքր քայլ, մեծ շարք։ 🐢 Հետևողականություն > տաղանդ։ Ամեն անգամ։",
                "Շարքը երկարացվեց։ 📈 Ոչ կատարյալ, բայց ներկա։ Դա բավական է։",
                "Եվս մեկ օր գրքերում։ 📚 Շարք = ապացույց, որ կարող ես վստահել ինքդ քեզ։",
                "Շարքը հայելի է։ 🪞 Այն ցույց է տալիս, թե ով ես իրականում։ Այսօր՝ ուժեղ։",
                "Կարող էիր բաց թողնել։ Չբաց թողեցիր։ 👊 Շարքը պատվի արժանացավ։",
                "Եվս մեկ օր։ Եվս մեկ commit։ Եվս մեկ քայլ դեպի այն կյանքը, որը ցանկանում ես։ 🚀 Շարքը ապահովված է։"
            ];
        }
    }
}