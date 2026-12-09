const lessons = [
  {
    "id": "one-man-audience",
    "level": "A1",
    "title": "An Audience of One",
    "description": "Нина собирается сыграть концерт, но в зале всего один зритель",
    "voice": "bf_emma",
    "speed": 0.71,
    "parts": [
      {
        "audio": "one-man-audience-1",
        "title": "The Empty Room",
        "transcript": "Nina has her first piano concert at six. She walks into the hall with her music book. Only one man is there, in a blue coat. He is sitting in the front row. Nina looks at the clock: it is five to six. Then she hears music through a door behind the piano.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What will Nina play?",
            "options": [
              "The guitar.",
              "The piano.",
              "The violin."
            ],
            "answer": 1,
            "evidence": [
              0
            ],
            "explanation": "У Нины первый концерт на пианино."
          },
          {
            "type": "Понимание",
            "text": "Where is the man sitting?",
            "options": [
              "In the front row.",
              "By the door.",
              "At the piano."
            ],
            "answer": 0,
            "evidence": [
              3
            ],
            "explanation": "Мужчина сидит в первом ряду."
          }
        ],
        "duration": 20
      },
      {
        "audio": "one-man-audience-2",
        "title": "Behind the Door",
        "transcript": "Nina opens the door and sees ten people with guitars. She sees a sign: Guitar Club, Room One. Her own concert is in Room Two, at the end of the hall. She runs there and opens the door. All the chairs are full. At the front, a woman is playing Nina's song.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Which room is Nina's concert in?",
            "options": [
              "Room One.",
              "Room Three.",
              "Room Two."
            ],
            "answer": 2,
            "evidence": [
              2
            ],
            "explanation": "Концерт Нины проходит во втором зале."
          },
          {
            "type": "Понимание",
            "text": "What does Nina hear in Room Two?",
            "options": [
              "People playing guitars.",
              "A woman playing her song.",
              "A man singing."
            ],
            "answer": 1,
            "evidence": [
              5
            ],
            "explanation": "Женщина у пианино играет ту же мелодию, которую готовила Нина."
          }
        ],
        "duration": 21
      },
      {
        "audio": "one-man-audience-3",
        "title": "The Second Bench",
        "transcript": "The woman stops and smiles at Nina. She is Nina's piano teacher. She says, I am playing the first part, and you are playing the second. There is a second seat by the piano. Nina opens her music book, but a page is missing. The man in the blue coat comes in with a piece of paper.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Who is playing the first part?",
            "options": [
              "Nina's teacher.",
              "The man in the blue coat.",
              "Nina."
            ],
            "answer": 0,
            "evidence": [
              1,
              2
            ],
            "explanation": "Первую партию играет преподавательница Нины."
          },
          {
            "type": "Понимание",
            "text": "What is missing from Nina's music book?",
            "options": [
              "The cover.",
              "A pencil.",
              "A page."
            ],
            "answer": 2,
            "evidence": [
              4
            ],
            "explanation": "В нотной тетради не хватает одной страницы."
          }
        ],
        "duration": 22
      },
      {
        "audio": "one-man-audience-4",
        "title": "The Front Row",
        "transcript": "The man gives Nina the page. He found it on the chair in Room One. Nina sits next to her teacher and they start again. The song sounds different with two people playing, and Nina likes it. After the concert, she sees the man at the door. She gives him a ticket for her next concert, in the front row.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where did the man find the page?",
            "options": [
              "Under the piano.",
              "On a chair in Room One.",
              "By the front door."
            ],
            "answer": 1,
            "evidence": [
              1
            ],
            "explanation": "Страница осталась на стуле в первом зале."
          },
          {
            "type": "Понимание",
            "text": "What does Nina give the man?",
            "options": [
              "A music book.",
              "A blue coat.",
              "A ticket."
            ],
            "answer": 2,
            "evidence": [
              5
            ],
            "explanation": "Нина дарит ему билет на следующий концерт."
          }
        ],
        "duration": 22
      }
    ],
    "cover": "piano-stage",
    "duration": 85
  },
  {
    "id": "garden-after-dark",
    "level": "A2",
    "title": "The Garden After Dark",
    "description": "Пропадающие растения и неожиданный ночной посетитель",
    "voice": "bf_alice",
    "speed": 0.79,
    "parts": [
      {
        "audio": "garden-after-dark-1",
        "title": "Six Empty Pots",
        "transcript": "Amir was looking after the little garden behind his building while his neighbour was away. On Monday morning, six pots were empty, although the plants had been there the night before. Nothing else was missing. He took a photo of the empty pots and went back upstairs. That evening he heard the garden gate open, but the light outside was broken.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What was missing on Monday?",
            "options": [
              "The garden gate.",
              "Six plants.",
              "His neighbour's keys."
            ],
            "answer": 1,
            "evidence": [
              1,
              2
            ],
            "explanation": "Шесть горшков опустели, а остальные вещи были на месте."
          },
          {
            "type": "Понимание",
            "text": "Why was it hard to see who opened the gate?",
            "options": [
              "It was raining heavily.",
              "The plants blocked the door.",
              "The outside light was broken."
            ],
            "answer": 2,
            "evidence": [
              4
            ],
            "explanation": "Уличный светильник не работал."
          }
        ],
        "duration": 24
      },
      {
        "audio": "garden-after-dark-2",
        "title": "A Trail of Soil",
        "transcript": "Amir took a torch and went downstairs. Nobody was outside, but he found a line of soil leading from the pots to the gate. On the pavement, the trail ended next to a folding shopping trolley. A label on the trolley said Flat Five. Amir knew Flat Five had been empty for weeks, so he was surprised when someone knocked on its door.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where did the trail of soil end?",
            "options": [
              "Next to a shopping trolley.",
              "On the stairs.",
              "Inside the garden shed."
            ],
            "answer": 0,
            "evidence": [
              2
            ],
            "explanation": "След оборвался рядом со складной тележкой."
          },
          {
            "type": "Понимание",
            "text": "Why did the label surprise Amir?",
            "options": [
              "It was written in his handwriting.",
              "Flat Five had been empty for weeks.",
              "The label had his name on it."
            ],
            "answer": 1,
            "evidence": [
              3,
              4
            ],
            "explanation": "В квартире номер пять уже несколько недель никто не жил."
          }
        ],
        "duration": 24
      },
      {
        "audio": "garden-after-dark-3",
        "title": "A Key for the Roof",
        "transcript": "The man at the door was waiting for his daughter, who was moving into Flat Five the next day. He said the trolley belonged to her, but he had only brought it downstairs that evening. Before he left, he gave Amir a small key that he had found beside the gate. The key had a red label: Roof. Amir remembered the wind warning from Sunday night and decided to go up.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why was the man waiting at Flat Five?",
            "options": [
              "He was meeting his daughter.",
              "He wanted to water the plants.",
              "He was fixing the light."
            ],
            "answer": 0,
            "evidence": [
              0
            ],
            "explanation": "Мужчина ждал дочь, которая собиралась въехать в квартиру."
          },
          {
            "type": "Понимание",
            "text": "What had the man found by the gate?",
            "options": [
              "A warning sign.",
              "A red pot.",
              "A key to the roof."
            ],
            "answer": 2,
            "evidence": [
              2,
              3
            ],
            "explanation": "На найденном ключе была красная бирка с надписью Roof."
          }
        ],
        "duration": 24
      },
      {
        "audio": "garden-after-dark-4",
        "title": "The Other Garden",
        "transcript": "On the roof, Amir found the six plants in a sheltered corner. The building caretaker had moved them out of the wind on Sunday night. He had left the empty pots downstairs because they were too heavy to carry. Amir realised the soil trail had probably come from his own shoes when he took the photo. He sent his neighbour a new picture, this time of six plants and a very good view.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did the caretaker move the plants?",
            "options": [
              "He wanted to sell them.",
              "He was making room for the trolley.",
              "He wanted to protect them from the wind."
            ],
            "answer": 2,
            "evidence": [
              1
            ],
            "explanation": "Смотритель перенёс растения туда, где их не повредит ветер."
          },
          {
            "type": "Понимание",
            "text": "What probably made the trail of soil?",
            "options": [
              "Amir's shoes.",
              "The shopping trolley.",
              "The wind."
            ],
            "answer": 0,
            "evidence": [
              3
            ],
            "explanation": "Амир понял, что, скорее всего, сам оставил след."
          }
        ],
        "duration": 26
      }
    ],
    "cover": "courtyard-night",
    "duration": 98
  },
  {
    "id": "the-missing-frame",
    "level": "B1",
    "title": "The Missing Frame",
    "description": "У Лины есть снимок для конкурса, но один кадр меняет его смысл",
    "voice": "af_sarah",
    "speed": 0.91,
    "parts": [
      {
        "audio": "the-missing-frame-1",
        "title": "The Perfect Shot",
        "transcript": "Lina had one evening left to enter a photography competition. Her best shot showed a cyclist stopping in the rain to return a wallet to a stranger. She had already written the caption when a message appeared under the preview she had shared with her class. It said, That isn't what happened. The account had no name, but it had sent her an image taken just seconds before hers.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What did Lina think her photo showed?",
            "options": [
              "A cyclist taking a wallet from a stranger.",
              "A stranger lending someone a bicycle.",
              "A cyclist returning a wallet."
            ],
            "answer": 2,
            "evidence": [
              1,
              2
            ],
            "explanation": "Лина считала, что велосипедист возвращает незнакомцу кошелёк."
          },
          {
            "type": "Понимание",
            "text": "What did the anonymous account send?",
            "options": [
              "A photo taken moments before Lina's.",
              "The rules of the competition.",
              "A different caption for the same photo."
            ],
            "answer": 0,
            "evidence": [
              4
            ],
            "explanation": "Аккаунт прислал фотографию, сделанную за несколько секунд до её кадра."
          }
        ],
        "duration": 22
      },
      {
        "audio": "the-missing-frame-2",
        "title": "The Cropped Corner",
        "transcript": "The new image showed the cyclist holding the wallet before he reached the stranger. Lina was ready to change her caption to say he had dropped it himself, until she noticed a second hand at the edge of the frame. The picture had been cropped. She asked for the original. The person replied that they would show it to her only if she met them at the bus shelter where both photos had been taken.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What stopped Lina from writing a new caption immediately?",
            "options": [
              "The competition website had closed.",
              "She noticed a second hand at the edge of the image.",
              "The cyclist asked her to remove the picture."
            ],
            "answer": 1,
            "evidence": [
              1
            ],
            "explanation": "В краю кадра Лина заметила ещё одну руку, которой не было в её версии событий."
          },
          {
            "type": "Понимание",
            "text": "What condition did the sender set?",
            "options": [
              "Lina had to come to the bus shelter.",
              "Lina had to pay for the original image.",
              "Lina had to publish both photos first."
            ],
            "answer": 0,
            "evidence": [
              4
            ],
            "explanation": "Отправитель согласился показать оригинал только при встрече на остановке."
          }
        ],
        "duration": 24
      },
      {
        "audio": "the-missing-frame-3",
        "title": "The Third Person",
        "transcript": "At the shelter, Lina met a student named Noor, who had taken the earlier photo. The uncropped version showed a child handing the wallet to the cyclist. The child had found it under the bench, and the cyclist knew who it belonged to. Noor had cropped the preview so the child's face would not be shared. Lina now had the full story, but the entry form allowed only one image and one photographer's name.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why had Noor cropped the image?",
            "options": [
              "To make the cyclist look guilty.",
              "To hide the location of the shelter.",
              "To avoid sharing the child's face."
            ],
            "answer": 2,
            "evidence": [
              3
            ],
            "explanation": "Нур не хотела, чтобы в общий доступ попало лицо ребёнка."
          },
          {
            "type": "Понимание",
            "text": "Who originally found the wallet?",
            "options": [
              "The child.",
              "The cyclist.",
              "The stranger."
            ],
            "answer": 0,
            "evidence": [
              1,
              2
            ],
            "explanation": "Кошелёк под скамейкой нашёл ребёнок и передал его велосипедисту."
          }
        ],
        "duration": 23
      },
      {
        "audio": "the-missing-frame-4",
        "title": "A Different Entry",
        "transcript": "Lina submitted her photo with a new caption that began, This is the second half of a story. She described the child's role without showing or naming them. Underneath, she credited Noor for the observation that had changed her account. Lina did not win the competition. A week later, the school asked whether the two of them would put together a small exhibition about what pictures leave out.",
        "questions": [
          {
            "type": "Деталь",
            "text": "How did Lina acknowledge Noor's contribution?",
            "options": [
              "She submitted Noor's photo under her own name.",
              "She gave Noor credit in the caption.",
              "She asked Noor to enter separately."
            ],
            "answer": 1,
            "evidence": [
              2
            ],
            "explanation": "Лина указала вклад Нур под своей фотографией."
          },
          {
            "type": "Понимание",
            "text": "What opportunity appeared after the competition?",
            "options": [
              "A second chance to win the same prize.",
              "A job writing captions for the judges.",
              "An invitation to create a joint exhibition."
            ],
            "answer": 2,
            "evidence": [
              4
            ],
            "explanation": "Школа предложила Лине и Нур сделать выставку вместе."
          }
        ],
        "duration": 23
      }
    ],
    "cover": "rain-camera",
    "duration": 92
  },
  {
    "id": "yellow-umbrella-story",
    "level": "A1",
    "title": "The Yellow Umbrella",
    "description": "Чужой зонт приводит Мию к неожиданному сюрпризу",
    "cover": "umbrella",
    "voice": "bf_emma",
    "speed": 0.72,
    "parts": [
      {
        "audio": "yellow-umbrella-story-1",
        "title": "The Wrong Umbrella",
        "transcript": "It is Friday, and Mia is in a café. It starts to rain. Mia takes a yellow umbrella by the door and runs to the bus stop. At the bus stop, she sees a small name on the umbrella: Ben. Her umbrella is yellow too, but this one is not hers. Then she finds a little note inside.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where does Mia take the umbrella?",
            "options": [
              "At the café.",
              "On the bus.",
              "At home."
            ],
            "answer": 0,
            "explanation": "Мия берёт зонт у двери кафе.",
            "evidence": [
              0,
              2
            ]
          },
          {
            "type": "Понимание",
            "text": "Whose name is on the umbrella?",
            "options": [
              "Mia.",
              "Ben.",
              "Anna."
            ],
            "answer": 1,
            "explanation": "На зонте написано имя Ben.",
            "evidence": [
              3
            ]
          }
        ],
        "duration": 22
      },
      {
        "audio": "yellow-umbrella-story-2",
        "title": "The Note",
        "transcript": "Mia opens the note. It says: Meet me by the park gate at five. There is a little picture of a star under the words. Mia knows a boy called Ben, but he is in another town today. She looks at her phone. It is ten to five, and the park is just across the street.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where is the meeting?",
            "options": [
              "Inside the café.",
              "At the bus stop.",
              "By the park gate."
            ],
            "answer": 2,
            "explanation": "В записке просят подойти к воротам парка.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Понимание",
            "text": "What is on the note?",
            "options": [
              "A star.",
              "A flower.",
              "A bus."
            ],
            "answer": 0,
            "explanation": "Под словами нарисована звезда.",
            "evidence": [
              2
            ]
          }
        ],
        "duration": 21
      },
      {
        "audio": "yellow-umbrella-story-3",
        "title": "Two Yellow Umbrellas",
        "transcript": "A girl is waiting by the park gate. She has a yellow umbrella too. Mia sees her own name on it. The girl laughs and gives it back. She says her name is Anna, and Ben is her brother. Then Anna points to a blue box next to the gate. She says the box is for Mia.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What does Anna give back to Mia?",
            "options": [
              "The note.",
              "Mia's umbrella.",
              "A blue box."
            ],
            "answer": 1,
            "explanation": "Анна возвращает Мие её зонт с её именем.",
            "evidence": [
              1,
              2,
              3
            ]
          },
          {
            "type": "Понимание",
            "text": "Who is Ben?",
            "options": [
              "Mia's brother.",
              "Anna's teacher.",
              "Anna's brother."
            ],
            "answer": 2,
            "explanation": "Анна говорит, что Бен — её брат.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 20
      },
      {
        "audio": "yellow-umbrella-story-4",
        "title": "Under the Lid",
        "transcript": "Mia opens the blue box. There are two cakes inside and a card from Ben. The card says: Happy birthday, Mia! Ben could not come, so he asked Anna to bring the cakes. Mia shows Anna the note with the star. Anna smiles: she wrote the note for Ben, not for Mia. The wrong umbrella brought Mia to her own birthday surprise.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why are there cakes in the box?",
            "options": [
              "It is Mia's birthday.",
              "Anna wants to sell them.",
              "Ben is hungry."
            ],
            "answer": 0,
            "explanation": "На открытке Бен поздравляет Мию с днём рождения.",
            "evidence": [
              1,
              2
            ]
          },
          {
            "type": "Понимание",
            "text": "Who wrote the note with the star?",
            "options": [
              "Mia.",
              "Anna.",
              "Ben."
            ],
            "answer": 1,
            "explanation": "Анна говорит, что сама написала записку.",
            "evidence": [
              4,
              5
            ]
          }
        ],
        "duration": 25
      }
    ],
    "duration": 88
  },
  {
    "id": "midnight-library-story",
    "level": "A2",
    "title": "The Library at Midnight",
    "description": "Запись с собственным именем ведёт Лену к старой тайне",
    "cover": "recorder",
    "voice": "bf_alice",
    "speed": 0.85,
    "parts": [
      {
        "audio": "midnight-library-story-1",
        "title": "The Recording",
        "transcript": "Lena was helping her aunt close the library when she found an old recorder in a returns box. She pressed play, expecting music. Instead, a girl said Lena's full name and told her to look behind the clock at midnight. The voice sounded strangely familiar, but the date on the recording was twenty years old. Lena had never heard the message before.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where did Lena find the recorder?",
            "options": [
              "Behind the clock.",
              "In a returns box.",
              "In her aunt's bag."
            ],
            "answer": 1,
            "explanation": "Диктофон лежал в ящике для возврата книг.",
            "evidence": [
              0
            ]
          },
          {
            "type": "Понимание",
            "text": "Why was the date strange?",
            "options": [
              "The message was recorded twenty years ago.",
              "The recorder showed tomorrow's date.",
              "Lena had recorded it that morning."
            ],
            "answer": 0,
            "explanation": "Запись сделана двадцать лет назад, хотя в ней звучит имя Лены.",
            "evidence": [
              2,
              3
            ]
          }
        ],
        "duration": 21
      },
      {
        "audio": "midnight-library-story-2",
        "title": "Behind the Clock",
        "transcript": "Lena did not want to wait until midnight. She went to the old clock and reached behind it, but found nothing. Then she noticed that the clock had stopped at twelve. She moved the hand away from twelve and back again. A small door opened, and a photo fell out. The girl in the photo looked just like Lena.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What made the little door open?",
            "options": [
              "Lena rang a bell.",
              "Lena turned the hand back to twelve.",
              "Lena waited until midnight."
            ],
            "answer": 1,
            "explanation": "Дверца открылась, когда Лена вернула стрелку на двенадцать.",
            "evidence": [
              2,
              3,
              4
            ]
          },
          {
            "type": "Понимание",
            "text": "What fell out?",
            "options": [
              "A photo.",
              "A key.",
              "A second recorder."
            ],
            "answer": 0,
            "explanation": "Из маленькой дверцы выпала фотография.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 18
      },
      {
        "audio": "midnight-library-story-3",
        "title": "A Shared Name",
        "transcript": "Lena showed the photo to her aunt. Her aunt explained that the girl was Lena's mother, who had used the same first and last name before she got married. As a teenager, she had made a treasure hunt for her friends. On the back of the photo was a line about a book that nobody could borrow. Lena's aunt immediately looked at the reading table.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did the voice say Lena's full name?",
            "options": [
              "Lena had recorded the message.",
              "Her mother used to have the same name.",
              "The girl on the tape was her aunt."
            ],
            "answer": 1,
            "explanation": "До замужества у мамы были те же имя и фамилия.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Понимание",
            "text": "What was written on the back of the photo?",
            "options": [
              "The date the library opened.",
              "A friend's address.",
              "A clue about a book nobody could borrow."
            ],
            "answer": 2,
            "explanation": "На обороте была подсказка о книге, которую нельзя взять домой.",
            "evidence": [
              3
            ]
          }
        ],
        "duration": 20
      },
      {
        "audio": "midnight-library-story-4",
        "title": "The Last Page",
        "transcript": "On the reading table was a large book that visitors could only use inside the library. Lena turned to the last page and found a note from her mother. It asked whoever found it to leave a question for the next reader. Below the note, Lena saw a question in her aunt's handwriting about where the sisters would be in twenty years. Lena wrote: Back here, looking for you.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why could nobody borrow the book?",
            "options": [
              "It was too old to read.",
              "It belonged to Lena.",
              "Visitors could only read it inside."
            ],
            "answer": 2,
            "explanation": "Книгой разрешалось пользоваться только в библиотеке.",
            "evidence": [
              0
            ]
          },
          {
            "type": "Понимание",
            "text": "What was the treasure hunt asking readers to do?",
            "options": [
              "Take the book home.",
              "Leave a question for someone else.",
              "Record a new cassette."
            ],
            "answer": 1,
            "explanation": "Мама просила каждого нашедшего оставить вопрос следующему читателю.",
            "evidence": [
              2
            ]
          }
        ],
        "duration": 21
      }
    ],
    "duration": 81
  },
  {
    "id": "last-light-ferry-story",
    "level": "B1",
    "title": "The Last Light on the Ferry",
    "description": "Один сигнал может спасти старый паром, но у улики есть изъян",
    "cover": "ferry",
    "voice": "af_sarah",
    "speed": 0.91,
    "parts": [
      {
        "audio": "last-light-ferry-story-1",
        "title": "The Photograph",
        "transcript": "June was recording a short documentary about a night ferry that the town planned to close. The timetable said the last crossing was at nine, but an unsigned photograph showed a lit ferry leaving at midnight. She found the same spot by the river and waited. At midnight a light flashed twice from the opposite bank, and an empty ferry pulled away. June lifted her recorder. Before she could speak, someone behind her said, Please don't put that online yet.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did June wait by the river?",
            "options": [
              "She wanted to test her recorder.",
              "A photograph hinted at a crossing after the scheduled last trip.",
              "She had missed the last scheduled ferry."
            ],
            "answer": 1,
            "explanation": "Фото показывало паром в полночь, хотя расписание заканчивалось в девять.",
            "evidence": [
              1,
              2
            ]
          },
          {
            "type": "Понимание",
            "text": "What happened just before the ferry moved?",
            "options": [
              "A light flashed twice.",
              "Someone rang a bell.",
              "The street lights went out."
            ],
            "answer": 0,
            "explanation": "Перед отправлением с другого берега дважды мигнул свет.",
            "evidence": [
              3
            ]
          }
        ],
        "duration": 26
      },
      {
        "audio": "last-light-ferry-story-2",
        "title": "The Name on the List",
        "transcript": "The voice belonged to Iris, a retired ferry worker. She said the crossing was a safety check: the crew took the boat out empty to test the lights and radio. The two flashes meant the far landing was clear. June was disappointed until Iris showed her an old passenger list tucked inside a notebook. Her father's name was on it. He had always told June he had travelled to work by train.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What did the flashes mean?",
            "options": [
              "The ferry was full.",
              "The crew needed assistance.",
              "The far landing was clear."
            ],
            "answer": 2,
            "explanation": "Так команда получала сигнал, что причал на другом берегу свободен.",
            "evidence": [
              2
            ]
          },
          {
            "type": "Понимание",
            "text": "Why did the list surprise June?",
            "options": [
              "Her father had said he went to work by train.",
              "She thought Iris could not read it.",
              "It only listed the names of ferry workers."
            ],
            "answer": 0,
            "explanation": "Имя отца оказалось в списке пассажиров, хотя он говорил, что ездил поездом.",
            "evidence": [
              4,
              5
            ]
          }
        ],
        "duration": 23
      },
      {
        "audio": "last-light-ferry-story-3",
        "title": "What the Numbers Missed",
        "transcript": "The next morning June played the recording for her father. He said he used to take the train in summer, but relied on the night ferry once the winter timetable changed. Dozens of other hospital staff did the same. The town's report counted only tickets sold at the pier and left out staff passes. June wanted to call the report a lie, but her father said they should first find out whether the missing journeys had been counted somewhere else.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why were some journeys missing from the report?",
            "options": [
              "The report left out journeys made with staff passes.",
              "The crew had lost the winter timetable.",
              "Hospital staff travelled without paying."
            ],
            "answer": 0,
            "explanation": "В отчёте учли проданные на причале билеты, а поездки по рабочим пропускам пропустили.",
            "evidence": [
              3
            ]
          },
          {
            "type": "Понимание",
            "text": "What did her father want June to do before making an accusation?",
            "options": [
              "Interview the crew on the ferry.",
              "Check whether the journeys were recorded somewhere else.",
              "Destroy the recording."
            ],
            "answer": 1,
            "explanation": "Отец предлагает сначала проверить, не учтены ли поездки в другом месте.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 25
      },
      {
        "audio": "last-light-ferry-story-4",
        "title": "One More Winter",
        "transcript": "June found the missing journeys in the hospital's transport records and asked the council to check them. At the meeting she played a few seconds of the ferry crossing, then let the night staff describe the journey in their own words. The council agreed to keep the service for one more winter and review how many people used it. Outside, Iris asked what June would call the documentary. June said, The Last Light. Then she smiled and crossed out the word last.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What did the council actually agree to?",
            "options": [
              "Keep the service permanently.",
              "Buy a new ferry.",
              "Keep it for another winter and review usage."
            ],
            "answer": 2,
            "explanation": "Совет продлил работу на одну зиму и согласился заново оценить спрос.",
            "evidence": [
              2
            ]
          },
          {
            "type": "Понимание",
            "text": "Why does June cross out the word last?",
            "options": [
              "The crossing will continue, at least for now.",
              "She has lost the original recording.",
              "Iris wants a shorter title."
            ],
            "answer": 0,
            "explanation": "Это уже не последняя переправа: паром продолжит ходить как минимум одну зиму.",
            "evidence": [
              2,
              4,
              5
            ]
          }
        ],
        "duration": 26
      }
    ],
    "duration": 101
  },
  {
    "id": "out-and-about",
    "level": "A1",
    "title": "On the Way",
    "description": "Поезд, остановка и планы в дороге",
    "cover": "train",
    "series": true,
    "duration": 72,
    "parts": [
      {
        "audio": "morning-train",
        "title": "The Morning Train",
        "voice": "bf_emma",
        "speed": 0.72,
        "duration": 21,
        "transcript": "Hi, I'm Sam. I take the train to work every morning. Today my usual train is late, so I'm waiting at the station. I'll get a cup of tea from the café. Then I'll call my manager and tell her I'll be ten minutes late. I can see the lights of the next train now.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "Why is Sam still at the station?",
            "options": [
              "His train is late.",
              "He is meeting a friend.",
              "He lost his ticket."
            ],
            "answer": 0,
            "explanation": "Поезд Сэма задерживается, поэтому он ждёт на станции.",
            "evidence": [
              2
            ]
          },
          {
            "type": "Деталь",
            "text": "What will Sam buy?",
            "options": [
              "A sandwich",
              "A cup of tea",
              "A cup of coffee"
            ],
            "answer": 1,
            "explanation": "Сэм говорит, что возьмёт чашку чая в кафе.",
            "evidence": [
              3
            ]
          },
          {
            "type": "Деталь",
            "text": "Who will Sam call?",
            "options": [
              "His brother",
              "The station manager",
              "His manager"
            ],
            "answer": 2,
            "explanation": "Сэм собирается позвонить своему руководителю.",
            "evidence": [
              4
            ]
          }
        ]
      },
      {
        "audio": "station-message",
        "title": "A Message from Work",
        "voice": "bf_emma",
        "speed": 0.72,
        "duration": 16,
        "transcript": "Hi, Sam. Thanks for your message. Your train is late, so we can start the meeting at ten instead of nine thirty. Please go to room two when you arrive. There is tea on the table. You don't need to buy another cup.",
        "questions": [
          {
            "type": "Деталь",
            "text": "When will the meeting start?",
            "options": [
              "At nine thirty.",
              "At eleven.",
              "At ten."
            ],
            "answer": 2,
            "evidence": [
              1
            ],
            "explanation": "В сообщении предлагают начать встречу в десять."
          },
          {
            "type": "Деталь",
            "text": "Which room should Sam go to?",
            "options": [
              "Room one.",
              "Room ten.",
              "Room two."
            ],
            "answer": 2,
            "evidence": [
              2
            ],
            "explanation": "В сообщении просят зайти во вторую комнату."
          }
        ]
      },
      {
        "audio": "blue-bag",
        "title": "The Blue Bag",
        "voice": "bf_emma",
        "speed": 0.68,
        "duration": 18,
        "transcript": "Hi, Mia. Are you still at the gym? I left my blue bag by the big window. My bus ticket is in the front pocket. Can you bring the bag to the bus stop? The next bus leaves at five. I'll wait next to the green sign.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What does the speaker need?",
            "options": [
              "A lift home",
              "Her blue bag",
              "A new ticket"
            ],
            "answer": 1,
            "explanation": "Она просит принести синюю сумку, в которой лежит билет.",
            "evidence": [
              2,
              4
            ]
          },
          {
            "type": "Деталь",
            "text": "Where will the speaker wait?",
            "options": [
              "By the big window",
              "At the gym door",
              "Next to the green sign"
            ],
            "answer": 2,
            "explanation": "Она будет ждать рядом с зелёной табличкой на остановке.",
            "evidence": [
              6
            ]
          }
        ]
      },
      {
        "audio": "bus-home",
        "title": "The Bus Home",
        "voice": "bf_emma",
        "speed": 0.72,
        "duration": 17,
        "transcript": "The bus is here now. Mia has my bag. I take my ticket from the front pocket and get on the bus. Mia walks home because she lives near the gym. I sit by the window. I'll send her a message when I get home.",
        "questions": [
          {
            "type": "Деталь",
            "text": "How does Mia go home?",
            "options": [
              "She takes the bus.",
              "She walks.",
              "She rides a bike."
            ],
            "answer": 1,
            "evidence": [
              3
            ],
            "explanation": "Мия идёт домой пешком."
          },
          {
            "type": "Деталь",
            "text": "Where does the speaker sit?",
            "options": [
              "By the door.",
              "By the window.",
              "Next to Mia."
            ],
            "answer": 1,
            "evidence": [
              4
            ],
            "explanation": "В автобусе говорящий садится у окна."
          }
        ]
      }
    ]
  },
  {
    "id": "around-town",
    "level": "A1",
    "title": "Around Town",
    "description": "Кафе, покупки и библиотека",
    "cover": "library",
    "series": true,
    "duration": 110,
    "parts": [
      {
        "audio": "cafe-order",
        "title": "At the Café",
        "voice": "am_adam",
        "speed": 0.68,
        "duration": 18,
        "transcript": "Good morning. I'd like a cheese sandwich and a small tea, please. Is that carrot cake? It looks good, but no cake for me today. I'll sit by the door because my friend will meet me here. Can I pay by card, please?",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What is the speaker doing?",
            "options": [
              "Ordering food and a drink",
              "Asking for directions",
              "Buying something for a party"
            ],
            "answer": 0,
            "explanation": "Посетитель заказывает еду и напиток в кафе.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Деталь",
            "text": "What kind of sandwich does he order?",
            "options": [
              "Chicken",
              "Cheese",
              "Tomato"
            ],
            "answer": 1,
            "explanation": "Он говорит «a cheese sandwich».",
            "evidence": [
              1
            ]
          }
        ]
      },
      {
        "audio": "cafe-friend",
        "title": "A Friend at the Café",
        "voice": "am_adam",
        "speed": 0.72,
        "duration": 17,
        "transcript": "My friend arrives at the café. She has a small bag with a gift for me. I open the bag. It's a yellow cup. I tell her that yellow is my favourite colour. She buys a coffee, and we talk about what to do on Saturday.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What is the gift?",
            "options": [
              "A bag of coffee.",
              "A yellow notebook.",
              "A yellow cup."
            ],
            "answer": 2,
            "evidence": [
              3
            ],
            "explanation": "В пакете жёлтая чашка."
          },
          {
            "type": "Деталь",
            "text": "What do they talk about?",
            "options": [
              "A yellow bag.",
              "Coffee prices.",
              "Saturday plans."
            ],
            "answer": 2,
            "evidence": [
              5
            ],
            "explanation": "Они обсуждают, чем заняться в субботу."
          }
        ]
      },
      {
        "audio": "music-class",
        "title": "After Music Class",
        "voice": "bf_alice",
        "speed": 0.68,
        "duration": 20,
        "transcript": "Hi, I'm Ella. My music class ends at four today. After class, I'll meet my brother outside the school. We're going to walk to the bookshop together. I want a notebook, and he wants a birthday card for our dad. Then we'll go home for dinner.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What is Ella talking about?",
            "options": [
              "A new music teacher",
              "Her plans after class",
              "Her dad's dinner"
            ],
            "answer": 1,
            "explanation": "Элла рассказывает, что будет делать после урока музыки.",
            "evidence": [
              1,
              2,
              3,
              4,
              5
            ]
          },
          {
            "type": "Деталь",
            "text": "What does Ella want to buy?",
            "options": [
              "A birthday card",
              "A book",
              "A notebook"
            ],
            "answer": 2,
            "explanation": "Ей нужен блокнот. Открытку хочет купить её брат.",
            "evidence": [
              4
            ]
          }
        ]
      },
      {
        "audio": "bookshop",
        "title": "In the Bookshop",
        "voice": "bf_alice",
        "speed": 0.72,
        "duration": 16,
        "transcript": "Ella and her brother are in the bookshop. Ella finds a red notebook, but she buys the blue one. Her brother chooses a card with a picture of a dog. They pay at the front of the shop and put their things in one bag.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What colour notebook does Ella buy?",
            "options": [
              "Blue.",
              "Red.",
              "Green."
            ],
            "answer": 0,
            "evidence": [
              1
            ],
            "explanation": "Элла находит красный блокнот, но покупает синий."
          },
          {
            "type": "Деталь",
            "text": "What is on the card?",
            "options": [
              "A dog.",
              "A cat.",
              "A bird."
            ],
            "answer": 0,
            "evidence": [
              2
            ],
            "explanation": "Брат выбирает открытку с собакой."
          }
        ]
      },
      {
        "audio": "library-card",
        "title": "A Library Card",
        "voice": "am_adam",
        "speed": 0.72,
        "duration": 22,
        "transcript": "Today I'm visiting the new library near my house. To get a card, I need to show my ID. The woman at the desk says I can take five books home. I choose just one today, a book about dogs. I need to bring it back in two weeks. I put the date in my phone so I remember.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "Where is the speaker?",
            "options": [
              "At a bookshop",
              "At school",
              "At a library"
            ],
            "answer": 2,
            "explanation": "Говорящий пришёл в новую библиотеку рядом с домом.",
            "evidence": [
              0
            ]
          },
          {
            "type": "Деталь",
            "text": "What does the speaker need to show?",
            "options": [
              "An ID",
              "A receipt",
              "A photo of a dog"
            ],
            "answer": 0,
            "explanation": "Для получения карточки нужно показать удостоверение личности.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Деталь",
            "text": "When is the book due back?",
            "options": [
              "In one week",
              "In two weeks",
              "In five days"
            ],
            "answer": 1,
            "explanation": "Книгу нужно вернуть через две недели.",
            "evidence": [
              4
            ]
          }
        ]
      },
      {
        "audio": "library-return",
        "title": "Back to the Library",
        "voice": "am_adam",
        "speed": 0.72,
        "duration": 17,
        "transcript": "It's Tuesday and my book is due today. The library closes at six, but I finish work at seven. There is a box for books outside the library. My friend can put the book in the box for me. I'll give it to her at lunch.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Where can his friend leave the book?",
            "options": [
              "At his office.",
              "In a box outside the library.",
              "At the library desk."
            ],
            "answer": 1,
            "evidence": [
              2,
              3
            ],
            "explanation": "У библиотеки есть ящик, куда можно положить книгу."
          },
          {
            "type": "Деталь",
            "text": "When does the library close?",
            "options": [
              "At seven.",
              "At six.",
              "At lunchtime."
            ],
            "answer": 1,
            "evidence": [
              1
            ],
            "explanation": "Библиотека закрывается в шесть, а работа заканчивается в семь."
          }
        ]
      }
    ]
  },
  {
    "id": "making-it-work",
    "level": "A2",
    "title": "Making It Work",
    "description": "Пирог, презентация и рабочая смена",
    "cover": "market",
    "series": true,
    "duration": 106,
    "parts": [
      {
        "audio": "market-list",
        "title": "A Saturday Market",
        "voice": "bf_alice",
        "speed": 0.74,
        "duration": 21,
        "transcript": "On Saturdays, I go to the market with my sister. This week she wants to make an apple cake, so we buy six apples and a bag of flour. We don't buy any eggs because we have some at home. Before we leave, we stop for hot chocolate. We sit down and drink it near the front door.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "Why do they buy apples?",
            "options": [
              "For a picnic",
              "To make a cake",
              "To bring to work"
            ],
            "answer": 1,
            "explanation": "Сестра хочет испечь яблочный пирог.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Деталь",
            "text": "How many apples do they buy?",
            "options": [
              "Four",
              "Eight",
              "Six"
            ],
            "answer": 2,
            "explanation": "Они покупают шесть яблок.",
            "evidence": [
              1
            ]
          },
          {
            "type": "Деталь",
            "text": "What do they already have at home?",
            "options": [
              "Eggs",
              "Flour",
              "Hot chocolate"
            ],
            "answer": 0,
            "explanation": "В записи говорится: we have some at home. Речь о яйцах.",
            "evidence": [
              2
            ]
          }
        ]
      },
      {
        "audio": "cake-plan",
        "title": "A Different Cake",
        "voice": "bf_alice",
        "speed": 0.83,
        "duration": 17,
        "transcript": "When we got home from the market, my sister noticed that there was no butter left. I offered to go back to the market, but she found a recipe that used oil instead. We tried it with the apples we had bought. The cake looked a little different, but everyone asked for a second piece.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did they use a different recipe?",
            "options": [
              "They had no butter.",
              "They had no apples.",
              "They wanted to make cookies."
            ],
            "answer": 0,
            "evidence": [
              0
            ],
            "explanation": "Масла не осталось, поэтому они взяли другой рецепт."
          },
          {
            "type": "Деталь",
            "text": "How did people react to the cake?",
            "options": [
              "They asked for more.",
              "They said it was too sweet.",
              "They did not try it."
            ],
            "answer": 0,
            "evidence": [
              3
            ],
            "explanation": "Все попросили ещё по кусочку."
          }
        ]
      },
      {
        "audio": "quiet-table",
        "title": "A Quieter Table",
        "voice": "bf_lily",
        "speed": 0.84,
        "duration": 18,
        "transcript": "Lena and I planned to work on our presentation at the café, but a group was playing live music there. We could barely hear each other. First, we bought two coffees to take away. Then we went to the library across the street and found a table upstairs. We finished the slides before the library closed.",
        "questions": [
          {
            "type": "Причина",
            "text": "Why did they leave the café?",
            "options": [
              "It was too loud to work.",
              "It had already closed.",
              "Their order took too long."
            ],
            "answer": 0,
            "explanation": "Из-за живой музыки им было трудно слышать друг друга.",
            "evidence": [
              0,
              1
            ]
          },
          {
            "type": "Последовательность",
            "text": "What did they do before going to the library?",
            "options": [
              "They finished their slides.",
              "They bought two coffees.",
              "They called a friend."
            ],
            "answer": 1,
            "explanation": "Сначала они взяли кофе с собой, затем перешли в библиотеку.",
            "evidence": [
              2
            ]
          }
        ]
      },
      {
        "audio": "slides-message",
        "title": "Before the Presentation",
        "voice": "bf_lily",
        "speed": 0.83,
        "duration": 17,
        "transcript": "Lena sent me the slides after dinner. I noticed that one photo was missing, so I asked her to send it again. She couldn't find the original on her phone. Luckily, I'd saved a copy on my laptop. I added it and sent the final version to both of us.",
        "questions": [
          {
            "type": "Деталь",
            "text": "How did the speaker get the missing photo?",
            "options": [
              "Lena took a new one.",
              "They used a saved copy.",
              "They looked it up online."
            ],
            "answer": 1,
            "evidence": [
              3
            ],
            "explanation": "Копия фотографии сохранилась на ноутбуке."
          },
          {
            "type": "Деталь",
            "text": "What did the speaker do last?",
            "options": [
              "Asked Lena for the photo.",
              "Sent the final slides.",
              "Saved the original photo."
            ],
            "answer": 1,
            "evidence": [
              4
            ],
            "explanation": "В конце говорящий отправляет готовую презентацию."
          }
        ]
      },
      {
        "audio": "swap-shift",
        "title": "The Early Shift",
        "voice": "bf_alice",
        "speed": 0.84,
        "duration": 17,
        "transcript": "Hey, Alex. Thanks for offering to swap shifts with me this Sunday. I spoke to our manager this morning and she said it was fine. You'll open the shop at nine, and I'll come in at one to close. Please take the spare key from the envelope at the desk on Saturday. The main key is with me.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What is the speaker confirming?",
            "options": [
              "A change in the shop's opening hours",
              "An appointment with the manager",
              "An exchange of work shifts"
            ],
            "answer": 2,
            "explanation": "Управляющая согласилась, что коллеги поменяются сменами.",
            "evidence": [
              1,
              2,
              3
            ]
          },
          {
            "type": "Деталь",
            "text": "Where can Alex find the spare key?",
            "options": [
              "In an envelope at the desk",
              "At the main entrance",
              "In the speaker's bag"
            ],
            "answer": 0,
            "explanation": "Запасной ключ лежит в конверте на стойке.",
            "evidence": [
              4
            ]
          }
        ]
      },
      {
        "audio": "shop-opening",
        "title": "Opening the Shop",
        "voice": "bf_alice",
        "speed": 0.83,
        "duration": 16,
        "transcript": "Alex got to the shop ten minutes early and found the spare key in the envelope. He couldn't turn it in the lock. A colleague told him to pull the door towards him first. That worked, and Alex had time to put the new signs in the window before the first customer arrived.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What helped Alex open the door?",
            "options": [
              "Turning a different key.",
              "Pulling it towards him first.",
              "Asking a customer to push it."
            ],
            "answer": 1,
            "evidence": [
              2
            ],
            "explanation": "Коллега подсказал сначала потянуть дверь на себя."
          },
          {
            "type": "Деталь",
            "text": "What did Alex do before the first customer arrived?",
            "options": [
              "He called the manager.",
              "He put up the new signs.",
              "He replaced the lock."
            ],
            "answer": 1,
            "evidence": [
              3
            ],
            "explanation": "Алекс успел поставить новые таблички в витрину."
          }
        ]
      }
    ]
  },
  {
    "id": "weekend-plans",
    "level": "A2",
    "title": "Change of Plans",
    "description": "Поход в кино и прогулка после дождя",
    "cover": "picnic",
    "series": true,
    "duration": 68,
    "parts": [
      {
        "audio": "film-change",
        "title": "A Change of Screen",
        "voice": "am_adam",
        "speed": 0.84,
        "duration": 18,
        "transcript": "Hello, everyone. If you have tickets for the six fifteen film, please go to screen three instead of screen one. The projector in screen one has stopped working. The film will now start at six thirty, so you have time to get a drink. You can use your original ticket at the new entrance.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What is the announcement mainly about?",
            "options": [
              "Buying cinema tickets online",
              "A new film coming next week",
              "A change to where and when a film starts"
            ],
            "answer": 2,
            "explanation": "Объявление меняет и зал, и время начала сеанса.",
            "evidence": [
              1,
              3
            ]
          },
          {
            "type": "Деталь",
            "text": "What should people do with their tickets?",
            "options": [
              "Use the same tickets at screen three.",
              "Get new tickets at the desk.",
              "Leave them at screen one."
            ],
            "answer": 0,
            "explanation": "Оригинальный билет действует у нового входа.",
            "evidence": [
              1,
              4
            ]
          }
        ]
      },
      {
        "audio": "film-after",
        "title": "After the Film",
        "voice": "am_adam",
        "speed": 0.83,
        "duration": 16,
        "transcript": "We went to the new screen and managed to find two seats at the back. The film started late, as they had announced, but it finished earlier than I expected. My friend wanted to catch the last bus, so we skipped our usual trip to the café and went straight to the bus stop.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did they skip the café?",
            "options": [
              "The café had closed.",
              "They wanted to watch another film.",
              "They wanted to catch the last bus."
            ],
            "answer": 2,
            "evidence": [
              2
            ],
            "explanation": "Друг хотел успеть на последний автобус."
          },
          {
            "type": "Деталь",
            "text": "Where did they sit?",
            "options": [
              "By the door.",
              "In the front row.",
              "At the back."
            ],
            "answer": 2,
            "evidence": [
              0
            ],
            "explanation": "Им удалось найти два места сзади."
          }
        ]
      },
      {
        "audio": "borrow-jacket",
        "title": "Could I Borrow It?",
        "voice": "bf_emma",
        "speed": 0.84,
        "duration": 18,
        "transcript": "Hi, Zoe. Could I borrow your waterproof jacket for the school walk on Friday? I was going to buy one, but the shop didn't have my size. I can pick it up after class on Thursday and bring it back on Saturday morning. If you need it yourself, just message me tonight and I'll ask Liv instead.",
        "questions": [
          {
            "type": "Причина",
            "text": "Why does the speaker want to borrow a jacket?",
            "options": [
              "She left hers on a bus.",
              "The shop did not have her size.",
              "She needs a different colour."
            ],
            "answer": 1,
            "explanation": "В магазине не было куртки её размера.",
            "evidence": [
              1,
              2
            ]
          },
          {
            "type": "Деталь",
            "text": "When does she plan to return the jacket?",
            "options": [
              "Thursday after class",
              "Friday evening",
              "Saturday morning"
            ],
            "answer": 2,
            "explanation": "Она обещает вернуть куртку в субботу утром.",
            "evidence": [
              3
            ]
          }
        ]
      },
      {
        "audio": "walk-weather",
        "title": "Friday's Walk",
        "voice": "bf_emma",
        "speed": 0.83,
        "duration": 16,
        "transcript": "Zoe lent me her jacket on Thursday. On Friday, the forecast said the rain would stop by lunchtime, so our teacher moved the walk to the afternoon. The rain did stop, but the path was still wet. We took the longer route because the short one was too slippery.",
        "questions": [
          {
            "type": "Деталь",
            "text": "Why did they take the longer route?",
            "options": [
              "The shorter path was slippery.",
              "The teacher forgot the map.",
              "It was still raining."
            ],
            "answer": 0,
            "evidence": [
              3
            ],
            "explanation": "Короткая тропа была слишком скользкой."
          },
          {
            "type": "Деталь",
            "text": "When did the teacher move the walk to?",
            "options": [
              "Friday afternoon.",
              "Thursday evening.",
              "Friday morning."
            ],
            "answer": 0,
            "evidence": [
              1
            ],
            "explanation": "Учитель перенёс прогулку на пятницу после обеда."
          }
        ]
      }
    ]
  },
  {
    "id": "rainy-picnic-story",
    "level": "B1",
    "title": "The Rainy Picnic",
    "description": "Как друзья спасли субботние планы",
    "voice": "bf_lily",
    "speed": 0.84,
    "parts": [
      {
        "audio": "rainy-picnic-story-1",
        "transcript": "On Saturday morning, Maya and her friends planned to meet in the park for a picnic. Maya had already made sandwiches, and Ben was bringing a blanket. The sky looked grey, but the weather app said the rain would arrive in the evening. Just before they left home, Ben called Maya. It was already raining in his part of town, and he had seen lightning. Maya asked everyone to wait for a message before setting off. She still wanted to see her friends, so she looked for another place they could meet.",
        "questions": [
          {
            "text": "Why did Ben call Maya?",
            "options": [
              "The sandwiches were missing.",
              "The storm had already started near him.",
              "The park was closed."
            ],
            "answer": 1,
            "explanation": "Бен позвонил, потому что у него уже шёл дождь и была видна молния.",
            "evidence": [
              4
            ]
          },
          {
            "text": "What did Maya ask the group to do?",
            "options": [
              "Wait for a message before leaving.",
              "Meet an hour earlier.",
              "Bring their own umbrellas."
            ],
            "answer": 0,
            "explanation": "Майя попросила дождаться сообщения, прежде чем выходить из дома.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "rainy-picnic-story-2",
        "transcript": "Maya suggested meeting at a café near the park. It had big tables and was only five minutes away from her flat. She called to ask if there was space. The owner said all the tables were booked because a school group was coming in for lunch. He offered a table after three, but two people in Maya's group had to leave by then. Maya looked around her living room. It was small, but if she moved the coffee table, there would be room for everyone to sit on the floor.",
        "questions": [
          {
            "text": "Why couldn't the group use the café at lunchtime?",
            "options": [
              "It had no food left.",
              "It was too far away.",
              "Its tables were already booked."
            ],
            "answer": 2,
            "explanation": "В кафе ожидали школьную группу, поэтому свободных столиков на обед не было.",
            "evidence": [
              3
            ]
          },
          {
            "text": "What did Maya decide to move?",
            "options": [
              "The sofa",
              "The coffee table",
              "The chairs from the kitchen"
            ],
            "answer": 1,
            "explanation": "Майя решила сдвинуть журнальный столик, чтобы освободить место на полу.",
            "evidence": [
              6
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "rainy-picnic-story-3",
        "transcript": "Maya invited everyone to her flat. Ben arrived first, with the blanket in a large bag. He had wrapped the blanket in a plastic bag, so it was still dry even though his jacket was wet. Nina arrived a few minutes later with a paper box of cakes. One corner of the box was wet, so she worried that the cakes were ruined. When Maya lifted the lid, they saw that only the box was wet. They put the cakes on a plate and spread the blanket in the middle of the room.",
        "questions": [
          {
            "text": "How had Ben kept the blanket dry?",
            "options": [
              "He wrapped it in plastic.",
              "He carried it under his jacket.",
              "He dried it in Maya’s kitchen."
            ],
            "answer": 0,
            "explanation": "Бен завернул плед в пластиковый пакет перед выходом.",
            "evidence": [
              2
            ]
          },
          {
            "text": "What did they discover about the cakes?",
            "options": [
              "Only the cakes on top were dry.",
              "They were dry inside the wet box.",
              "The cakes had fallen out on the way."
            ],
            "answer": 1,
            "explanation": "Промокла коробка, а сами пирожные остались сухими.",
            "evidence": [
              4,
              5
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "rainy-picnic-story-4",
        "transcript": "When everyone sat down to eat, Nina asked where Tom was. Nobody had heard from him since that morning. Maya checked her messages and found that she had sent the new address to an old group chat. Tom was no longer in that chat because he had changed his phone number. Ben called him. Tom had reached the park and was waiting under the roof at the entrance. Luckily, Maya's flat was just around the corner. Ben told him to stay there and went to meet him with a large umbrella.",
        "questions": [
          {
            "text": "Why hadn't Tom seen the new address?",
            "options": [
              "He had switched off his phone.",
              "Maya hadn't written the address.",
              "The message was in a chat he no longer used."
            ],
            "answer": 2,
            "explanation": "Майя написала в старый чат, из которого Том ушёл после смены номера.",
            "evidence": [
              2,
              3
            ]
          },
          {
            "text": "Where was Tom waiting?",
            "options": [
              "At the park entrance",
              "Outside the café",
              "At Maya’s front door"
            ],
            "answer": 0,
            "explanation": "Том ждал под крышей у входа в парк.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "rainy-picnic-story-5",
        "transcript": "By the time Ben and Tom got back, the rain was heavier. Tom put his umbrella by the door and handed Maya a small speaker. He had brought it for the picnic in the park. Nina asked everyone to choose one song, but their first choices were so different that they began laughing. Instead of playing the music all afternoon, they turned the choices into a game. Each person played the first few seconds of a song, and the others had to guess who had picked it. Even shy Tom wanted another turn.",
        "questions": [
          {
            "text": "What had Tom brought with him?",
            "options": [
              "A board game",
              "A small speaker",
              "An extra blanket"
            ],
            "answer": 1,
            "explanation": "Том принёс небольшую колонку, которую собирался использовать в парке.",
            "evidence": [
              1
            ]
          },
          {
            "text": "What did they have to guess in the game?",
            "options": [
              "Who had chosen the song",
              "How long the song was",
              "What year the song came out"
            ],
            "answer": 0,
            "explanation": "Они угадывали, кто из друзей выбрал песню.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "rainy-picnic-story-6",
        "transcript": "The rain finally stopped at four. Maya opened the window and asked whether anyone still wanted to go to the park. Nina looked at the wet grass outside and said she was happy where she was. The others agreed, so they made tea and finished the cakes. Before leaving, Ben suggested having another floor picnic next month, even if the weather was sunny. Maya liked the idea, but she had one condition. Next time, they would use a new group chat so everybody received the invitation. She opened her phone and created it that evening.",
        "questions": [
          {
            "text": "What did the group do after the rain stopped?",
            "options": [
              "They went to the park.",
              "They went to the café.",
              "They stayed inside and had tea."
            ],
            "answer": 2,
            "explanation": "Когда дождь закончился, друзья остались дома, сделали чай и доели пирожные.",
            "evidence": [
              2,
              3
            ]
          },
          {
            "text": "Why did Maya create a new group chat?",
            "options": [
              "To make sure everyone got the next invitation.",
              "To send the café a thank-you message.",
              "To share the weather forecast every week."
            ],
            "answer": 0,
            "explanation": "Майя создала чат, чтобы в следующий раз приглашение получили все.",
            "evidence": [
              6
            ]
          }
        ],
        "duration": 34
      }
    ],
    "duration": 189
  },
  {
    "id": "bike-commute-story",
    "level": "B1",
    "title": "A Different Route",
    "description": "Как найти удобную дорогу на работу",
    "voice": "am_adam",
    "speed": 0.93,
    "parts": [
      {
        "audio": "bike-commute-story-1",
        "transcript": "Leo used to catch the bus to work. One Monday he missed it and was about to order a taxi when he saw his bicycle in the hall. He had not ridden it for months, but the tyres were fine. He put his lunch in a backpack and set off along the bus route. At first he enjoyed being outside. Then he reached a busy bridge where cars passed very close to him. He arrived at work on time, but his hands were shaking when he took off his helmet.",
        "questions": [
          {
            "text": "Why did Leo cycle that morning?",
            "options": [
              "The bus stop had moved.",
              "He had missed his bus.",
              "He was training for a race."
            ],
            "answer": 1,
            "explanation": "Лео сел на велосипед после того, как пропустил автобус.",
            "evidence": [
              1
            ]
          },
          {
            "text": "Which part of the ride worried him?",
            "options": [
              "The busy bridge",
              "The road by his house",
              "The entrance to his office"
            ],
            "answer": 0,
            "explanation": "На загруженном мосту машины проезжали слишком близко.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 28
      },
      {
        "audio": "bike-commute-story-2",
        "transcript": "At lunch, Leo told his colleague Rachel about the ride. She also cycled to work and knew the area well. She drew another route on a piece of paper. It followed the river instead of going across the busy bridge. Rachel said he would need to walk his bike through a short tunnel because the path there was narrow. Leo looked at the map on his phone and saw that the new route was longer. He decided to leave home fifteen minutes earlier the following day and try it anyway.",
        "questions": [
          {
            "text": "How did Rachel suggest getting to work?",
            "options": [
              "Use the busy bridge before traffic starts.",
              "Cycle along a river path.",
              "Take the bicycle on the bus."
            ],
            "answer": 1,
            "explanation": "Рейчел предложила маршрут вдоль реки, чтобы объехать загруженный мост.",
            "evidence": [
              2,
              3
            ]
          },
          {
            "text": "Why would Leo need to walk through the tunnel?",
            "options": [
              "The tunnel was narrow.",
              "His front light didn't work.",
              "Bikes were too loud inside."
            ],
            "answer": 0,
            "explanation": "Дорожка в тоннеле была узкой, поэтому Рейчел посоветовала пройти пешком.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 28
      },
      {
        "audio": "bike-commute-story-3",
        "transcript": "On Tuesday, Leo reached the tunnel without seeing a single car. He got off his bike and walked through it. On the other side, however, the path divided into two. Rachel had said to follow the river, so he took the path closest to the water. Five minutes later it ended at a locked gate. Leo looked again at Rachel's drawing and saw a small arrow he had missed. It pointed to the path on the left. He went back to the fork. This time he passed a café Rachel had drawn on the map.",
        "questions": [
          {
            "text": "How did Leo know his first path was wrong?",
            "options": [
              "It took him back to the bridge.",
              "It ended at a locked gate.",
              "It became too crowded."
            ],
            "answer": 1,
            "explanation": "Дорожка у воды закончилась запертыми воротами.",
            "evidence": [
              4
            ]
          },
          {
            "text": "What helped confirm he was on the right path later?",
            "options": [
              "A bridge on Rachel’s map",
              "A sign with his street name",
              "A café Rachel had marked"
            ],
            "answer": 2,
            "explanation": "На нужной дорожке Лео увидел кафе, которое Рейчел отметила.",
            "evidence": [
              8
            ]
          }
        ],
        "duration": 30
      },
      {
        "audio": "bike-commute-story-4",
        "transcript": "Leo reached work a little before his usual starting time. The ride had taken longer than the one over the bridge, even without the wrong turn. Still, he felt much calmer. He planned to cycle again on Wednesday, then checked the forecast and saw a warning about heavy rain. He briefly thought about buying a waterproof jacket on the way home. Instead, he decided to take the bus in the morning. His goal was to find a journey he enjoyed. There was no reason to turn it into a rule for every day.",
        "questions": [
          {
            "text": "How did Leo feel when he arrived by the river route?",
            "options": [
              "Calmer",
              "Annoyed with Rachel",
              "Worried about being late"
            ],
            "answer": 0,
            "explanation": "Хотя дорога заняла больше времени, Лео чувствовал себя спокойнее.",
            "evidence": [
              2
            ]
          },
          {
            "text": "Why did Leo plan to take the bus on Wednesday?",
            "options": [
              "He wanted to save time on every journey.",
              "Heavy rain was expected.",
              "The river path was closed."
            ],
            "answer": 1,
            "explanation": "На среду обещали сильный дождь, поэтому Лео выбрал автобус.",
            "evidence": [
              3
            ]
          }
        ],
        "duration": 29
      },
      {
        "audio": "bike-commute-story-5",
        "transcript": "On Thursday the sky was clear, so Leo tried the river route again. Near the café, he noticed a cyclist trying to fix a loose bicycle chain. Leo stopped. He carried a small cloth but had no tools, so he offered to hold the bike steady while she worked. A few minutes later the chain was back in place. The cyclist thanked him and pointed out a gate beside the café. It led straight to the road by Leo's office. He had been going around the whole building without realising there was a shortcut.",
        "questions": [
          {
            "text": "How did Leo help the other cyclist?",
            "options": [
              "He lent her a tool kit.",
              "He offered her a spare chain.",
              "He held her bike steady."
            ],
            "answer": 2,
            "explanation": "У Лео не было инструментов, но он придержал велосипед, пока девушка чинила цепь.",
            "evidence": [
              3
            ]
          },
          {
            "text": "What did the cyclist show Leo?",
            "options": [
              "A place to buy tools",
              "A shortcut near the café",
              "A different route through the tunnel"
            ],
            "answer": 1,
            "explanation": "Девушка показала калитку у кафе, через которую можно срезать путь.",
            "evidence": [
              5,
              6
            ]
          }
        ],
        "duration": 30
      },
      {
        "audio": "bike-commute-story-6",
        "transcript": "By the end of the month, Leo had settled into a routine. He usually cycled on dry days and took the bus when it rained. The river route was still slightly slower than the busy bridge, even with the shortcut. He preferred it because he could enjoy the ride without watching for cars all the time. One Friday Rachel asked whether he ever went over the bridge now. Leo laughed and said he only crossed it on the bus. Then he gave her an updated map so she could try the shortcut too.",
        "questions": [
          {
            "text": "Why did Leo keep using the river route?",
            "options": [
              "He felt more relaxed away from the traffic.",
              "It was always the fastest way.",
              "He wanted to avoid taking the bus entirely."
            ],
            "answer": 0,
            "explanation": "Вдали от машин поездка была спокойнее и приятнее.",
            "evidence": [
              2,
              3
            ]
          },
          {
            "text": "What did Leo give Rachel?",
            "options": [
              "A bus ticket",
              "A new bicycle light",
              "An updated map"
            ],
            "answer": 2,
            "explanation": "Лео отдал Рейчел обновлённую карту с коротким проходом.",
            "evidence": [
              6
            ]
          }
        ],
        "duration": 29
      }
    ],
    "duration": 175,
    "audioVersion": 2
  },
  {
    "id": "community-garden-story",
    "level": "B1",
    "title": "The Empty Lot",
    "description": "Как соседи устроили общий сад",
    "voice": "af_sarah",
    "speed": 0.84,
    "parts": [
      {
        "audio": "community-garden-story-1",
        "transcript": "At the end of Elena's street there was an empty lot. People used to leave old boxes and broken chairs there. One spring, a few neighbours got permission to turn the space into a garden. Elena heard about the plan when she saw a notice on her way to work. She was interested, but she usually spent Sundays doing jobs around her own home. That weekend, she needed a spade to move a plant in her back yard. She knew the group had borrowed some tools, so she went over to ask for one.",
        "questions": [
          {
            "text": "What had people left in the empty lot before?",
            "options": [
              "Old boxes and broken chairs",
              "Bikes and gardening tools",
              "Bags of vegetables"
            ],
            "answer": 0,
            "explanation": "Раньше на пустыре оставляли старые коробки и сломанные стулья.",
            "evidence": [
              1
            ]
          },
          {
            "text": "Why did Elena first visit the garden?",
            "options": [
              "To plant tomatoes.",
              "To borrow a spade.",
              "To draw a plan for the site."
            ],
            "answer": 1,
            "explanation": "Елене нужна была лопата для растения у себя во дворе.",
            "evidence": [
              5,
              6
            ]
          }
        ],
        "duration": 31
      },
      {
        "audio": "community-garden-story-2",
        "transcript": "At the lot, a neighbour called Luis showed Elena where the tools were. As she was leaving, he asked if she could help make a mark where their first vegetable bed would go. Elena said she only had ten minutes. She held one end of some string while Luis fixed the other end to a piece of wood. Then another neighbour brought tea and asked them to sit down for a moment. Elena ended up staying for nearly an hour. She still got her own plant moved that afternoon, so she decided to return the following Sunday.",
        "questions": [
          {
            "text": "What did Elena help Luis with?",
            "options": [
              "Carrying water",
              "Building a shed",
              "Marking a vegetable bed"
            ],
            "answer": 2,
            "explanation": "Елена придержала верёвку, которой Луис размечал первую грядку.",
            "evidence": [
              1,
              3
            ]
          },
          {
            "text": "How long did Elena stay?",
            "options": [
              "Almost an hour",
              "Ten minutes",
              "Until the evening"
            ],
            "answer": 0,
            "explanation": "Она собиралась уйти через десять минут, но осталась почти на час.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 32
      },
      {
        "audio": "community-garden-story-3",
        "transcript": "The next Sunday, several people brought young tomato plants to share. Elena offered to water them during the week because she walked past on her way home. By Wednesday, she had a problem. The water container at the lot was empty and the nearest tap was inside a locked building. She asked her neighbour Sam for help. Sam filled two large bottles in his kitchen and carried them over. They watered the plants together. Then they wrote their names on a piece of paper so the group knew who had looked after the beds that day.",
        "questions": [
          {
            "text": "Why couldn't Elena water the plants as planned?",
            "options": [
              "The plants had been moved.",
              "The water container was empty.",
              "She had lost the key to the garden."
            ],
            "answer": 1,
            "explanation": "В ёмкости не осталось воды, а ближайший кран был в закрытом здании.",
            "evidence": [
              3
            ]
          },
          {
            "text": "What did Sam bring?",
            "options": [
              "Two bottles of water",
              "A bucket of soil",
              "A key to the building"
            ],
            "answer": 0,
            "explanation": "Сэм наполнил две большие бутылки дома и принёс их в сад.",
            "evidence": [
              5
            ]
          }
        ],
        "duration": 33
      },
      {
        "audio": "community-garden-story-4",
        "transcript": "Over the next few weeks, the group made a watering schedule. There was still one problem. Some of the tomato plants were growing well, but others stayed small even though they received the same amount of water. Elena noticed that the weaker plants were beside a tall wall. A neighbour who had grown tomatoes before said they probably needed more sunlight. The group moved two containers away from the wall as an experiment and left one where it was. A week later, the plants they had moved were looking noticeably healthier.",
        "questions": [
          {
            "text": "Where were the weaker plants growing?",
            "options": [
              "Next to the main path",
              "In Sam’s back yard",
              "Beside a tall wall"
            ],
            "answer": 2,
            "explanation": "Слабые растения стояли у высокой стены.",
            "evidence": [
              3
            ]
          },
          {
            "text": "What did the group try first?",
            "options": [
              "Watering all the plants twice a day.",
              "Moving two containers into more sunlight.",
              "Buying different kinds of tomato plants."
            ],
            "answer": 1,
            "explanation": "Они переставили две ёмкости подальше от стены, чтобы растения получали больше света.",
            "evidence": [
              4,
              5
            ]
          }
        ],
        "duration": 33
      },
      {
        "audio": "community-garden-story-5",
        "transcript": "In late summer, Elena expected to pick enough tomatoes for everyone on the street. When she saw the first basket, she laughed. There were only nine ripe tomatoes, and twelve people had helped in the garden that month. Luis suggested taking them to the afternoon meeting and cutting them up so everyone could try a piece. Nina brought fresh bread, and Sam found a little salt in his kitchen. The tomatoes disappeared in minutes. Nobody minded the small harvest. In fact, two neighbours stayed behind for another hour, talking about what they might plant next year.",
        "questions": [
          {
            "text": "Why did Luis suggest cutting up the tomatoes?",
            "options": [
              "There were fewer tomatoes than people.",
              "The tomatoes were too hard to eat.",
              "He wanted to save some for next year."
            ],
            "answer": 0,
            "explanation": "Помидоров было девять, а участников двенадцать. Нарезанные помидоры могли попробовать все.",
            "evidence": [
              2
            ]
          },
          {
            "text": "What did two neighbours talk about after the meeting?",
            "options": [
              "Who would take the basket home",
              "How to sell tomatoes next summer",
              "What they might plant next year"
            ],
            "answer": 2,
            "explanation": "Они остались обсудить, что посадить в следующем году.",
            "evidence": [
              7
            ]
          }
        ],
        "duration": 37
      },
      {
        "audio": "community-garden-story-6",
        "transcript": "In September, the group discussed whether the garden should continue. Elena said the first season had taught her something unexpected. She had met people who had lived on the same street for years without ever talking to her. The group decided to keep meeting on Sunday mornings, even during months when there was little to plant. Elena offered to make tea for the first meeting. When she got home, she looked at the spade she had finally bought for herself. She was glad she hadn't owned it that first Sunday, because borrowing one had been a very good reason to visit.",
        "questions": [
          {
            "text": "What did Elena value most about the garden?",
            "options": [
              "Having a reason to get to know her neighbours.",
              "Getting enough vegetables to stop shopping.",
              "Learning to work alone outdoors."
            ],
            "answer": 0,
            "explanation": "Для Елены важнее всего оказалось знакомство и общение с соседями.",
            "evidence": [
              2,
              6
            ]
          },
          {
            "text": "What did the group decide to do in quieter months?",
            "options": [
              "Meet once a month instead.",
              "Keep meeting on Sunday mornings.",
              "Close the garden completely."
            ],
            "answer": 1,
            "explanation": "Группа решила продолжать воскресные встречи даже в месяцы, когда мало работы с растениями.",
            "evidence": [
              3
            ]
          }
        ],
        "duration": 35
      }
    ],
    "duration": 200
  },
  {
    "id": "repair-cafe-visit",
    "level": "B1",
    "title": "A Visit to the Repair Café",
    "description": "Как починка лампы превратилась в совместное дело",
    "voice": "bf_lily",
    "speed": 0.93,
    "parts": [
      {
        "audio": "repair-cafe-visit-1",
        "transcript": "Nora and her friend Imani signed up for a repair café at their local library. People could bring broken things and learn how to fix them with volunteers. Nora brought a lamp that had belonged to her grandmother. It hadn't worked for months. She had almost thrown it away twice, but she liked the warm light it used to give. Imani had no object to repair. She came because she wanted to learn.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "Why does Nora bring the lamp?",
            "options": [
              "She wants to sell it at the library.",
              "She wants to make it work again.",
              "She wants to give it to Imani."
            ],
            "answer": 1,
            "explanation": "Нора приносит неработающую лампу, которую хочет починить.",
            "evidence": [
              1,
              2,
              3
            ]
          },
          {
            "type": "Деталь",
            "text": "Why does Imani come along?",
            "options": [
              "She wants to learn about repair.",
              "She has a broken lamp too.",
              "She works at the library."
            ],
            "answer": 0,
            "explanation": "У Имани нет сломанной вещи, но ей хочется научиться ремонтировать.",
            "evidence": [
              5,
              6
            ]
          }
        ],
        "duration": 23
      },
      {
        "audio": "repair-cafe-visit-2",
        "transcript": "When they arrived, the main room was full. A volunteer named Jo explained that each visitor could spend twenty minutes at a table. Nora expected someone to take the lamp away and return it fixed. Instead, Jo asked her to sit down and describe what had happened. Nora remembered that the lamp sometimes turned on if she moved the cable. Jo wrote that down before asking what Nora had already tried.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What did Nora expect the volunteer to do?",
            "options": [
              "Lend her a new lamp",
              "Teach a group class first",
              "Take the lamp away and fix it"
            ],
            "answer": 2,
            "explanation": "Нора ожидала, что лампу заберут и вернут уже починенной.",
            "evidence": [
              2
            ]
          },
          {
            "type": "Деталь",
            "text": "What clue did Nora give Jo?",
            "options": [
              "Moving the cable sometimes helped.",
              "The lamp made a loud noise.",
              "The light had always been too bright."
            ],
            "answer": 0,
            "explanation": "Иногда лампа загоралась, если пошевелить провод.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 22
      },
      {
        "audio": "repair-cafe-visit-3",
        "transcript": "Jo checked the lamp while Nora and Imani watched. She found that a small part near the plug was worn out. The café had a box of spare parts, but it didn't contain the right one. There was a hardware shop a few streets away. Nora offered to go immediately. Jo suggested checking the shop's stock first. Imani called from her phone and found out it had just one part left.",
        "questions": [
          {
            "type": "Причина",
            "text": "Why couldn't they finish the repair yet?",
            "options": [
              "The room was about to close.",
              "The right spare part was missing.",
              "Nora had lost the lamp's plug."
            ],
            "answer": 1,
            "explanation": "В коробке не оказалось подходящей запчасти.",
            "evidence": [
              1,
              2
            ]
          },
          {
            "type": "Последовательность",
            "text": "What did Imani do before they went to the shop?",
            "options": [
              "She asked the shop if it had the part.",
              "She checked another lamp.",
              "She booked another repair session."
            ],
            "answer": 0,
            "explanation": "Имани позвонила в магазин, чтобы узнать, есть ли нужная деталь.",
            "evidence": [
              5,
              6
            ]
          }
        ],
        "duration": 22
      },
      {
        "audio": "repair-cafe-visit-4",
        "transcript": "Imani asked the shop to put the part aside until four. It was already half past three. Nora looked outside and saw that it had started to rain heavily. An older visitor named Dan overheard them. He was about to collect his bike from the shop next door and offered to pick up the part on his way. Nora gave him the money and stayed with Jo while Imani found them some seats.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What did Imani ask the shop to do?",
            "options": [
              "Stay open after four",
              "Reserve the part until four",
              "Send the part to the library"
            ],
            "answer": 1,
            "explanation": "Она попросила отложить деталь до четырёх часов.",
            "evidence": [
              0
            ]
          },
          {
            "type": "Причина",
            "text": "Why was Dan going in the same direction?",
            "options": [
              "He was going home from work.",
              "He wanted to buy a lamp.",
              "He needed to collect his bike nearby."
            ],
            "answer": 2,
            "explanation": "Его велосипед находился в соседнем магазине.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 23
      },
      {
        "audio": "repair-cafe-visit-5",
        "transcript": "Dan came back just before four with the part in a paper bag. Jo finished the repair and asked Nora to test the lamp. The warm light filled the corner of the table. Nora was pleased, but she was also surprised that the most helpful thing she had done was to describe what she had noticed. Imani, meanwhile, had helped another visitor find instructions for a broken radio on the library computer.",
        "questions": [
          {
            "type": "Деталь",
            "text": "What surprised Nora about her own contribution?",
            "options": [
              "Describing the problem had been useful.",
              "She could finish the repair alone.",
              "She had remembered the price of the lamp."
            ],
            "answer": 0,
            "explanation": "Нора удивилась, что её наблюдения помогли найти причину.",
            "evidence": [
              3
            ]
          },
          {
            "type": "Деталь",
            "text": "How did Imani help another visitor?",
            "options": [
              "She lent them a radio.",
              "She found instructions on a computer.",
              "She took their radio to the shop."
            ],
            "answer": 1,
            "explanation": "Имани нашла инструкции на библиотечном компьютере.",
            "evidence": [
              4
            ]
          }
        ],
        "duration": 23
      },
      {
        "audio": "repair-cafe-visit-6",
        "transcript": "On the way out, Nora saw a notice asking for volunteers for the following month. She couldn't repair lamps herself, but the café also needed people to welcome visitors and write down what they brought in. She put her name down for that job. Imani signed up too, to help people look for instructions. Nora went home with a working lamp and a new idea of what helping at a repair café could mean.",
        "questions": [
          {
            "type": "Главная мысль",
            "text": "What does Nora understand by the end?",
            "options": [
              "People should replace old lamps.",
              "The library needs to buy more tools.",
              "There are useful jobs even for people who can't repair things."
            ],
            "answer": 2,
            "explanation": "Нора видит, что помогать можно и без навыка ремонта.",
            "evidence": [
              1,
              3,
              4
            ]
          },
          {
            "type": "Деталь",
            "text": "Which role does Nora volunteer for?",
            "options": [
              "Welcoming visitors and noting what they bring",
              "Teaching people to fix lamps",
              "Buying spare parts for the café"
            ],
            "answer": 0,
            "explanation": "Она записывается встречать посетителей и отмечать, что они принесли.",
            "evidence": [
              1,
              2
            ]
          }
        ],
        "duration": 23
      }
    ],
    "cover": "library",
    "format": "story",
    "duration": 137,
    "audioVersion": 2
  }
];
