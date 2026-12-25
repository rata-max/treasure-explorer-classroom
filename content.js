// Set these switches to true immediately before releasing each assignment.
// Locked ZIPs are excluded from the deployed Pages artifact.
window.RELEASES = {
  "week1_tuesday": false,
  "week1_thursday": false,
  "week2_tuesday": false,
  "week2_thursday": false,
  "week3_tuesday": false
};

window.SITE_CONTENT = {
  "semester": "Problem Solving Techniques · Fall 2026",
  "badge": "3-HOUR LABS",
  "title": "Explore.",
  "subtitle": "Collect. Return.",
  "description": "Five sessions, five different problems. Exercises (W1 Tue/Thu, W2 Thu) use public maps; tests (W2 Tue, W3 Tue) use hidden maps and written questions. Teams of two, no AI, 180 minutes per session.",
  "labHours": "3H",
  "initialEnergy": "PER MAP",
  "submission": "student_policy.py",
  "pythonVersion": "Python 3.11+",
  "command": "python -m treasure_explorer --map maps/<map name>.json --agent agent.py --view",
  "scoreFormula": "50 EXIT BONUS + TREASURE + ENERGY LEFT",
  "noExitRule": "NO EXIT, NO SCORE",
  "missionLabel": "01 / MISSION",
  "missionTitle": "Read the map, then plan.",
  "missionDescription": "The goal: in the end you can solve a problem nobody has shown you before, and give reasons for your solution. You write a few small functions in student_policy.py; the fixed agent.py calls them, walks the bot and collects the treasures. Every session is a different kind of problem: the ideas carry over, finished code does not.",
  "process": [
    [
      "01",
      "READ",
      "README.md"
    ],
    [
      "02",
      "WRITE",
      "student_policy.py"
    ],
    [
      "03",
      "CHECK",
      "learning_checks.py"
    ],
    [
      "04",
      "SCORE",
      "grade.py"
    ]
  ],
  "rules": [
    {
      "number": "RULE 01",
      "title": "A new problem each time",
      "text": "W1 Tuesday: read the map and walk its corridors. W1 Thursday: up to 8 treasures, which ones and in which order. W2 Thursday: mud, water and about 30 treasures. The two tests add a new rule that is announced that day."
    },
    {
      "number": "RULE 02",
      "title": "Return first",
      "text": "Treasure counts only after the bot reaches the exit. No exit, an error or more than 10 seconds: that map scores 0."
    },
    {
      "number": "RULE 03",
      "title": "Energy is score",
      "text": "Normal 1 · Mud 4 · Water 7 (from W2 Thursday) · Collect 1. Energy left at the exit is added to the score."
    }
  ],
  "rubric": [
    [
      "W1 TUE",
      "Not graded · Basic 60 + challenge 40",
      "Orientation. Six public maps made of corridors without branches, no search algorithm: read the map, walk a corridor, choose the best one. Each map: escape 50% + improvement from B (simplest method) to T (best known score) 50%."
    ],
    [
      "W1 THU",
      "Not graded · Basic 60 + challenge 40",
      "Exercise. Seven public maps with up to 8 treasures: write BFS, then design how to choose the treasures and their order (a starter that loses points is given). Each map: escape 50% + improvement from B (simplest method) to T (best known score) 50%."
    ],
    [
      "W2 TUE",
      "Test 1 · Hidden maps 80 + questions 20",
      "The new rule is announced that day. 10% of the overall course grade. Only the instructor's hidden maps count; the public maps are practice. Each map: escape 50% + improvement from B (simplest method) to T (best known score) 50%; basic 60 + challenge 40, then x 0.8. The TA grades the written questions."
    ],
    [
      "W2 THU",
      "Not graded · Basic 60 + challenge 40",
      "Exercise. Eight public maps with mud (4) and water (7): write Dijkstra, then find a good plan. Challenge maps have 29 to 31 treasures, too many to compare every plan, so a better method scores more. Each map: escape 50% + improvement from B (simplest method) to T (best known score) 50%."
    ],
    [
      "W3 TUE",
      "Test 2 · Hidden maps 80 + questions 20",
      "The new rule is announced that day. 10% of the overall course grade. Only the instructor's hidden maps count; the public maps are practice. Each map: escape 50% + improvement from B (simplest method) to T (best known score) 50%; basic 60 + challenge 40, then x 0.8. The TA grades the written questions."
    ],
    [
      "W3 THU",
      "Final presentation · 5% of the course grade",
      "15 to 20 minutes per team, then questions. Six points must be in it: a diagram of how the functions of your Week 3 Tuesday solution work together, your key decisions, links to earlier sessions, a comparison of two or more methods, one failure, and the contribution, reflection and limits of each member. Submit your slides on the LMS. The date, the deadline, the order and the slide format are announced there. The course weights of all sessions are in the rulebook, section 06."
    ]
  ],
  "submissionRules": [
    "Run with --agent agent.py; edit and submit only student_policy.py. Official fixed files are used for grading.",
    "Submit student_policy.py on the LMS before the end of that day's class. This also applies to the exercises, although they are not graded.",
    "Do not modify agent.py, policy_helpers.py, the engine, maps, tests, or configuration files.",
    "The agent must not access files, networks, subprocesses, or external packages.",
    "Write the TODO functions of student_policy.py and keep their names and arguments. You may add your own helper functions.",
    "Tests: also answer the written questions in ANSWERS in student_policy.py, in Korean or English."
  ],
  "integrityRules": [
    "Work in a team of two. Both members must be able to explain the important design decisions in your code. Do not share code with other teams.",
    "Use only the class slides, the README, the guides and the docstrings of the current session. No Week 6/7 materials, AI or web searches.",
    "Do not copy from earlier code of THIS project (your own team's included) kept open beside you. Recalling the ideas and writing the code again is allowed.",
    "AI code completion (Copilot, IntelliCode, Cursor, ...) counts as AI. Open the extracted session folder itself in VS Code: its .vscode/settings.json switches completion off. Do not change it.",
    "Do not publish answers before grading ends, or identify maps/seeds through hardcoding or side channels."
  ],
  "stages": [
    {
      "number": "01",
      "week": "WEEK 1",
      "day": "TUESDAY",
      "title": "READ THE MAP ★",
      "unlocked": false,
      "tagline": "See how the files connect, and walk a treasure map with your own code.",
      "focus": "Orientation · Corridors, no search algorithm · Public maps",
      "repositoryUrl": null,
      "objectives": [
        "FILE_TOUR: open the project files and answer five quick questions (not graded).",
        "find_tile, neighbors, route_energy, walk_corridor: read the map and follow one corridor to the exit. That is enough for the basic maps.",
        "choose_route: with two or three corridors, choose the one with the highest score."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "PUBLIC SCORE",
        "title": "Six public maps: basic 60 + challenge 40.",
        "text": "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40. B is the lowest score of a corridor that reaches the exit, T the highest."
      }
    },
    {
      "number": "02",
      "week": "WEEK 1",
      "day": "THURSDAY",
      "title": "SEVERAL TREASURES ★★",
      "unlocked": false,
      "tagline": "New: mazes with branches and up to 8 treasures. Choose which ones, in which order.",
      "focus": "BFS · Design the plan yourself · Public maps",
      "repositoryUrl": null,
      "objectives": [
        "bfs_distances: finish the BFS frame; the neighbours of each cell are yours. One BFS gives the distance to every cell.",
        "plan_cost: the energy one plan needs.",
        "choose_targets: a starter (nearest treasure first) is given and loses points. Find out why, then return the plan with the highest score.",
        "Used again from Tuesday: neighbors is now a part of BFS, route_energy becomes plan_cost, and choose_route becomes choose_targets."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "PUBLIC SCORE",
        "title": "Seven public maps: basic 60 + challenge 40.",
        "text": "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40. B is the score of walking straight to the exit, T the best possible score."
      }
    },
    {
      "number": "03",
      "week": "WEEK 2",
      "day": "TUESDAY",
      "title": "TEST 1 ★★★",
      "unlocked": false,
      "tagline": "A rule you have not seen before, announced in class.",
      "focus": "New rule · Hidden maps · Written questions",
      "repositoryUrl": null,
      "objectives": [
        "Read the README in the ZIP first: it has the new rule, the functions to write and the practice maps.",
        "Use what you learned in the exercises on the new rule. You get less code than in an exercise: mostly descriptions and examples.",
        "learning_checks.py only runs the examples in the file. Passing it does not mean that your answer is right.",
        "Written questions (20 points): write your answers in ANSWERS in student_policy.py, in Korean or English."
      ],
      "deliverables": [
        "student_policy.py (code and ANSWERS)"
      ],
      "evaluation": {
        "label": "HIDDEN SCORE",
        "title": "Hidden maps 80 + written questions 20.",
        "text": "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40. B is the score of the simplest method, T the best score we know of. The hidden-map score counts x 0.8. The TA grades the written questions (20 points). Public grade.py --practice is ungraded practice. 10% of the overall course grade."
      }
    },
    {
      "number": "04",
      "week": "WEEK 2",
      "day": "THURSDAY",
      "title": "TOO MANY TREASURES ★★★",
      "unlocked": false,
      "tagline": "Mud, water and about 30 treasures. You cannot compare every plan, so find as good a plan as you can.",
      "focus": "Dijkstra · 10-second limit · Public maps",
      "repositoryUrl": null,
      "objectives": [
        "dijkstra_distances: the heap and the loop are given; the neighbour updates (TERRAIN_COST) are yours.",
        "plan_cost: the same frame as on Week 1 Thursday.",
        "choose_targets: once plan_cost and dijkstra_distances are done, the starter (nearest treasure first) gives about 57 points. Try an idea, measure it with grade.py, keep it if the score goes up.",
        "Used again: the frame of BFS (Dijkstra takes the cells in another order), the same plan_cost, and comparing plans by their score."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "PUBLIC SCORE",
        "title": "Eight public maps: basic 60 + challenge 40.",
        "text": "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40. B is the score of the starter, T the best score we have found."
      }
    },
    {
      "number": "05",
      "week": "WEEK 3",
      "day": "TUESDAY",
      "title": "TEST 2 ★★★★",
      "unlocked": false,
      "tagline": "A rule you have not seen before, announced in class.",
      "focus": "New rule · Hidden maps · Written questions",
      "repositoryUrl": null,
      "objectives": [
        "Read the README in the ZIP first: it has the new rule, the functions to write and the practice maps.",
        "Use what you learned in the exercises on the new rule. You get less code than in an exercise: mostly descriptions and examples.",
        "learning_checks.py only runs the examples in the file. Passing it does not mean that your answer is right.",
        "Written questions (20 points): write your answers in ANSWERS in student_policy.py, in Korean or English."
      ],
      "deliverables": [
        "student_policy.py (code and ANSWERS)"
      ],
      "evaluation": {
        "label": "HIDDEN SCORE",
        "title": "Hidden maps 80 + written questions 20.",
        "text": "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40. B is the score of the simplest method, T the best score we know of. The hidden-map score counts x 0.8. The TA grades the written questions (20 points). Public grade.py --practice is ungraded practice. 10% of the overall course grade; the Thursday presentation is a separate 5%."
      }
    }
  ],
  "stageRules": [
    [
      "One to three corridors lead from S to E, without branches. Treasures in a corridor are picked up in passing, 1 energy each.",
      "Return the whole walk: a list of cells from S to E, one step at a time.",
      "If the energy runs out before the exit, that map scores 0.",
      "Use one generic student_policy.py for all maps; no hardcoded map identification.",
      "Your score: grade.py. No hidden maps. This exercise is not part of the course grade.",
      "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40."
    ],
    [
      "Finish bfs_distances (up, down, left, right, walls, map borders), then plan_cost. With both done, the given starter already runs.",
      "choose_targets: watch with --view why the starter (nearest treasure first) loses points, then design a better method. A plan must never need more energy than you have.",
      "Use one generic student_policy.py for all maps; no hardcoded map identification.",
      "Your score: grade.py. No hidden maps. This exercise is not part of the course grade.",
      "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40."
    ],
    [
      "The new rule is in the README of the ZIP and at the top of student_policy.py.",
      "Public maps are practice: grade.py --practice. The instructor runs the hidden maps, which follow the same rules.",
      "Answer the written questions in ANSWERS (20 points).",
      "Use one generic student_policy.py for all maps; no hardcoded map identification.",
      "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40."
    ],
    [
      "Entering mud costs 4 and water 7, so the route with the fewest steps is not always the cheapest.",
      "Challenge maps have 29 to 31 treasures: no program can check every plan. A better method scores more.",
      "10 seconds per map, and 0 points above that. You may measure the time with time.perf_counter(); stop after 7 or 8 seconds.",
      "Use one generic student_policy.py for all maps; no hardcoded map identification.",
      "Your score: grade.py. No hidden maps. This exercise is not part of the course grade.",
      "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40."
    ],
    [
      "The new rule is in the README of the ZIP and at the top of student_policy.py.",
      "Public maps are practice: grade.py --practice. The instructor runs the hidden maps, which follow the same rules.",
      "Answer the written questions in ANSWERS (20 points).",
      "Use one generic student_policy.py for all maps; no hardcoded map identification.",
      "Each map: escape 50% + B/T improvement 50%. Basic/challenge group weights 60/40."
    ]
  ],
  "stageCommands": [
    "python grade.py",
    "python grade.py",
    "python grade.py --practice",
    "python grade.py",
    "python grade.py --practice"
  ],
  "batchCommands": {
    "powershell": "Get-ChildItem maps/*.json | ForEach-Object { python -m treasure_explorer --map $_.FullName --agent agent.py }",
    "bash": "for map in maps/*.json; do python -m treasure_explorer --map \"$map\" --agent agent.py; done",
    "tests": "python -m unittest discover -s tests -v"
  }
};

window.SITE_CONTENT_KO = {
  "semester": "문제해결기법 · 2026년 가을학기",
  "badge": "3시간 실습",
  "title": "탐험하라.",
  "subtitle": "수집하라. 귀환하라.",
  "description": "다섯 회차, 서로 다른 다섯 문제입니다. 연습 회차(1주차 화·목, 2주차 목)는 공개 맵, 테스트 회차(2주차 화, 3주차 화)는 비공개 맵과 서술 문제로 평가합니다. 2인 팀, AI 금지, 회차당 180분입니다.",
  "labHours": "3H",
  "initialEnergy": "맵마다",
  "submission": "student_policy.py",
  "pythonVersion": "Python 3.11+",
  "command": "python -m treasure_explorer --map maps/<맵 이름>.json --agent agent.py --view",
  "scoreFormula": "50 출구 보너스 + 보물 가치 + 남은 에너지",
  "noExitRule": "출구 미도달 시 점수 없음",
  "missionLabel": "01 / 임무",
  "missionTitle": "지도를 읽고, 계획을 세우고.",
  "missionDescription": "목표는 아무도 풀이를 알려 주지 않은 문제를 스스로 풀고, 왜 그렇게 풀었는지 근거를 들어 설명하는 것입니다. student_policy.py에 작은 함수 몇 개를 작성하면 고정 파일 agent.py가 그 함수를 불러 봇을 움직이고 보물을 줍습니다. 회차마다 다른 종류의 문제라서, 배운 생각은 이어지지만 앞 회차의 코드를 그대로 내면 풀리지 않습니다.",
  "process": [
    [
      "01",
      "읽기",
      "README.md"
    ],
    [
      "02",
      "작성",
      "student_policy.py"
    ],
    [
      "03",
      "확인",
      "learning_checks.py"
    ],
    [
      "04",
      "점수",
      "grade.py"
    ]
  ],
  "rules": [
    {
      "number": "규칙 01",
      "title": "매번 다른 문제입니다",
      "text": "1주차 화요일은 지도를 읽고 통로 걷기, 1주차 목요일은 보물 최대 8개 중 어떤 것을 어떤 순서로 주울지, 2주차 목요일은 진흙·물과 보물 약 30개입니다. 두 테스트에는 새 규칙이 더해지며, 그 규칙은 당일 공개합니다."
    },
    {
      "number": "규칙 02",
      "title": "귀환이 먼저입니다",
      "text": "출구에 도달해야 보물 점수가 인정됩니다. 출구에 못 가거나, 오류가 나거나, 10초를 넘기면 그 맵은 0점입니다."
    },
    {
      "number": "규칙 03",
      "title": "에너지가 점수입니다",
      "text": "일반 1 · 진흙 4 · 물 7(2주차 목요일부터) · 수집 1. 출구에서 남은 에너지가 점수에 더해집니다."
    }
  ],
  "rubric": [
    [
      "W1 TUE",
      "성적 미반영 · 기본 60 + 도전 40",
      "OT. 갈림길 없는 통로로 된 공개 맵 6개이고 탐색 알고리즘은 없습니다. 지도를 읽고, 통로를 걷고, 가장 좋은 통로를 고릅니다. 각 맵: 탈출 50% + B(가장 단순한 방법의 점수)에서 T(아는 최고 점수)까지의 개선 50%."
    ],
    [
      "W1 THU",
      "성적 미반영 · 기본 60 + 도전 40",
      "연습. 보물이 최대 8개인 공개 맵 7개: BFS를 작성하고, 어떤 보물을 어떤 순서로 주울지 고르는 방법을 직접 설계합니다(점수를 잃는 시작 코드 제공). 각 맵: 탈출 50% + B(가장 단순한 방법의 점수)에서 T(아는 최고 점수)까지의 개선 50%."
    ],
    [
      "W2 TUE",
      "테스트 1 · 비공개 맵 80 + 서술 20",
      "새 규칙은 당일 공개합니다. 전체 성적의 10%입니다. 교수자의 비공개 맵만 반영하며 공개 맵은 연습용입니다. 각 맵: 탈출 50% + B(가장 단순한 방법의 점수)에서 T(아는 최고 점수)까지의 개선 50%, 기본 60 + 도전 40에 0.8을 곱합니다. 서술 문제는 조교가 채점합니다."
    ],
    [
      "W2 THU",
      "성적 미반영 · 기본 60 + 도전 40",
      "연습. 진흙(4)·물(7)이 있는 공개 맵 8개: Dijkstra를 작성하고 좋은 계획을 찾습니다. 도전 맵은 보물이 29~31개라 모든 계획을 비교할 수 없고, 더 좋은 방법이 더 높은 점수를 받습니다. 각 맵: 탈출 50% + B(가장 단순한 방법의 점수)에서 T(아는 최고 점수)까지의 개선 50%."
    ],
    [
      "W3 TUE",
      "테스트 2 · 비공개 맵 80 + 서술 20",
      "새 규칙은 당일 공개합니다. 전체 성적의 10%입니다. 교수자의 비공개 맵만 반영하며 공개 맵은 연습용입니다. 각 맵: 탈출 50% + B(가장 단순한 방법의 점수)에서 T(아는 최고 점수)까지의 개선 50%, 기본 60 + 도전 40에 0.8을 곱합니다. 서술 문제는 조교가 채점합니다."
    ],
    [
      "W3 THU",
      "최종 발표 · 전체 성적의 5%",
      "팀마다 15~20분 발표 후 질문을 받습니다. 여섯 가지를 반드시 담습니다: 3주차 화요일 풀이의 구조도, 중요한 결정, 앞 회차와의 연결, 두 가지 이상의 방법 비교, 실패 사례 하나, 팀원별 기여도·소감·한계. 발표 슬라이드는 LMS에 제출합니다. 날짜, 제출 기한, 순서, 슬라이드 형식은 LMS로 알립니다. 회차별 성적 비중은 규칙집 06에 있습니다."
    ]
  ],
  "submissionRules": [
    "실행은 --agent agent.py, 수정·제출은 student_policy.py 하나입니다. 공식 고정 파일로 재실행합니다.",
    "student_policy.py는 당일 강의시간 안에 LMS에 제출합니다. 연습 회차는 성적에 들어가지 않지만 똑같이 제출합니다.",
    "agent.py, policy_helpers.py, 엔진, 맵, 테스트, 설정 파일은 수정하지 마세요.",
    "에이전트는 파일, 네트워크, 서브프로세스, 외부 패키지에 접근해서는 안 됩니다.",
    "student_policy.py의 TODO 함수를 작성하고, 함수 이름과 인자는 바꾸지 않습니다. 필요한 보조 함수는 추가해도 됩니다.",
    "테스트 회차에서는 student_policy.py의 ANSWERS에 서술 문제의 답도 씁니다(한국어나 영어)."
  ],
  "integrityRules": [
    "2인 팀으로 진행하며, 두 사람 모두 코드의 주요 설계를 설명할 수 있어야 합니다. 다른 팀과 코드를 공유하지 않습니다.",
    "그 회차의 수업 슬라이드, README, 안내서, 코드 안의 설명만 참고합니다. 기존 Week 6·7 자료·AI·웹 검색은 금지합니다.",
    "이번 프로젝트의 이전 회차 코드(우리 팀 코드 포함)를 옆에 띄워 놓고 보면서 옮겨 쓰는 것은 금지합니다. 배운 개념을 떠올려 새로 작성하는 것은 괜찮습니다.",
    "AI 자동완성(Copilot, IntelliCode, Cursor 등)도 AI입니다. 압축을 푼 회차 폴더 자체를 VS Code로 열면 .vscode/settings.json이 자동완성을 끕니다. 이 설정을 바꾸지 마세요.",
    "채점이 끝나기 전 답안 공개, 맵·좌표·시드 하드코딩과 사이드 채널 이용은 금지합니다."
  ],
  "stages": [
    {
      "number": "01",
      "week": "1주차",
      "day": "화요일",
      "title": "지도 읽기 ★",
      "unlocked": false,
      "tagline": "파일이 어떻게 이어지는지 보고, 내 코드로 보물 지도를 걸어 봅니다.",
      "focus": "OT · 갈림길 없는 통로 · 탐색 알고리즘 없음 · 공개 맵",
      "repositoryUrl": null,
      "objectives": [
        "FILE_TOUR: 프로젝트 파일을 열어 보며 짧은 질문 5개에 답합니다(성적과 무관).",
        "find_tile, neighbors, route_energy, walk_corridor: 지도를 읽고 통로 하나를 출구까지 따라갑니다. 기본 맵은 여기까지면 충분합니다.",
        "choose_route: 통로가 두세 개일 때 점수가 가장 높은 통로를 고릅니다."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "공개 score 평가",
        "title": "공개 맵 6개: 기본 60 + 도전 40.",
        "text": "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다. B는 출구에 닿는 통로 중 가장 낮은 점수, T는 가장 높은 점수입니다."
      }
    },
    {
      "number": "02",
      "week": "1주차",
      "day": "목요일",
      "title": "여러 보물 계획 ★★",
      "unlocked": false,
      "tagline": "새로 생긴 것: 갈림길이 있는 미로와 보물 최대 8개. 어떤 보물을 어떤 순서로 주울지 고르세요.",
      "focus": "BFS · 계획 방법 직접 설계 · 공개 맵",
      "repositoryUrl": null,
      "objectives": [
        "bfs_distances: BFS 틀에서 칸마다 이웃 처리를 직접 작성합니다. BFS 한 번으로 모든 칸까지의 거리를 구합니다.",
        "plan_cost: 계획 하나에 드는 에너지를 계산합니다.",
        "choose_targets: 점수를 잃는 시작 코드(가장 가까운 보물부터)가 주어집니다. 이유를 찾아 점수가 가장 높은 계획을 돌려줍니다.",
        "화요일에서 이어지는 것: neighbors는 BFS의 일부가 되고, route_energy는 plan_cost로, choose_route는 choose_targets로 이어집니다."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "공개 score 평가",
        "title": "공개 맵 7개: 기본 60 + 도전 40.",
        "text": "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다. B는 보물 없이 곧장 출구로 간 점수, T는 그 맵의 최고 점수입니다."
      }
    },
    {
      "number": "03",
      "week": "2주차",
      "day": "화요일",
      "title": "테스트 1 ★★★",
      "unlocked": false,
      "tagline": "처음 보는 규칙이 더해집니다. 규칙은 수업에서 공개합니다.",
      "focus": "새 규칙 · 비공개 맵 · 서술 문제",
      "repositoryUrl": null,
      "objectives": [
        "ZIP 안의 README부터 읽으세요. 새 규칙, 작성할 함수, 연습용 맵이 적혀 있습니다.",
        "연습 회차에서 배운 것을 새 규칙에 적용합니다. 연습 때보다 주어지는 코드가 적고, 설명과 예시 위주입니다.",
        "learning_checks.py는 파일에 적힌 예시만 확인합니다. 통과해도 정답이라는 뜻은 아닙니다.",
        "서술 문제(20점): student_policy.py의 ANSWERS에 한국어나 영어로 답을 씁니다."
      ],
      "deliverables": [
        "student_policy.py (코드와 ANSWERS)"
      ],
      "evaluation": {
        "label": "비공개 score 평가",
        "title": "비공개 맵 80점 + 서술 문제 20점.",
        "text": "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다. B는 가장 단순한 방법의 점수, T는 우리가 아는 최고 점수입니다. 비공개 맵 점수는 × 0.8로 반영합니다. 서술 문제 20점은 조교가 채점합니다. 공개 grade.py --practice는 성적과 무관한 연습입니다. 전체 성적의 10%입니다."
      }
    },
    {
      "number": "04",
      "week": "2주차",
      "day": "목요일",
      "title": "보물이 너무 많을 때 ★★★",
      "unlocked": false,
      "tagline": "진흙과 물, 그리고 보물 약 30개. 모든 계획을 비교할 수 없으니 되도록 좋은 계획을 찾습니다.",
      "focus": "Dijkstra · 10초 제한 · 공개 맵",
      "repositoryUrl": null,
      "objectives": [
        "dijkstra_distances: 힙과 반복문 틀이 주어지고, 이웃 칸 처리(TERRAIN_COST)를 직접 작성합니다.",
        "plan_cost: 1주차 목요일과 같은 틀입니다.",
        "choose_targets: 위의 두 함수를 끝내면 시작 코드(가장 가까운 보물부터)만으로 약 57점입니다. 아이디어를 하나 넣고, grade.py로 재고, 점수가 오르면 남기세요.",
        "이어지는 것: BFS의 틀(Dijkstra는 칸을 꺼내는 순서가 다름), 같은 plan_cost, 여러 계획을 점수로 비교하기."
      ],
      "deliverables": [
        "student_policy.py"
      ],
      "evaluation": {
        "label": "공개 score 평가",
        "title": "공개 맵 8개: 기본 60 + 도전 40.",
        "text": "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다. B는 시작 코드의 점수, T는 우리가 찾은 가장 높은 점수입니다."
      }
    },
    {
      "number": "05",
      "week": "3주차",
      "day": "화요일",
      "title": "테스트 2 ★★★★",
      "unlocked": false,
      "tagline": "처음 보는 규칙이 더해집니다. 규칙은 수업에서 공개합니다.",
      "focus": "새 규칙 · 비공개 맵 · 서술 문제",
      "repositoryUrl": null,
      "objectives": [
        "ZIP 안의 README부터 읽으세요. 새 규칙, 작성할 함수, 연습용 맵이 적혀 있습니다.",
        "연습 회차에서 배운 것을 새 규칙에 적용합니다. 연습 때보다 주어지는 코드가 적고, 설명과 예시 위주입니다.",
        "learning_checks.py는 파일에 적힌 예시만 확인합니다. 통과해도 정답이라는 뜻은 아닙니다.",
        "서술 문제(20점): student_policy.py의 ANSWERS에 한국어나 영어로 답을 씁니다."
      ],
      "deliverables": [
        "student_policy.py (코드와 ANSWERS)"
      ],
      "evaluation": {
        "label": "비공개 score 평가",
        "title": "비공개 맵 80점 + 서술 문제 20점.",
        "text": "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다. B는 가장 단순한 방법의 점수, T는 우리가 아는 최고 점수입니다. 비공개 맵 점수는 × 0.8로 반영합니다. 서술 문제 20점은 조교가 채점합니다. 공개 grade.py --practice는 성적과 무관한 연습입니다. 전체 성적의 10%이며 목요일 발표는 별도 5%입니다."
      }
    }
  ],
  "stageRules": [
    [
      "S에서 E까지 갈림길 없는 통로가 1~3개 있습니다. 통로 위의 보물은 지나가면서 저절로 줍습니다(하나에 에너지 1).",
      "걸을 칸을 전부 돌려줍니다: S부터 E까지 한 칸씩 이어진 목록.",
      "출구에 닿기 전에 에너지가 떨어지면 그 맵은 0점입니다.",
      "모든 맵에 같은 student_policy.py를 사용합니다. 맵 식별 하드코딩 금지.",
      "점수 확인은 grade.py. 비공개 맵 없음. 이 연습은 성적에 들어가지 않습니다.",
      "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다."
    ],
    [
      "bfs_distances의 이웃 처리(상하좌우, 벽, 맵 범위)를 작성하고 plan_cost를 작성합니다. 둘을 끝내면 주어진 시작 코드가 동작합니다.",
      "choose_targets: 시작 코드(가장 가까운 보물부터)가 왜 점수를 잃는지 --view로 찾고 더 나은 방법을 설계합니다. 가진 에너지보다 많이 드는 계획은 안 됩니다.",
      "모든 맵에 같은 student_policy.py를 사용합니다. 맵 식별 하드코딩 금지.",
      "점수 확인은 grade.py. 비공개 맵 없음. 이 연습은 성적에 들어가지 않습니다.",
      "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다."
    ],
    [
      "새 규칙은 ZIP 안의 README와 student_policy.py 맨 위에 있습니다.",
      "공개 맵은 연습용: grade.py --practice. 비공개 맵은 같은 규칙을 따르며 교수자가 채점합니다.",
      "서술 문제의 답을 ANSWERS에 씁니다(20점).",
      "모든 맵에 같은 student_policy.py를 사용합니다. 맵 식별 하드코딩 금지.",
      "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다."
    ],
    [
      "진흙은 4, 물은 7이 들어서 걸음 수가 가장 적은 길이 가장 싼 길은 아닙니다.",
      "도전 맵은 보물 29~31개: 어떻게 짜도 모든 계획을 볼 수 없습니다. 더 좋은 방법이 더 높은 점수를 받습니다.",
      "맵마다 10초이고 넘기면 0점입니다. time.perf_counter()로 시간을 재도 되며, 7~8초 안에 끝내세요.",
      "모든 맵에 같은 student_policy.py를 사용합니다. 맵 식별 하드코딩 금지.",
      "점수 확인은 grade.py. 비공개 맵 없음. 이 연습은 성적에 들어가지 않습니다.",
      "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다."
    ],
    [
      "새 규칙은 ZIP 안의 README와 student_policy.py 맨 위에 있습니다.",
      "공개 맵은 연습용: grade.py --practice. 비공개 맵은 같은 규칙을 따르며 교수자가 채점합니다.",
      "서술 문제의 답을 ANSWERS에 씁니다(20점).",
      "모든 맵에 같은 student_policy.py를 사용합니다. 맵 식별 하드코딩 금지.",
      "각 맵: 탈출 50% + B·T 개선 50%. 기본/도전 그룹 비중은 60/40입니다."
    ]
  ],
  "stageCommands": [
    "python grade.py",
    "python grade.py",
    "python grade.py --practice",
    "python grade.py",
    "python grade.py --practice"
  ],
  "batchCommands": {
    "powershell": "Get-ChildItem maps/*.json | ForEach-Object { python -m treasure_explorer --map $_.FullName --agent agent.py }",
    "bash": "for map in maps/*.json; do python -m treasure_explorer --map \"$map\" --agent agent.py; done",
    "tests": "python -m unittest discover -s tests -v"
  }
};

function applyReleaseSwitches() {
  const ids = ["week1_tuesday", "week1_thursday", "week2_tuesday", "week2_thursday", "week3_tuesday"];
  for (const content of [window.SITE_CONTENT, window.SITE_CONTENT_KO]) {
    content.stages.forEach((stage, i) => {
      stage.unlocked = window.RELEASES[ids[i]] === true;
      stage.repositoryUrl = stage.unlocked ? `dist/${ids[i]}.zip` : null;
    });
  }
}

applyReleaseSwitches();

