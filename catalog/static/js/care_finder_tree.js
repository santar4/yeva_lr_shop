/**
 * ДЕРЕВО РІШЕНЬ ДЛЯ СТОРІНКИ «ПІДБІР ДОГЛЯДУ» (4 КРОКИ)
 * Окремий файл даних: легко редагувати питання, варіанти та slug товарів.
 * Кожен фінальний вузол веде до 1–4 реальних slug із БД Django (фільтруються лише активні).
 */
window.CARE_FINDER_TREE = {
  supplementDisclaimer:
    'Продукція не є лікарським засобом. Матеріал має ознайомчий характер і не замінює консультацію лікаря. Перед споживанням дієтичних добавок або продуктів для корекції раціону обов’язково проконсультуйтеся з лікарем, зокрема у разі вагітності, годування грудьми, наявності хронічних захворювань, прийому лікарських засобів, схильності до алергії або індивідуальної чутливості, а також для осіб віком до 18 років. Повний склад та рекомендації щодо застосування зазначені на офіційній етикетці виробника.',

  step1: {
    question: 'Який напрям для вас зараз у пріоритеті?',
    options: [
      {
        id: 'skin',
        title: 'Догляд за шкірою (обличчя та тіло)',
        subtitle: 'Щоденний догляд під ваш тип шкіри та комфортні відчуття',
        next: {
          question: 'Яка у вас шкіра?',
          options: [
            {
              id: 'dry',
              title: 'Суха або зневоднена',
              subtitle: 'Часто відчувається нестача вологи та живлення',
              next: {
                question: 'Що турбує найбільше?',
                options: [
                  {
                    id: 'tightness',
                    title: 'Стягнутість після вмивання',
                    subtitle: 'Потреба у м’якому комфортному догляді',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'single',
                          title: 'Один базовий варіант',
                          subtitle: 'Мінімальна щоденна рутина',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для сухої шкіри зі стягнутістю та запитом на один базовий варіант підібрано набір лінійки LR Aloe Via для щоденного догляду.'
                          }
                        },
                        {
                          id: 'morning-evening',
                          title: 'Ранковий і вечірній догляд',
                          subtitle: 'Поєднання догляду за обличчям і базових засобів з алое',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для системного ранкового та вечірнього догляду сухої шкіри поєднано лінійку LR Zeitgard для обличчя та базовий набір LR Aloe Via.'
                          }
                        },
                        {
                          id: 'with-ration',
                          title: 'Догляд + доповнення раціону',
                          subtitle: 'Зовнішній догляд і питні ампули до раціону',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-aloe-via-special-care', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Комплексний підхід: щоденний догляд LR Zeitgard і LR Aloe Via доповнено форматом питних ампул LR Lifetakt 5in1 Beauty Elixir.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'flaking',
                    title: 'Лущення та сухі ділянки',
                    subtitle: 'Потреба у дбайливому живленні',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'aloe-base',
                          title: 'Базовий догляд з алое',
                          subtitle: 'Один універсальний набір',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для сухих ділянок і запиту на базовий формат підібрано набір LR Aloe Via.'
                          }
                        },
                        {
                          id: 'full-daily',
                          title: 'Комплексний щоденний догляд',
                          subtitle: 'Догляд за обличчям і базовий набір з алое',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання LR Aloe Via та засобів догляду за обличчям LR Zeitgard для регулярної рутини.'
                          }
                        },
                        {
                          id: 'with-omega',
                          title: 'Догляд + Омега-3 до раціону',
                          subtitle: 'Зовнішній догляд та капсули Омега-3',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face', 'lr-lifetakt-super-omega'],
                            requiresDisclaimer: true,
                            reason: 'Зовнішній догляд LR Aloe Via та LR Zeitgard доповнено комплексом Омега-3 LR Lifetakt Super Omega до щоденного раціону.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'wind-cold',
                    title: 'Дискомфорт після вітру чи холоду',
                    subtitle: 'Сезонна чутливість сухої шкіри',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'aloe-universal',
                          title: 'Універсальний догляд з алое',
                          subtitle: 'Один набір для щоденного комфорту',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для комфортного догляду за шкірою після вітру та холоду підібрано набір LR Aloe Via.'
                          }
                        },
                        {
                          id: 'face-and-body',
                          title: 'Догляд для обличчя та тіла',
                          subtitle: 'Поєднання двох лінійок для щоденної рутини',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання набору LR Aloe Via та догляду за обличчям LR Zeitgard для холодного сезону.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'sensitive',
              title: 'Чутлива',
              subtitle: 'Потребує максимально делікатного підходу',
              next: {
                question: 'Що турбує найбільше?',
                options: [
                  {
                    id: 'weather-reaction',
                    title: 'Реакція на зміну погоди',
                    subtitle: 'Потреба у м’якій щоденній рутині',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'delicate-base',
                          title: 'Делікатний базовий догляд',
                          subtitle: 'Один набір без зайвих кроків',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для чутливої шкіри та лаконічної рутини підібрано базовий набір LR Aloe Via.'
                          }
                        },
                        {
                          id: 'morning-evening',
                          title: 'Ранковий і вечірній догляд',
                          subtitle: 'Комплексний підхід для обличчя та шкіри',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання LR Aloe Via та підібраних під чутливу шкіру засобів LR Zeitgard.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'hands-body-dry',
                    title: 'Сухість на руках і тілі',
                    subtitle: 'Щоденний комфорт для відкритих ділянок шкіри',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'aloe-set',
                          title: 'Базовий набір з алое',
                          subtitle: 'Компактний набір для щоденного використання',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Для щоденного догляду за сухими ділянками рук і тіла підібрано набір LR Aloe Via.'
                          }
                        },
                        {
                          id: 'face-body',
                          title: 'Комплексний догляд обличчя + тіло',
                          subtitle: 'Окрема увага обличчю та тілу',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Комплект із LR Aloe Via та LR Zeitgard для цілісної щоденної рутини.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'combo-normal',
              title: 'Комбінована або нормальна',
              subtitle: 'Важливий збалансований щоденний догляд',
              next: {
                question: 'Яка головна ціль догляду зараз?',
                options: [
                  {
                    id: 'daily-comfort',
                    title: 'Щоденне зволоження та комфорт',
                    subtitle: 'Підтримка охайного та свіжого вигляду шкіри',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'face-base',
                          title: 'Базовий догляд',
                          subtitle: 'Лінійка догляду за обличчям',
                          result: {
                            slugs: ['lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Для комбінованої та нормальної шкіри підібрано базову категорію догляду за обличчям LR Zeitgard.'
                          }
                        },
                        {
                          id: 'face-plus-elixir',
                          title: 'Догляд + Еліксир 5в1',
                          subtitle: 'Зовнішній догляд і питний формат до раціону',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання догляду за обличчям LR Zeitgard та питних ампул LR Lifetakt 5in1 Beauty Elixir.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'age-care',
                    title: 'Догляд з урахуванням вікових змін',
                    subtitle: 'Регулярна рутина для обличчя',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'face-only',
                          title: 'Догляд за обличчям',
                          subtitle: 'Фокус на серіях Beauty Diamonds / Serox / Powerlift',
                          result: {
                            slugs: ['lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Для догляду з урахуванням вікових змін підібрано лінійку LR Zeitgard - Єва допоможе обрати конкретну серію.'
                          }
                        },
                        {
                          id: 'face-plus-ration',
                          title: 'Догляд + доповнення раціону',
                          subtitle: 'Зовнішній догляд та додаткові позиції LR Lifetakt',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-lifetakt-beauty-elixir', 'lr-lifetakt-super-omega'],
                            requiresDisclaimer: true,
                            reason: 'Догляд за обличчям LR Zeitgard доповнено позиціями LR Lifetakt 5in1 Beauty Elixir та Super Omega.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'oily',
              title: 'Жирна або схильна до блиску',
              subtitle: 'Потребує регулярного делікатного очищення й балансу',
              next: {
                question: 'Що турбує найбільше?',
                options: [
                  {
                    id: 't-zone-shine',
                    title: 'Блиск у Т-зоні',
                    subtitle: 'Потреба у збалансованому щоденному догляді',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'face-base',
                          title: 'Базовий догляд обличчя',
                          subtitle: 'Лаконічний щоденний догляд',
                          result: {
                            slugs: ['lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Для шкіри, схильної до блиску в Т-зоні, підібрано категорію LR Zeitgard з індивідуальним вибором текстури.'
                          }
                        },
                        {
                          id: 'face-and-aloe',
                          title: 'Щоденний догляд + алое',
                          subtitle: 'Очищення обличчя та легкий догляд з алое',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання догляду за обличчям LR Zeitgard і засобів LR Aloe Via для щоденного балансу.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'congestion',
                    title: 'Відчуття забрудненості',
                    subtitle: 'Потреба у ретельному очищенні без пересушування',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'face-care',
                          title: 'Догляд за обличчям',
                          subtitle: 'Фокус на очищенні та базовому догляді',
                          result: {
                            slugs: ['lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Для запиту на ретельне очищення обличчя підібрано напрям LR Zeitgard.'
                          }
                        },
                        {
                          id: 'cleanse-and-aloe',
                          title: 'Очищення + делікатний догляд з алое',
                          subtitle: 'Поєднання двох лінійок для комфорту після очищення',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання LR Zeitgard і набору LR Aloe Via для очищення та подальшого комфорту шкіри.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'uneven-texture',
                    title: 'Нерівна текстура шкіри',
                    subtitle: 'Запит на системну щоденну рутину',
                    next: {
                      question: 'Який формат догляду вам зручний?',
                      options: [
                        {
                          id: 'regular-face',
                          title: 'Регулярний догляд обличчя',
                          subtitle: 'Базова система догляду за обличчям',
                          result: {
                            slugs: ['lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Для регулярної роботи з доглядом за шкірою обличчя підібрано лінійку LR Zeitgard.'
                          }
                        },
                        {
                          id: 'face-plus-5in1',
                          title: 'Догляд + Еліксир 5в1',
                          subtitle: 'Зовнішній догляд та питні ампули',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання регулярного догляду LR Zeitgard та LR Lifetakt 5in1 Beauty Elixir.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      },
      {
        id: 'daily-ration',
        title: 'Доповнення щоденного раціону (LR Lifetakt)',
        subtitle: 'Питні гелі, мінерали, Омега-3 та функціональні напої',
        next: {
          question: 'Який формат продуктів вас цікавить найбільше?',
          options: [
            {
              id: 'drinks',
              title: 'Базові питні продукти',
              subtitle: 'Питні гелі Aloe Vera та функціональні напої',
              next: {
                question: 'Що саме шукаєте зараз?',
                options: [
                  {
                    id: 'aloe-gels',
                    title: 'Знайомство з питними гелями Aloe Vera',
                    subtitle: 'Серія LR Lifetakt у різних смакових варіантах',
                    next: {
                      question: 'Який формат замовлення зручніший?',
                      options: [
                        {
                          id: 'single-gel',
                          title: 'Один продукт',
                          subtitle: 'Почати з питного гелю Aloe Vera',
                          result: {
                            slugs: ['lr-lifetakt-aloe-drinking-gel'],
                            requiresDisclaimer: true,
                            reason: 'Для знайомства з питними гелями підібрано LR Lifetakt Aloe Vera Drinking Gel - Єва допоможе обрати смак за каталогом.'
                          }
                        },
                        {
                          id: 'gel-and-minerals',
                          title: 'Питний гель + мінерали',
                          subtitle: 'Популярне поєднання двох позицій LR Lifetakt',
                          result: {
                            slugs: ['lr-lifetakt-aloe-drinking-gel', 'lr-lifetakt-probalance'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання питного гелю Aloe Vera та мінерального комплексу LR Lifetakt ProBalance для щоденного раціону.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'active-rhythm',
                    title: 'Активний ритм дня',
                    subtitle: 'Продукти для насиченого графіка',
                    next: {
                      question: 'Який формат зручніший?',
                      options: [
                        {
                          id: 'mind-master-single',
                          title: 'Функціональний напій',
                          subtitle: 'Одна позиція у зручному питному форматі',
                          result: {
                            slugs: ['lr-lifetakt-mind-master'],
                            requiresDisclaimer: true,
                            reason: 'Для активного графіка підібрано напій LR Lifetakt Mind Master (Formula Green / Gold).'
                          }
                        },
                        {
                          id: 'drink-and-minerals',
                          title: 'Напій + мінеральний комплекс',
                          subtitle: 'Поєднання двох базових продуктів',
                          result: {
                            slugs: ['lr-lifetakt-mind-master', 'lr-lifetakt-probalance'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання LR Lifetakt Mind Master та мінерального комплексу ProBalance для доповнення раціону.'
                          }
                        },
                        {
                          id: 'extended-set',
                          title: 'Розширений набір раціону',
                          subtitle: 'Комплекс із трьох позицій LR Lifetakt',
                          result: {
                            slugs: ['lr-lifetakt-mind-master', 'lr-lifetakt-probalance', 'lr-lifetakt-super-omega'],
                            requiresDisclaimer: true,
                            reason: 'Розширена підбірка LR Lifetakt: Mind Master, ProBalance та Super Omega.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'minerals-omega',
              title: 'Мінерали та Омега-3',
              subtitle: 'Таблетовані та капсульні формати LR Lifetakt',
              next: {
                question: 'На чому хочете зробити акцент?',
                options: [
                  {
                    id: 'minerals',
                    title: 'Мінеральний комплекс у таблетках',
                    subtitle: 'Серія LR Lifetakt ProBalance',
                    next: {
                      question: 'Який формат зручніший?',
                      options: [
                        {
                          id: 'single-probalance',
                          title: 'Один продукт',
                          subtitle: 'Лише мінеральний комплекс',
                          result: {
                            slugs: ['lr-lifetakt-probalance'],
                            requiresDisclaimer: true,
                            reason: 'Підібрано LR Lifetakt ProBalance як базове доповнення раціону.'
                          }
                        },
                        {
                          id: 'probalance-and-gel',
                          title: 'У поєднанні з питним гелем',
                          subtitle: 'Таблетки ProBalance + питний гель Aloe Vera',
                          result: {
                            slugs: ['lr-lifetakt-probalance', 'lr-lifetakt-aloe-drinking-gel'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання LR Lifetakt ProBalance та питного гелю Aloe Vera.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'omega',
                    title: 'Комплекс Омега-3 у капсулах',
                    subtitle: 'Серія LR Lifetakt Super Omega',
                    next: {
                      question: 'Який формат зручніший?',
                      options: [
                        {
                          id: 'single-omega',
                          title: 'Один продукт',
                          subtitle: 'Лише капсули Super Omega',
                          result: {
                            slugs: ['lr-lifetakt-super-omega'],
                            requiresDisclaimer: true,
                            reason: 'Підібрано капсули LR Lifetakt Super Omega для доповнення щоденного раціону.'
                          }
                        },
                        {
                          id: 'omega-and-minerals',
                          title: 'Омега-3 + мінеральний комплекс',
                          subtitle: 'Комплект із двох базових позицій',
                          result: {
                            slugs: ['lr-lifetakt-super-omega', 'lr-lifetakt-probalance'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання LR Lifetakt Super Omega та ProBalance.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'beauty-ration',
              title: 'Б’юті-раціон',
              subtitle: 'Питні шоти 5в1 для щоденної б’юті-рутини',
              next: {
                question: 'Який формат розглядаєте?',
                options: [
                  {
                    id: 'shots-5in1',
                    title: 'Питні шоти 5в1',
                    subtitle: 'Зручні одноразові ампули LR Lifetakt',
                    next: {
                      question: 'Який формат зручніший?',
                      options: [
                        {
                          id: 'single-5in1',
                          title: 'Один продукт',
                          subtitle: 'Лише 5in1 Beauty Elixir',
                          result: {
                            slugs: ['lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Підібрано LR Lifetakt 5in1 Beauty Elixir у зручному форматі питних шотів.'
                          }
                        },
                        {
                          id: '5in1-and-omega',
                          title: 'Шоти 5в1 + Омега-3',
                          subtitle: 'Поєднання двох позицій LR Lifetakt',
                          result: {
                            slugs: ['lr-lifetakt-beauty-elixir', 'lr-lifetakt-super-omega'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання LR Lifetakt 5in1 Beauty Elixir та Super Omega.'
                          }
                        },
                        {
                          id: '5in1-and-face',
                          title: 'Комплекс раціону + догляд за обличчям',
                          subtitle: 'Поєднання продуктів раціону та зовнішнього догляду',
                          result: {
                            slugs: ['lr-lifetakt-beauty-elixir', 'lr-lifetakt-super-omega', 'lr-zeitgard-face'],
                            requiresDisclaimer: true,
                            reason: 'Комплексна підбірка: 5in1 Beauty Elixir, Super Omega та догляд за обличчям LR Zeitgard.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      },
      {
        id: 'smart-nutrition',
        title: 'Контроль раціону та зручні прийоми їжі (LR Figuactiv)',
        subtitle: 'Коктейлі, супи, пластівці та набори Body Mission',
        next: {
          question: 'Який формат харчування вам ближчий зараз?',
          options: [
            {
              id: 'replace-meal',
              title: 'Заміна окремого прийому їжі',
              subtitle: 'Коли потрібен швидкий і зручний прийом їжі',
              next: {
                question: 'Який прийом їжі найчастіше хочете спростити?',
                options: [
                  {
                    id: 'breakfast-lunch',
                    title: 'Швидкий сніданок або обід',
                    subtitle: 'Зручно взяти на роботу чи в дорогу',
                    next: {
                      question: 'Який формат підходить найкраще?',
                      options: [
                        {
                          id: 'figuactiv-only',
                          title: 'Коктейлі / супи Figuactiv',
                          subtitle: 'Один продукт із вибором улюбленого смаку',
                          result: {
                            slugs: ['lr-figuactiv-body-mission'],
                            requiresDisclaimer: true,
                            reason: 'Для швидкого сніданку або обіду підібрано лінійку LR Figuactiv (коктейлі, супи, пластівці).'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'light-dinner',
                    title: 'Легка вечеря',
                    subtitle: 'Комфортний вечірній прийом їжі',
                    next: {
                      question: 'Який формат підходить найкраще?',
                      options: [
                        {
                          id: 'figuactiv-probalance',
                          title: 'Figuactiv + мінеральний комплекс',
                          subtitle: 'Поєднання продукту харчування та ProBalance',
                          result: {
                            slugs: ['lr-figuactiv-body-mission', 'lr-lifetakt-probalance'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання LR Figuactiv для легкої вечері та мінерального комплексу LR Lifetakt ProBalance.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'system-plan',
              title: 'Системний план харчування',
              subtitle: 'Структурований підхід на 1–3 місяці',
              next: {
                question: 'Який рівень комплектації розглядаєте?',
                options: [
                  {
                    id: 'base-set',
                    title: 'Почати з базового набору',
                    subtitle: 'Зрозумілий старт без зайвих позицій',
                    next: {
                      question: 'Чи потрібне додаткове доповнення раціону?',
                      options: [
                        {
                          id: 'figuactiv-base',
                          title: 'Лише програма Figuactiv',
                          subtitle: 'Базовий набір Body Mission',
                          result: {
                            slugs: ['lr-figuactiv-body-mission'],
                            requiresDisclaimer: true,
                            reason: 'Для старту підібрано базову програму LR Figuactiv Body Mission.'
                          }
                        },
                        {
                          id: 'figuactiv-trio',
                          title: 'Figuactiv + ProBalance та Aloe Vera',
                          subtitle: 'Три позиції для комплексного плану',
                          result: {
                            slugs: ['lr-figuactiv-body-mission', 'lr-lifetakt-probalance', 'lr-lifetakt-aloe-drinking-gel'],
                            requiresDisclaimer: true,
                            reason: 'Комплекс із LR Figuactiv, ProBalance та питного гелю Aloe Vera для системного підходу до раціону.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'extended-plan',
                    title: 'Розширене доповнення раціону',
                    subtitle: 'Повна комбінація ключових лінійок',
                    next: {
                      question: 'Підтвердьте бажаний формат:',
                      options: [
                        {
                          id: 'full-4',
                          title: 'Повний набір (4 позиції)',
                          subtitle: 'Figuactiv + ProBalance + Aloe Vera + Super Omega',
                          result: {
                            slugs: [
                              'lr-figuactiv-body-mission',
                              'lr-lifetakt-probalance',
                              'lr-lifetakt-aloe-drinking-gel',
                              'lr-lifetakt-super-omega'
                            ],
                            requiresDisclaimer: true,
                            reason: 'Повна підбірка з 4 позицій (LR Figuactiv, ProBalance, питний гель Aloe Vera та Super Omega) - Єва допоможе адаптувати схему під ваш графік.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      },
      {
        id: 'gift-set',
        title: 'Готовий набір або подарунок',
        subtitle: 'Комплексні підбірки LR для себе, близьких або родини',
        next: {
          question: 'Для кого підбираєте набір?',
          options: [
            {
              id: 'for-self',
              title: 'Для себе',
              subtitle: 'Готове поєднання засобів без довгого пошуку',
              next: {
                question: 'Який напрям набору ближчий?',
                options: [
                  {
                    id: 'skin-set',
                    title: 'Догляд за шкірою',
                    subtitle: 'Серії LR Aloe Via та LR Zeitgard',
                    next: {
                      question: 'Який обсяг набору вам зручніший?',
                      options: [
                        {
                          id: 'compact',
                          title: 'Компактний набір',
                          subtitle: 'Базовий догляд з алое',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Компактний базовий набір LR Aloe Via для знайомства з доглядом LR.'
                          }
                        },
                        {
                          id: 'complete',
                          title: 'Розширений догляд',
                          subtitle: 'Догляд з алое + лінійка для обличчя LR Zeitgard',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Поєднання базового набору LR Aloe Via та засобів догляду за обличчям LR Zeitgard.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'care-and-ration',
                    title: 'Догляд + щоденний раціон',
                    subtitle: 'Поєднання косметики та позицій LR Lifetakt',
                    next: {
                      question: 'Який формат набору краще підходить?',
                      options: [
                        {
                          id: 'beauty-duo',
                          title: 'Обличчя + Еліксир 5в1',
                          subtitle: 'Дві популярні позиції для щоденної рутини',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Поєднання догляду за обличчям LR Zeitgard та питних ампул LR Lifetakt 5in1 Beauty Elixir.'
                          }
                        },
                        {
                          id: 'full-trio',
                          title: 'Комплекс із 3 позицій',
                          subtitle: 'Догляд з алое, обличчя та 5in1 Beauty Elixir',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Комплексна підбірка для щоденного догляду та доповнення б’юті-раціону.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              id: 'as-gift',
              title: 'На подарунок',
              subtitle: 'Універсальні набори, які легко подарувати',
              next: {
                question: 'Який характер подарунка шукаєте?',
                options: [
                  {
                    id: 'universal-care',
                    title: 'Універсальний догляд для кожного',
                    subtitle: 'Без прив’язки до складних індивідуальних нюансів',
                    next: {
                      question: 'Який масштаб подарунка плануєте?',
                      options: [
                        {
                          id: 'gift-base',
                          title: 'Один готовий набір',
                          subtitle: 'Набір LR Aloe Via у подарунковому форматі',
                          result: {
                            slugs: ['lr-aloe-via-special-care'],
                            requiresDisclaimer: false,
                            reason: 'Універсальний подарунковий варіант - базовий набір догляду LR Aloe Via.'
                          }
                        },
                        {
                          id: 'gift-extended',
                          title: 'Подарунковий комплект (2 позиції)',
                          subtitle: 'Набір LR Aloe Via + догляд для обличчя LR Zeitgard',
                          result: {
                            slugs: ['lr-aloe-via-special-care', 'lr-zeitgard-face'],
                            requiresDisclaimer: false,
                            reason: 'Розширений подарунковий комплект із засобів LR Aloe Via та LR Zeitgard.'
                          }
                        }
                      ]
                    }
                  },
                  {
                    id: 'beauty-gift',
                    title: 'Б’юті-подарунок',
                    subtitle: 'Догляд за обличчям та питні шоти 5в1',
                    next: {
                      question: 'Який склад подарунка обрати?',
                      options: [
                        {
                          id: 'gift-5in1',
                          title: 'Еліксир краси 5в1',
                          subtitle: 'Ефектний сучасний формат у питних ампулах',
                          result: {
                            slugs: ['lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'LR Lifetakt 5in1 Beauty Elixir - популярний формат подарунка з українського каталогу LR.'
                          }
                        },
                        {
                          id: 'gift-beauty-duo',
                          title: 'Догляд для обличчя + 5в1',
                          subtitle: 'Поєднання LR Zeitgard і 5in1 Beauty Elixir',
                          result: {
                            slugs: ['lr-zeitgard-face', 'lr-lifetakt-beauty-elixir'],
                            requiresDisclaimer: true,
                            reason: 'Б’юті-комплект із LR Zeitgard та LR Lifetakt 5in1 Beauty Elixir.'
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
};
