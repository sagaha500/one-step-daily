/* ==========================================================
       1. DATA STRUCTURES & CONFIG
       ========================================================== */
    const STORAGE_KEY = 'hangolum_records_v1';
    const DIARIES_KEY = 'hangolum_diaries_v1';
    const IDB_NAME = 'HangolumDB';
    const IDB_STORE = 'photos';

    let idb = null;

    // 4 Social Practice Scenarios with Rich Branching & Helpful Tips
    const SCENARIOS = {
      cafe: {
        id: 'cafe',
        title: '카페에서 음료 주문하기',
        role: '바리스타',
        svgId: 'svg-cafe',
        startStep: {
          speakerLine: '어서오세요! 오늘 하루 잘 보내고 계신가요? 주문 도와드릴까요?',
          coachingTip: null,
          options: [
            {
              text: '“아이스 라테 한 잔 주세요.”',
              nextKey: 'cafe_latte',
              tip: '음료와 수량을 함께 말하면 주문 내용을 한 번에 전달할 수 있어요.'
            },
            {
              text: '“아이스 아메리카노 한 잔 부탁드려요.”',
              nextKey: 'cafe_ame',
              tip: '가장 익숙한 기본 메뉴를 또박또박 말하면 긴장을 빠르게 풀 수 있어요.'
            },
            {
              text: '“메뉴를 조금 더 보고 주문해도 될까요?”',
              nextKey: 'cafe_look',
              tip: '메뉴를 고를 시간이 필요할 땐 이렇게 양해를 구하면 마음이 한결 편안해져요.'
            }
          ]
        },
        steps: {
          cafe_latte: {
            speakerLine: '매장에서 드시나요, 가져가시나요?',
            coachingTip: '음료와 수량을 함께 말하면 주문 내용을 한 번에 전달할 수 있어요.',
            options: [
              {
                text: '“가져갈게요(테이크아웃). 빨대도 하나 챙겨주실 수 있나요?”',
                nextKey: 'cafe_latte_out',
                tip: '필요한 물품(빨대, 캐리어 등)을 미리 부탁하면 한 번에 받을 수 있어요.'
              },
              {
                text: '“매장에서 천천히 마시고 갈게요.”',
                nextKey: 'cafe_latte_here',
                tip: '매장 이용 여부를 명확히 밝히면 매장 전용 다회용 잔으로 정성껏 준비해줘요.'
              }
            ]
          },
          cafe_latte_out: {
            speakerLine: '네, 결제 도와드리겠습니다. 카드 앞쪽에 꽂아주세요. 금방 시원하게 만들어 드릴게요!',
            coachingTip: '직원의 결제 안내에 맞춰 카드를 꽂거나 건네면 주문이 매끄럽게 마무리돼요.',
            options: [
              {
                text: '“네, 여기 카드요. 감사합니다!”',
                nextKey: 'finish',
                tip: '마지막 감사의 한마디는 서로에게 따뜻한 온기를 선물해요.'
              }
            ]
          },
          cafe_latte_here: {
            speakerLine: '네, 머그잔에 준비해 드릴게요. 진동벨 울리면 오른쪽 픽업대에서 찾아가시면 됩니다!',
            coachingTip: '픽업 위치와 진동벨 안내를 들으면 편안하게 자리를 잡을 수 있어요.',
            options: [
              {
                text: '“네, 자리 잡고 기다릴게요. 감사합니다.”',
                nextKey: 'finish',
                tip: '차분하게 대답하고 편한 자리를 찾아 앉으면 성공적인 주문 완료예요.'
              }
            ]
          },
          cafe_ame: {
            speakerLine: '네, 시원한 아이스 아메리카노 한 잔 준비해 드릴게요. 매장에서 드시나요, 포장이신가요?',
            coachingTip: '매장용과 포장용 컵 규정이 다르기 때문에 직원이 가장 먼저 확인하는 질문이에요.',
            options: [
              {
                text: '“포장으로 부탁드려요. 혹시 영수증도 주실 수 있나요?”',
                nextKey: 'cafe_ame_out',
                tip: '영수증이 필요할 땐 결제 시점에 미리 말하면 두 번 요청하지 않아도 돼요.'
              },
              {
                text: '“매장에서 마실게요.”',
                nextKey: 'cafe_ame_here',
                tip: '짧고 명확한 대답만으로도 바리스타와 충분한 소통이 이루어져요.'
              }
            ]
          },
          cafe_ame_out: {
            speakerLine: '네, 영수증 출력해 드렸습니다! 진동벨 울리면 바로 챙겨드릴게요.',
            coachingTip: '침착하게 원하는 요청을 모두 전달했어요. 정말 훌륭해요!',
            options: [
              {
                text: '“네, 수고하세요!”',
                nextKey: 'finish',
                tip: '자연스러운 마무리 인사로 대화를 깔끔하게 마쳤어요.'
              }
            ]
          },
          cafe_ame_here: {
            speakerLine: '네, 결제 도와드리겠습니다. 편하신 테이블에 앉아 계시면 진동벨로 알려드릴게요!',
            coachingTip: '매장에서 마실 땐 편안히 마음에 드는 자리를 골라 앉으면 돼요.',
            options: [
              {
                text: '“감사합니다!”',
                nextKey: 'finish',
                tip: '완벽하게 매장 주문을 마쳤어요.'
              }
            ]
          },
          cafe_look: {
            speakerLine: '네, 천천히 보시고 말씀해주세요.',
            coachingTip: '메뉴를 고를 시간이 필요할 땐 이렇게 양해를 구하면 마음이 한결 편안해져요.',
            options: [
              {
                text: '“고민 끝났어요! 따뜻한 바닐라 라테 한 잔으로 주문할게요.”',
                nextKey: 'cafe_look_decide',
                tip: '준비가 되었을 때 미소와 함께 주문을 시작하면 바리스타도 반갑게 맞아줘요.'
              },
              {
                text: '“혹시 달콤한 음료 중에 가장 추천하시는 메뉴가 있나요?”',
                nextKey: 'cafe_look_ask',
                tip: '추천을 물어보는 질문은 대화의 부담을 덜고 직원의 도움을 편히 받을 수 있는 좋은 방법이에요.'
              }
            ]
          },
          cafe_look_decide: {
            speakerLine: '네, 향긋한 바닐라 라테 준비해 드릴게요. 매장에서 머그잔에 담아드릴까요?',
            coachingTip: '시간을 번 덕분에 당황하지 않고 원하는 음료를 차분히 결정했어요.',
            options: [
              {
                text: '“네, 매장에서 마실게요. 감사합니다.”',
                nextKey: 'finish',
                tip: '스스로의 속도를 지키며 멋지게 주문을 해냈어요!'
              }
            ]
          },
          cafe_look_ask: {
            speakerLine: '저희 매장 바닐라 빈 라테가 정말 인기 많아요! 너무 달지 않고 향이 좋거든요.',
            coachingTip: '질문을 건네니 친절한 추천을 받을 수 있었어요.',
            options: [
              {
                text: '“그럼 바닐라 빈 라테 한 잔 포장으로 부탁드릴게요!”',
                nextKey: 'finish',
                tip: '추천받은 메뉴로 자연스럽게 주문을 확정했어요.'
              }
            ]
          }
        }
      },

      hospital: {
        id: 'hospital',
        title: '병원에 전화로 진료 예약하기',
        role: '병원 접수처',
        svgId: 'svg-hospital',
        startStep: {
          speakerLine: '따뜻한 연세의원입니다. 무엇을 도와드릴까요?',
          coachingTip: null,
          options: [
            {
              text: '“안녕하세요, 감기 기운이 있어서 진료 예약하려고 전화드렸습니다.”',
              nextKey: 'hosp_cold',
              tip: '증상(감기, 통증 등)과 예약 목적을 첫마디에 말하면 알맞은 시간대를 빠르게 안내받을 수 있어요.'
            },
            {
              text: '“오늘 오후에 진료 가능한 시간이 있는지 문의드리고 싶어요.”',
              nextKey: 'hosp_time',
              tip: '원하는 날짜나 시간대(오후, 오전)를 먼저 확인하면 통화가 길어지지 않아 부담이 적어요.'
            },
            {
              text: '“처음 방문하는 초진인데, 예약 없이 바로 가도 진료받을 수 있나요?”',
              nextKey: 'hosp_walkin',
              tip: '초진 여부와 대기 가능성을 미리 물어보면 현장에서 당황하지 않고 편안하게 방문할 수 있어요.'
            }
          ]
        },
        steps: {
          hosp_cold: {
            speakerLine: '네, 감기 증상이시군요. 오늘 오후 3시와 4시 30분에 예약 가능한데, 언제가 더 편하신가요?',
            coachingTip: '증상을 말하니 담당 의사 선생님의 예약 가능 시간을 바로 좁혀주었어요.',
            options: [
              {
                text: '“오후 3시로 예약 부탁드립니다.”',
                nextKey: 'hosp_register',
                tip: '제시된 시간 중 이동하기 여유로운 시간을 선택하면 시간에 쫓기지 않아요.'
              },
              {
                text: '“혹시 조금 더 늦은 4시 30분이 가능할까요?”',
                nextKey: 'hosp_register',
                tip: '자신의 일정에 맞게 더 편한 시간을 골라도 전혀 무례하지 않아요.'
              }
            ]
          },
          hosp_register: {
            speakerLine: '네, 환자분 성함과 주민등록번호 앞자리를 말씀해주시면 예약 등록 도와드리겠습니다.',
            coachingTip: '병원 예약 시 신원 확인과 보험 접수를 위해 이름과 생년월일을 확인해요.',
            options: [
              {
                text: '“김하늘이고, 980101 입니다.”',
                nextKey: 'hosp_confirmed',
                tip: '숫자를 또박또박 전달하면 직원이 오타 없이 바로 전산에 입력할 수 있어요.'
              }
            ]
          },
          hosp_confirmed: {
            speakerLine: '확인되었습니다! 오늘 예약 시간 10분 전에 2층 접수처로 오셔서 성함 말씀해주시면 됩니다.',
            coachingTip: '10분 전 도착 안내를 기억해두면 여유 있게 접수하고 대기할 수 있어요.',
            options: [
              {
                text: '“친절한 안내 감사합니다. 시간 맞춰 가겠습니다!”',
                nextKey: 'finish',
                tip: '어려웠던 병원 전화 예약을 완벽하게 해냈어요.'
              }
            ]
          },
          hosp_time: {
            speakerLine: '네, 오늘 오후 진료 현황 확인해 드릴게요. 혹시 기존에 방문하신 적이 있으신가요?',
            coachingTip: '기존 기록(재진)이 있는지 처음(초진)인지에 따라 접수 절차가 달라져요.',
            options: [
              {
                text: '“처음 방문하는 초진 환자입니다.”',
                nextKey: 'hosp_first_visit',
                tip: '초진이라고 밝히면 문진표 작성 시간 등을 고려해 넉넉한 시간대를 잡아줘요.'
              },
              {
                text: '“예전에 진료받은 적이 있는 재진이에요.”',
                nextKey: 'hosp_re_visit',
                tip: '재진은 기존 차트가 있어 조금 더 빠른 접수가 가능해요.'
              }
            ]
          },
          hosp_first_visit: {
            speakerLine: '네, 초진이시면 문진표 작성을 위해 4시 10분쯤 오시면 4시 20분에 바로 진료 도와드릴게요.',
            coachingTip: '구체적인 도착 시간을 정해주어 마음의 준비를 할 수 있어요.',
            options: [
              {
                text: '“네, 4시 10분까지 신분증 챙겨서 가겠습니다. 감사합니다!”',
                nextKey: 'finish',
                tip: '병원 방문 시 신분증(모바일 또는 실물) 지참을 기억해두면 아주 유용해요.'
              }
            ]
          },
          hosp_re_visit: {
            speakerLine: '네, 차트 확인을 위해 성함과 전화번호 뒷자리를 말씀해주시겠어요?',
            coachingTip: '간단한 본인 확인으로 이전 기록과 연결돼요.',
            options: [
              {
                text: '“이하나이고, 전화번호 뒷자리는 5678 입니다.”',
                nextKey: 'finish',
                tip: '차분하게 확인을 마쳤어요. 진료 예약이 손쉽게 끝났습니다.'
              }
            ]
          },
          hosp_walkin: {
            speakerLine: '네, 예약 없이 바로 오셔도 진료 가능합니다! 다만 대기 시간이 20~30분 정도 발생할 수 있는데 괜찮으실까요?',
            coachingTip: '현장 접수는 대기 시간이 생길 수 있음을 미리 알면 병원에서 조급해지지 않아요.',
            options: [
              {
                text: '“네, 대기해도 괜찮습니다. 몇 시까지 방문하면 될까요?”',
                nextKey: 'hosp_walkin_guide',
                tip: '접수 마감 시간을 확인해두면 헛걸음하지 않을 수 있어요.'
              },
              {
                text: '“그렇다면 기다리지 않게 내일 오전으로 예약할 수 있을까요?”',
                nextKey: 'hosp_register',
                tip: '대기가 부담스러울 땐 언제든 다음 예약으로 편하게 바꿀 수 있어요.'
              }
            ]
          },
          hosp_walkin_guide: {
            speakerLine: '오후 5시 30분 전까지 2층 접수처로 도착하시면 안전하게 진료받으실 수 있습니다. 조심히 오세요!',
            coachingTip: '마감 시간과 위치를 확인했으니 이제 가벼운 마음으로 다녀오면 돼요.',
            options: [
              {
                text: '“상세히 알려주셔서 감사해요. 그때 뵙겠습니다.”',
                nextKey: 'finish',
                tip: '필요한 정보를 전부 알차게 챙기며 통화를 마쳤어요.'
              }
            ]
          }
        }
      },

      salon: {
        id: 'salon',
        title: '미용실에 전화로 예약하기',
        role: '헤어 디자이너',
        svgId: 'svg-salon',
        startStep: {
          speakerLine: '안녕하세요, 살롱 드 봄날입니다! 예약 문의이신가요?',
          coachingTip: null,
          options: [
            {
              text: '“안녕하세요, 이번 주 토요일 오후에 커트 예약할 수 있을까요?”',
              nextKey: 'salon_cut',
              tip: '원하는 시술 종류(커트/펌 등)와 요일을 함께 말하면 디자이너의 빈 시간을 바로 찾아줘요.'
            },
            {
              text: '“혹시 내일 펌이나 염색 상담받으면서 시술 예약이 가능할까요?”',
              nextKey: 'salon_consult',
              tip: '시술을 고민 중일 때는 ‘상담 후 결정하고 싶다’고 말하면 부담 없이 전문가의 조언을 들을 수 있어요.'
            },
            {
              text: '“조용하고 편안한 분위기의 디자이너 선생님께 커트받고 싶어요.”',
              nextKey: 'salon_quiet',
              tip: '내가 편안함을 느끼는 분위기나 성향을 미리 조심스레 전달하면 더 안락한 시술을 받을 수 있어요.'
            }
          ]
        },
        steps: {
          salon_cut: {
            speakerLine: '네, 이번 주 토요일 커트 확인해 드릴게요! 혹시 오후 2시나 4시 반 중에 언제가 좋으실까요?',
            coachingTip: '미용실에서 가능한 시간대를 제시해 주었어요.',
            options: [
              {
                text: '“오후 2시가 제일 편해요. 2시로 예약 부탁드립니다.”',
                nextKey: 'salon_name_phone',
                tip: '마음에 드는 시간대를 골라 명확히 전하면 예약이 확정돼요.'
              },
              {
                text: '“혹시 3시쯤은 많이 바쁜가요? 가능하다면 3시가 좋아요.”',
                nextKey: 'salon_name_phone',
                tip: '원하는 시간을 조심스럽게 물어보는 것도 아주 자연스러운 대화예요.'
              }
            ]
          },
          salon_name_phone: {
            speakerLine: '네! 토요일 예약 잡아드렸습니다. 확인 문자 발송을 위해 성함과 연락처 남겨주시겠어요?',
            coachingTip: '예약 확인 알림톡이나 문자를 받기 위해 연락처를 교환해요.',
            options: [
              {
                text: '“박지민이고, 010-1234-5678 입니다.”',
                nextKey: 'finish',
                tip: '정확하게 번호를 전달해 예약 문자를 안전하게 받을 수 있게 되었어요.'
              }
            ]
          },
          salon_consult: {
            speakerLine: '네, 물론이죠! 모발 손상도와 얼굴형에 맞게 꼼꼼히 상담해 드릴게요. 내일 오후 3시 어떠세요?',
            coachingTip: '상담 후 시술을 결정하겠다는 뜻을 직원이 흔쾌히 받아들였어요.',
            options: [
              {
                text: '“좋아요! 내일 3시에 상담받고 결정할게요. 예상 시간은 얼마나 걸릴까요?”',
                nextKey: 'salon_duration',
                tip: '소요 시간을 미리 물어보면 시술 후 일정이나 귀가 시간을 여유롭게 계획할 수 있어요.'
              }
            ]
          },
          salon_duration: {
            speakerLine: '상담과 시술까지 약 2시간에서 2시간 반 정도 생각해주시면 됩니다. 내일 3시에 뵙겠습니다!',
            coachingTip: '예상 시간을 알았으니 마음의 여유를 갖고 방문할 수 있어요.',
            options: [
              {
                text: '“상세히 알려주셔서 감사해요. 내일 뵐게요!”',
                nextKey: 'finish',
                tip: '궁금한 점을 모두 해소하며 똑똑하게 예약을 마쳤어요.'
              }
            ]
          },
          salon_quiet: {
            speakerLine: '아, 네! 차분하고 세심하게 시술해주시는 지원 실장님 배정해 드릴게요. 목요일 4시 어떠세요?',
            coachingTip: '원하는 성향을 솔직히 말한 덕분에 나에게 꼭 맞는 디자이너를 배정받았어요.',
            options: [
              {
                text: '“네, 배려해주셔서 감사해요. 목요일 4시로 부탁드립니다.”',
                nextKey: 'finish',
                tip: '나만의 속도와 편안함을 지키는 멋진 소통이었어요.'
              }
            ]
          }
        }
      },

      parttime: {
        id: 'parttime',
        title: '아르바이트 첫 출근 때 인사하기',
        role: '매장 매니저',
        svgId: 'svg-parttime',
        startStep: {
          speakerLine: '안녕하세요! 오늘 첫 출근이신 신입 아르바이트생분이시죠? 환영해요!',
          coachingTip: null,
          options: [
            {
              text: '“안녕하세요! 오늘부터 일하게 된 OOO입니다. 앞으로 잘 부탁드립니다!”',
              nextKey: 'part_name',
              tip: '자신의 이름과 긍정적인 인사 한마디는 함께 일하는 동료들에게 큰 신뢰감을 줘요.'
            },
            {
              text: '“안녕하세요! 첫날이라 조금 긴장되지만, 열심히 배우겠습니다!”',
              nextKey: 'part_honest',
              tip: '긴장된다는 솔직한 표현은 오히려 인간적인 공감을 얻고, 주변 동료들이 더 배려하며 가르쳐주게 만들어요.'
            },
            {
              text: '“안녕하세요! 짐 보관하고 유니폼은 어디서 갈아입으면 될까요?”',
              nextKey: 'part_locker',
              tip: '근무 준비에 필요한 실질적인 안내를 정중하게 물어보는 것은 주도적이고 깔끔한 인상을 줘요.'
            }
          ]
        },
        steps: {
          part_name: {
            speakerLine: '반가워요 OOO님! 밝게 인사해주셔서 기분이 좋네요. 먼저 사물함에 짐 두고 앞치마 챙겨 나오시면 돼요.',
            coachingTip: '이름을 밝힌 덕분에 매니저님이 이름을 기억하고 다정하게 맞아주었어요.',
            options: [
              {
                text: '“네! 얼른 준비하고 3분 안에 나오겠습니다.”',
                nextKey: 'part_ready',
                tip: '시간 약속을 잘 지키려는 태도는 신뢰를 한층 더 높여줘요.'
              },
              {
                text: '“감사합니다! 앞치마 착용하고 바로 매장 정리 배우면 될까요?”',
                nextKey: 'part_ready',
                tip: '다음 배울 내용을 가볍게 확인하며 준비성을 보여줄 수 있어요.'
              }
            ]
          },
          part_ready: {
            speakerLine: '천천히 준비하셔도 괜찮아요. 오늘은 매장 기본 동선과 포스기 기본 사용법부터 차근차근 알려드릴게요!',
            coachingTip: '첫날부터 무리한 일을 시키지 않으니 안심하고 천천히 배워도 돼요.',
            options: [
              {
                text: '“네, 차근차근 잘 배우겠습니다. 감사해요!”',
                nextKey: 'finish',
                tip: '첫 출근의 큰 산을 넘었어요! 훌륭한 첫인상을 남겼습니다.'
              }
            ]
          },
          part_honest: {
            speakerLine: '처음엔 누구나 긴장되고 낯설죠, 너무 걱정 마세요. 모르는 건 언제든 편하게 물어보시면 다 친절하게 알려줄게요.',
            coachingTip: '솔직하게 긴장을 표현하니 매니저님이 따뜻하게 다독여주었어요.',
            options: [
              {
                text: '“그렇게 말씀해주셔서 마음이 한결 놓입니다. 감사해요!”',
                nextKey: 'part_honest_next',
                tip: '배려에 감사하는 마음을 표현하면 직장 내 온화한 유대감이 생겨요.'
              },
              {
                text: '“모르는 부분이 생기면 주저하지 않고 질문하겠습니다!”',
                nextKey: 'part_honest_next',
                tip: '혼자 끙끙 앓지 않고 질문하겠다는 태도는 모든 관리자가 가장 좋아하는 태도예요.'
              }
            ]
          },
          part_honest_next: {
            speakerLine: '좋아요, 질문 많이 하는 게 가장 빠른 성장의 지름길이에요. 자, 먼저 직원 휴게실로 안내해 드릴게요.',
            coachingTip: '마음의 부담을 덜고 편안하게 첫 발을 디뎠어요.',
            options: [
              {
                text: '“네, 따라가겠습니다!”',
                nextKey: 'finish',
                tip: '부담감을 훌훌 털고 편안하게 근무를 시작하게 되었어요.'
              }
            ]
          },
          part_locker: {
            speakerLine: '네, 준비성이 좋으시네요! 안쪽 직원 휴게실 오른편에 빈 라커 이용하시면 돼요. 이름표와 앞치마도 거기 준비되어 있어요.',
            coachingTip: '실무적인 질문으로 첫 동선을 빠르게 안내받았어요.',
            options: [
              {
                text: '“네, 확인했습니다. 환복 후 바로 카운터로 가겠습니다.”',
                nextKey: 'finish',
                tip: '깔끔하고 똑 부러지는 첫인상을 심어주며 인사를 성공적으로 마쳤어요.'
              }
            ]
          }
        }
      }
    };

    // 54 Curated Daily Missions (9 combinations x 6 missions each)
    const MISSIONS_DB = {
      'morning_home': [
        {
          id: 'm_mh_1',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '창문을 열고 잠깐 환기하기',
          desc: '밤새 갇혀 있던 공기를 내보내고, 시원한 바깥 바람을 쐬며 기지개를 한 번 켜보세요.'
        },
        {
          id: 'm_mh_2',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '따뜻한 물이나 차 한 잔 천천히 음미하기',
          desc: '목 넘김의 온기를 가만히 느껴보는 시간이에요. 오늘 하루도 내 속도대로 시작해요.'
        },
        {
          id: 'm_mh_3',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '바깥 소리 듣기',
          desc: '창가에서 들려오는 새소리, 바람 소리에 30초간 가만히 귀를 기울이며 아침의 생생함을 느껴봐요.'
        },
        {
          id: 'm_mh_4',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '책상 위 물건 하나 정리하기',
          desc: '작은 물건 하나를 제자리에 놓는 것만으로도 내 공간에 작은 질서와 평온이 찾아와요.'
        },
        {
          id: 'm_mh_5',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '거울 속 내 얼굴을 보고 살며시 미소 지어보기',
          desc: '평가하거나 자책하지 않고, 오늘을 시작하는 나에게 다정한 미소를 선물해보세요.'
        },
        {
          id: 'm_mh_6',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '아침 기상 후 이불깃을 가볍게 정돈하기',
          desc: '하루의 시작을 단정하게 매만져보는 것은 나를 돌보는 가장 쉬운 첫걸음이에요.'
        }
      ],
      'morning_near': [
        {
          id: 'm_mn_1',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '현관문을 열고 우편함이나 계단 쪽 둘러보고 오기',
          desc: '발걸음을 문밖으로 떼보는 것만으로도 대단한 용기예요. 잠깐 복도 공기만 마셔도 충분해요.'
        },
        {
          id: 'm_mn_2',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 화단이나 가로수 잎사귀 하나 유심히 보기',
          desc: '바쁜 세상 속에서도 조용히 피어난 초록빛 잎사귀를 바라보며 잔잔한 에너지를 얻어보세요.'
        },
        {
          id: 'm_mn_3',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 복도나 현관 앞에서 아침 공기 깊게 3번 들이마시기',
          desc: '신선한 아침 공기로 폐를 채우며 몸의 모든 감각을 깨워보세요.'
        },
        {
          id: 'm_mn_4',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 근처에서 마음에 드는 풍경 찾아보기',
          desc: '햇살이 닿은 담벼락이나 조용한 골목길 등 아침만의 평화로운 풍경을 눈에 담아봐요.'
        },
        {
          id: 'm_mn_5',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 분리수거함이나 우편함 가볍게 다녀오기',
          desc: '짧은 외출로 몸을 움직이며 가벼운 성취감을 느껴보세요.'
        },
        {
          id: 'm_mn_6',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '계단 1개 층을 내 걸음 속도대로 천천히 오르내리기',
          desc: '발바닥이 닿는 감각에 집중하며 천천히 걸음을 옮겨보세요.'
        }
      ],
      'morning_connect': [
        {
          id: 'm_mc_1',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 편의점에서 음료 하나 사며 가볍게 눈인사하기',
          desc: '거창한 말 대신 계산대에서 조용히 고개만 끄덕여도 세상과 충분히 따뜻하게 연결돼요.'
        },
        {
          id: 'm_mc_2',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '공공도서관 운영 시간 확인하기',
          desc: '동네 공공도서관이나 주민센터가 언제 열고 닫는지 정보만 가볍게 확인해보는 연습이에요.'
        },
        {
          id: 'm_mc_3',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 상점 앞을 지나며 오픈 준비하는 모습 구경하기',
          desc: '하루를 여는 사람들의 분주한 활기를 곁에서 조용히 느껴보세요.'
        },
        {
          id: 'm_mc_4',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 버스 정류장의 노선도 안내판 한 번 읽어보기',
          desc: '내가 갈 수 있는 길들을 눈으로 짚어보며 세상과 연결된 길을 발견해요.'
        },
        {
          id: 'm_mc_5',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 청년 공간이나 문화센터 위치 지도 앱으로 검색하기',
          desc: '내 주변에 언제든 들를 수 있는 청년 공간이 있는지 가볍게 검색해봐요.'
        },
        {
          id: 'm_mc_6',
          time: 'morning',
          timeLabel: '아침 🌅',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 횡단보도 신호를 차분히 기다려 건너보기',
          desc: '신호등 불빛에 맞춰 다른 사람들과 발맞추어 천천히 길을 건너보세요.'
        }
      ],
      'afternoon_home': [
        {
          id: 'm_ah_1',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '좋아하는 잔잔한 음악 1곡 들으며 손끝 스트레칭',
          desc: '손가락과 어깨의 굳은 긴장을 털어내고, 편안한 리듬 속에 온전히 나를 맡겨보세요.'
        },
        {
          id: 'm_ah_2',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '방 안에서 내가 좋아하는 물건 3가지 찾아 미소 짓기',
          desc: '늘 곁에 있는 컵, 인형, 책 등 나를 편안하게 해주는 물건들을 다정한 눈으로 바라봐요.'
        },
        {
          id: 'm_ah_3',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '식사 후 물 한 모금 머금고 입안을 개운하게 헹구기',
          desc: '입안 가득 느껴지는 상쾌함에 집중하며 정갈한 기분을 만끽해봐요.'
        },
        {
          id: 'm_ah_4',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '창가 햇살이 비치는 곳에 손바닥을 30초간 대보기',
          desc: '손끝으로 전해지는 햇살의 따스한 온기를 가만히 느껴보세요.'
        },
        {
          id: 'm_ah_5',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '책장의 책 한 권을 펼쳐 마음에 닿는 한 문장 읽기',
          desc: '우연히 마주친 문장 하나가 마음에 잔잔한 위로를 전해줄 거예요.'
        },
        {
          id: 'm_ah_6',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '손바닥을 비벼 따뜻해진 손으로 눈가를 감싸주기',
          desc: '피로했던 눈에 따스한 온기와 깊은 휴식을 선물해주세요.'
        }
      ],
      'afternoon_near': [
        {
          id: 'm_an_1',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞에 나가 하늘을 한 번 올려다보기',
          desc: '시선을 높이 들어 탁 트인 하늘을 바라보고 깊게 숨을 들이쉬어 보세요. 가슴이 넓어져요.'
        },
        {
          id: 'm_an_2',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '주택 단지나 골목길을 3분 동안 천천히 거닐기',
          desc: '목적지 없이 발 닿는 대로 천천히 걸어보세요. 3분만 걸어도 마음에 작은 환기가 일어납니다.'
        },
        {
          id: 'm_an_3',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 근처 양지바른 곳에 1분간 멈춰 서서 볕 쬐기',
          desc: '따스한 햇볕을 온몸으로 받으며 굳어 있던 몸과 마음을 사르르 녹여봐요.'
        },
        {
          id: 'm_an_4',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 벤치에 앉아 지나가는 구름 모양 관찰하기',
          desc: '흐르는 구름을 멍하니 바라보며 생각의 무게를 덜어내는 시간이에요.'
        },
        {
          id: 'm_an_5',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '동네 담벼락 너머로 고개 내민 작은 꽃 찾아보기',
          desc: '작은 틈에서도 피어난 생명에게 마음속으로 따뜻한 응원을 건네보세요.'
        },
        {
          id: 'm_an_6',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '골목길에서 평소 안 가본 작은 갈림길 살짝 엿보기',
          desc: '작은 호기심으로 주변 풍경을 새롭게 바라보는 경험을 해보세요.'
        }
      ],
      'afternoon_connect': [
        {
          id: 'm_ac_1',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 조용한 카페 외관이나 메뉴판 슬쩍 둘러보기',
          desc: '주문하지 않아도 괜찮아요. ‘여기 이런 카페가 있구나’ 눈으로 확인하고 돌아오는 것만으로 충분해요.'
        },
        {
          id: 'm_ac_2',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 공원 벤치에 3분간 앉아 바람 소리 들어보기',
          desc: '세상 속 한 켠에 내 자리를 잠시 마련해보는 시간이에요. 가만히 햇살을 받아보세요.'
        },
        {
          id: 'm_ac_3',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 무인 카페나 무인 아이스크림 가게 둘러보기',
          desc: '대인 접촉 부담 없이 가볍게 상점 공간을 둘러보고 와보세요.'
        },
        {
          id: 'm_ac_4',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '산책로에서 반려견 산책시키는 이웃 먼발치서 바라보기',
          desc: '평화로운 일상의 한 조각을 조용히 바라보며 마음의 온기를 나눠요.'
        },
        {
          id: 'm_ac_5',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '공공도서관 로비에 발을 딛고 신간 안내문 한 장 보기',
          desc: '조용하고 아늑한 공공 공간에 잠시 머무르며 세상과 연결돼요.'
        },
        {
          id: 'm_ac_6',
          time: 'afternoon',
          timeLabel: '점심 ☀️',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 마트 입구에서 계절 과일이나 할인 품목 구경하기',
          desc: '계절의 변화와 사람들의 일상이 흐르는 모습을 편안하게 느껴보세요.'
        }
      ],
      'evening_home': [
        {
          id: 'm_eh_1',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '오늘 하루 나에게 “애썼어”라고 다정하게 속삭이기',
          desc: '평가하거나 자책하지 않고, 오늘 하루를 살아낸 나 자신을 있는 그대로 따뜻하게 안아주세요.'
        },
        {
          id: 'm_eh_2',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '불을 끄고 은은한 조명 아래서 30초간 눈 감고 쉬기',
          desc: '하루 동안 수고한 눈과 뇌에게 짧은 고요를 선물해주세요. 숨을 천천히 내쉬어 봅니다.'
        },
        {
          id: 'm_eh_3',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '오늘 나를 편안하게 해준 사소한 순간 하나 떠올리기',
          desc: '따뜻했던 이불, 달콤했던 물 한 잔처럼 작고 소소한 편안함을 기억해봐요.'
        },
        {
          id: 'm_eh_4',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '내 발바닥과 종아리를 가볍게 주무르며 토닥이기',
          desc: '오늘 하루 나를 지탱해 준 몸에게 다정한 손길로 고마움을 전해보세요.'
        },
        {
          id: 'm_eh_5',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '스마트폰 화면을 5분간 내려두고 차분하게 호흡하기',
          desc: '자극에서 벗어나 오롯이 나만의 고요하고 차분한 시간에 머물러봐요.'
        },
        {
          id: 'm_eh_6',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'home',
          scopeLabel: '집 안에서 🏠',
          title: '내일 입을 편안한 옷 한 벌을 미리 골라두기',
          desc: '내일의 나를 위해 다정한 배려를 남겨두는 편안한 밤의 준비예요.'
        }
      ],
      'evening_near': [
        {
          id: 'm_en_1',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '익숙한 동네 길을 5분 정도 산책하기',
          desc: '가로등 불빛이 켜진 어스름한 저녁 풍경 속을 내 걸음걸이 속도대로 편안하게 걸어봐요.'
        },
        {
          id: 'm_en_2',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 편의점에서 따뜻한 캔음료 하나 골라보기',
          desc: '손안에 쥐어지는 따뜻한 온기가 하루의 피로를 사르르 녹여줄 거예요.'
        },
        {
          id: 'm_en_3',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '어둠이 내린 저녁 하늘에서 가장 밝은 별이나 달 찾아보기',
          desc: '밤하늘의 은은한 빛을 가만히 올려다보며 하루를 차분히 정리해봐요.'
        },
        {
          id: 'm_en_4',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '밤거리 가로등 불빛 아래 내 그림자 물끄러미 바라보기',
          desc: '묵묵히 나와 함께 걸어온 그림자에게 오늘 하루 수고했다고 말해줘요.'
        },
        {
          id: 'm_en_5',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '집 앞 벤치에 앉아 저녁 공기의 냄새 맡아보기',
          desc: '낮과는 또 다른 차분하고 서늘한 밤의 온도를 조용히 느껴보세요.'
        },
        {
          id: 'm_en_6',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'near',
          scopeLabel: '집 근처에서 👟',
          title: '저녁 시간 동네 아파트 창문들의 따스한 불빛 바라보기',
          desc: '저마다의 보금자리에서 빛나는 불빛들을 보며 세상의 온기를 느껴요.'
        }
      ],
      'evening_connect': [
        {
          id: 'm_ec_1',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '관심 있는 청년센터 프로그램 하나 둘러보기',
          desc: '신청하지 않아도 괜찮아요. 어떤 프로그램이 있는지 읽어보는 것만으로 세상과의 연결고리가 생겨요.'
        },
        {
          id: 'm_ec_2',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '산책길에서 마주치는 반려견이나 이웃에게 마음속 안녕 건네기',
          desc: '입 밖으로 소리 내지 않아도 좋아요. 마음속으로 ‘오늘도 평안하길’ 따스한 시선을 보내보세요.'
        },
        {
          id: 'm_ec_3',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 행사에 궁금한 점 한 줄 써보기',
          desc: '게시판이나 안내문에 적힌 동네 문화 행사나 모임에 대해 호기심 어린 한 줄을 적어봐요.'
        },
        {
          id: 'm_ec_4',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 야경이 예쁜 작은 스팟을 찾아 1분간 머물다 오기',
          desc: '불빛이 아름다운 조용한 장소에 머물며 밤의 정취를 느껴보세요.'
        },
        {
          id: 'm_ec_5',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 독립서점이나 책방 SNS 계정 둘러보기',
          desc: '우리 동네의 문화적 숨결을 온라인으로 가볍게 탐색해봐요.'
        },
        {
          id: 'm_ec_6',
          time: 'evening',
          timeLabel: '저녁 🌙',
          scope: 'connect',
          scopeLabel: '동네와 연결하기 🌱',
          title: '동네 소식지나 구청 웹사이트의 청년 복지 공지 읽어보기',
          desc: '나를 도울 수 있는 다양한 청년 지원 정책들을 가볍게 알아두세요.'
        }
      ]
    };

    /* ==========================================================
       2. STATE MANAGEMENT
       ========================================================== */
    let currentTab = 'home';
    let records = [];
    let diaries = [];

    // Practice Simulation State
    let activeScenario = null;
    let currentStepKey = 'start';
    let dialogueHistory = []; // { role: 'speaker'|'me', text: string }
    let isPracticeSavedCurrentSession = false;

    // Mission Filter & Shuffle State
    let selectedTime = null;
    let selectedScope = null;
    let missionShuffleOffsets = {}; // comboKey -> offset index

    // Calendar State
    let calendarDate = new Date(); // Month view basis
    let selectedCalendarDayStr = getTodayStr(); // 'YYYY-MM-DD'

    // Pending Memo & Photo Context
    let pendingSaveItem = null; // { type, title, detail, memo, photoDataUrl }
    let selectedPhotoDataUrl = null;

    // Editing Diary Context
    let editingDiaryId = null;

    /* ==========================================================
       3. INITIALIZATION & INDEXEDDB / STORAGE
       ========================================================== */
    function initApp() {
      initIndexedDB();
      loadRecordsFromStorage();
      loadDiariesFromStorage();
      updateMindTemperatureUI();
      renderCalendar();
      renderDateRecords(selectedCalendarDayStr);
      bindKeyboardEvents();
    }

    function initIndexedDB() {
      return new Promise((resolve) => {
        if (!window.indexedDB) {
          console.warn('IndexedDB is not supported in this environment.');
          resolve(null);
          return;
        }
        try {
          const request = indexedDB.open(IDB_NAME, 1);
          request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
              db.createObjectStore(IDB_STORE, { keyPath: 'recordId' });
            }
          };
          request.onsuccess = (e) => {
            idb = e.target.result;
            resolve(idb);
          };
          request.onerror = () => {
            console.warn('Failed to open IndexedDB.');
            resolve(null);
          };
        } catch (err) {
          resolve(null);
        }
      });
    }

    function savePhotoToIDB(recordId, dataUrl) {
      return new Promise((resolve) => {
        if (!idb) {
          resolve(false);
          return;
        }
        try {
          const tx = idb.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          store.put({ recordId: recordId, dataUrl: dataUrl, createdAt: Date.now() });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (err) {
          resolve(false);
        }
      });
    }

    function getPhotoFromIDB(recordId) {
      return new Promise((resolve) => {
        if (!idb) {
          resolve(null);
          return;
        }
        try {
          const tx = idb.transaction(IDB_STORE, 'readonly');
          const store = tx.objectStore(IDB_STORE);
          const req = store.get(recordId);
          req.onsuccess = () => resolve(req.result ? req.result.dataUrl : null);
          req.onerror = () => resolve(null);
        } catch (err) {
          resolve(null);
        }
      });
    }

    function deletePhotoFromIDB(recordId) {
      return new Promise((resolve) => {
        if (!idb) { resolve(); return; }
        try {
          const tx = idb.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).delete(recordId);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (err) {
          resolve();
        }
      });
    }

    function loadRecordsFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        records = raw ? JSON.parse(raw) : [];
      } catch (e) {
        records = [];
      }
    }

    function saveRecordsToStorage() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      } catch (e) {
        console.error('Storage save error:', e);
      }
      updateMindTemperatureUI();
      renderCalendar();
      renderDateRecords(selectedCalendarDayStr);
    }

    function loadDiariesFromStorage() {
      try {
        const raw = localStorage.getItem(DIARIES_KEY);
        diaries = raw ? JSON.parse(raw) : [];
      } catch (e) {
        diaries = [];
      }
    }

    function saveDiariesToStorage() {
      try {
        localStorage.setItem(DIARIES_KEY, JSON.stringify(diaries));
      } catch (e) {
        console.error('Diaries save error:', e);
      }
      renderCalendar();
      renderDateRecords(selectedCalendarDayStr);
    }

    function getTodayStr() {
      const d = new Date();
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    function formatTimeStr(dateObj) {
      let hours = dateObj.getHours();
      const minutes = String(dateObj.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? '오후' : '오전';
      hours = hours % 12;
      hours = hours ? hours : 12;
      return `${ampm} ${hours}:${minutes}`;
    }

    function bindKeyboardEvents() {
      const directInput = document.getElementById('sim-user-text-input');
      if (directInput) {
        directInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            submitDirectSpeech();
          }
        });
      }
    }

    /* ==========================================================
       4. TAB NAVIGATION
       ========================================================== */
    function switchTab(tabId) {
      currentTab = tabId;

      document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
      const activeBtn = document.getElementById(`nav-${tabId}`);
      if (activeBtn) activeBtn.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
      const activeTab = document.getElementById(`tab-${tabId}`);
      if (activeTab) activeTab.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (tabId === 'log') {
        renderCalendar();
        renderDateRecords(selectedCalendarDayStr);
      }
    }

    /* ==========================================================
       5. FEATURE 1: SOCIAL PRACTICE WITH DIRECT SPEECH
       ========================================================== */
    function startSimulation(scenarioKey) {
      activeScenario = SCENARIOS[scenarioKey];
      if (!activeScenario) return;

      document.getElementById('sim-list-view').style.display = 'none';
      document.getElementById('sim-stage-container').style.display = 'block';

      const svgSource = document.getElementById(activeScenario.svgId);
      const targetWrap = document.getElementById('sim-scene-graphic');
      if (svgSource && targetWrap) {
        targetWrap.innerHTML = svgSource.outerHTML;
      }

      currentStepKey = 'start';
      dialogueHistory = [];
      isPracticeSavedCurrentSession = false;

      const saveBtn = document.getElementById('btn-save-practice');
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerText = '🌱 오늘의 연습 기록하기';
      }

      renderCurrentStep();
    }

    function renderCurrentStep() {
      if (!activeScenario) return;

      const choicesPanel = document.getElementById('sim-choices-panel');
      const resultPanel = document.getElementById('sim-result-panel');
      const speechBubble = document.getElementById('sim-speech-bubble');
      const speakerRole = document.getElementById('sim-speaker-role');
      const speakerLine = document.getElementById('sim-speaker-line');
      const coachingTip = document.getElementById('sim-coaching-tip');
      const tipText = document.getElementById('sim-tip-text');
      const stepBadge = document.getElementById('sim-step-badge');

      speakerRole.innerText = activeScenario.role;

      if (currentStepKey === 'start') {
        const stepData = activeScenario.startStep;
        stepBadge.innerText = '1차 대화';
        speakerLine.innerText = stepData.speakerLine;
        coachingTip.style.display = 'none';

        if (dialogueHistory.length === 0) {
          dialogueHistory.push({
            role: 'speaker',
            name: activeScenario.role,
            text: stepData.speakerLine
          });
        }

        choicesPanel.style.display = 'block';
        resultPanel.style.display = 'none';
        speechBubble.style.display = 'block';

        renderOptions(stepData.options);
      } else if (currentStepKey === 'finish') {
        stepBadge.innerText = '연습 완료 🎉';
        speakerLine.innerText = '수고하셨어요! 오늘 대화 연습을 멋지게 마쳤어요 🌿';
        choicesPanel.style.display = 'none';
        coachingTip.style.display = 'none';
        resultPanel.style.display = 'block';

        renderFinalScript();
      } else {
        const stepData = activeScenario.steps[currentStepKey];
        if (!stepData) {
          currentStepKey = 'finish';
          renderCurrentStep();
          return;
        }

        stepBadge.innerText = '2차 대화';
        speakerLine.innerText = stepData.speakerLine;

        if (stepData.coachingTip) {
          tipText.innerText = stepData.coachingTip;
          coachingTip.style.display = 'flex';
        } else {
          coachingTip.style.display = 'none';
        }

        dialogueHistory.push({
          role: 'speaker',
          name: activeScenario.role,
          text: stepData.speakerLine
        });

        choicesPanel.style.display = 'block';
        resultPanel.style.display = 'none';
        speechBubble.style.display = 'block';

        renderOptions(stepData.options);
      }

      updateSimInputPlaceholder();
    }

    function updateSimInputPlaceholder() {
      const input = document.getElementById('sim-user-text-input');
      if (!input || !activeScenario) return;
      input.value = '';

      if (activeScenario.id === 'cafe') {
        if (currentStepKey === 'start') {
          input.placeholder = '예: 아아 하나요 / 아이스 라테 한 잔이요 / 메뉴 좀 더 볼게요';
        } else if (currentStepKey === 'cafe_look') {
          input.placeholder = '예: 바닐라 라테로 할게요 / 추천 메뉴가 있나요?';
        } else {
          input.placeholder = '예: 테이크아웃이요 / 매장에서 마시고 갈게요 / 영수증 주세요';
        }
      } else if (activeScenario.id === 'hospital') {
        if (currentStepKey === 'start') {
          input.placeholder = '예: 감기 기운이 있어서 예약할게요 / 오늘 진료 되나요?';
        } else if (currentStepKey.includes('register') || currentStepKey.includes('first')) {
          input.placeholder = '예: 김하늘이고 980101 입니다';
        } else {
          input.placeholder = '예: 오후 3시로 예약할게요 / 몇 시까지 가면 될까요?';
        }
      } else if (activeScenario.id === 'salon') {
        if (currentStepKey === 'start') {
          input.placeholder = '예: 토요일 오후에 커트 예약할게요 / 펌 상담받고 싶어요';
        } else if (currentStepKey.includes('phone') || currentStepKey.includes('name')) {
          input.placeholder = '예: 박지민이고 010-1234-5678 입니다';
        } else {
          input.placeholder = '예: 2시로 부탁드려요 / 소요 시간이 얼마나 걸릴까요?';
        }
      } else if (activeScenario.id === 'parttime') {
        if (currentStepKey === 'start') {
          input.placeholder = '예: 신입 OOO입니다. 잘 부탁드립니다! / 첫날이라 긴장돼요';
        } else {
          input.placeholder = '예: 앞치마 착용하고 바로 나올게요 / 잘 배우겠습니다';
        }
      }
    }

    function renderOptions(options) {
      const grid = document.getElementById('sim-options-grid');
      grid.innerHTML = '';

      options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
          <span class="option-bullet">${idx + 1}</span>
          <span>${opt.text}</span>
        `;
        btn.onclick = () => selectOption(opt);
        grid.appendChild(btn);
      });
    }

    function selectOption(option) {
      dialogueHistory.push({
        role: 'me',
        name: '나',
        text: option.text.replace(/^[“"]|[”"]$/g, '')
      });

      currentStepKey = option.nextKey;
      renderCurrentStep();
    }

    /* DIRECT SPEECH HANDLER WITH INTENT RECOGNITION */
    function submitDirectSpeech() {
      const input = document.getElementById('sim-user-text-input');
      if (!input || !activeScenario) return;

      const rawText = input.value.trim();
      if (!rawText) {
        showToast('하고 싶은 말을 입력해 주세요 😊');
        input.focus();
        return;
      }

      // Add user speech to dialogue history
      dialogueHistory.push({
        role: 'me',
        name: '나',
        text: rawText
      });

      input.value = '';

      // Analyze user speech based on scenario & current step
      const result = analyzeUserSpeech(activeScenario.id, currentStepKey, rawText);

      if (result.matched) {
        // Known intent handled
        if (result.customResponse) {
          // Add counterpart response to transcript
          dialogueHistory.push({
            role: 'speaker',
            name: activeScenario.role,
            text: result.customResponse
          });

          // Update current speaker bubble
          const speakerLine = document.getElementById('sim-speaker-line');
          if (speakerLine) speakerLine.innerText = result.customResponse;

          if (result.tip) {
            const coachingTip = document.getElementById('sim-coaching-tip');
            const tipText = document.getElementById('sim-tip-text');
            if (coachingTip && tipText) {
              tipText.innerText = result.tip;
              coachingTip.style.display = 'flex';
            }
          }

          if (result.nextKey === 'finish') {
            currentStepKey = 'finish';
            setTimeout(() => {
              renderCurrentStep();
            }, 600);
          } else if (result.nextKey === 'stay_order') {
            // Stay at order step, giving user another chance to order or pick
            currentStepKey = 'cafe_look';
            const stepData = activeScenario.steps['cafe_look'];
            if (stepData) renderOptions(stepData.options);
            updateSimInputPlaceholder();
          } else {
            currentStepKey = result.nextKey;
            const stepData = activeScenario.steps[currentStepKey];
            if (stepData) {
              renderOptions(stepData.options);
            }
            updateSimInputPlaceholder();
          }
        } else {
          currentStepKey = result.nextKey;
          renderCurrentStep();
        }
      } else {
        // Fallback clarification question fitting the situation
        const fallbackMsg = getClarificationFallback(activeScenario.id, currentStepKey);
        
        // Add counterpart clarification to speech bubble & history
        dialogueHistory.push({
          role: 'speaker',
          name: activeScenario.role,
          text: fallbackMsg
        });

        const speakerLine = document.getElementById('sim-speaker-line');
        if (speakerLine) speakerLine.innerText = fallbackMsg;

        showToast('상대방이 한 번 더 확인을 부탁했어요 💬');
        updateSimInputPlaceholder();
      }
    }

    function analyzeUserSpeech(scenarioId, stepKey, text) {
      const cleaned = text.replace(/[\s\.\?!~,]/g, '').toLowerCase();

      if (scenarioId === 'cafe') {
        // 1. "메뉴 좀 더 볼게요" / 시간을 요청할 때
        if (cleaned.includes('더볼') || cleaned.includes('좀더') || cleaned.includes('천천히') || 
            cleaned.includes('고민') || cleaned.includes('나중에') || cleaned.includes('잠시만')) {
          return {
            matched: true,
            customResponse: '네, 천천히 보시고 말씀해 주세요.',
            tip: '메뉴를 고를 시간이 필요할 땐 이렇게 양해를 구하면 마음이 한결 편안해져요.',
            nextKey: 'stay_order'
          };
        }

        // 2. 음료 주문: "아아 하나요", "아이스 아메리카노", "라떼", "음료"
        if (cleaned.includes('아아') || cleaned.includes('아메') || cleaned.includes('라테') || 
            cleaned.includes('라떼') || cleaned.includes('커피') || cleaned.includes('음료') ||
            cleaned.includes('바닐라') || cleaned.includes('차한잔') || cleaned.includes('주문')) {
          
          let responseText = '네, 아이스 아메리카노 한 잔이요. 매장에서 드시나요, 가져가시나요?';
          if (cleaned.includes('라테') || cleaned.includes('라떼')) {
            responseText = '네, 아이스 라테 한 잔이요. 매장에서 드시나요, 가져가시나요?';
          } else if (cleaned.includes('바닐라')) {
            responseText = '네, 바닐라 라테 한 잔이요. 매장에서 드시나요, 가져가시나요?';
          }

          return {
            matched: true,
            customResponse: responseText,
            tip: '음료와 수량을 함께 말하면 주문 내용을 한 번에 전달할 수 있어요.',
            nextKey: 'cafe_latte'
          };
        }

        // 3. 포장 / 매장 이용 선택 (2차 대화)
        if (cleaned.includes('포장') || cleaned.includes('테이크') || cleaned.includes('가져') || cleaned.includes('싸가')) {
          return {
            matched: true,
            customResponse: '네, 포장(테이크아웃)으로 준비해 드릴게요. 결제 도와드리겠습니다. 카드 앞쪽에 꽂아주세요!',
            tip: '포장 요청이 명확히 전달되었어요. 카드나 결제 수단을 편하게 준비하시면 됩니다.',
            nextKey: 'finish'
          };
        }

        if (cleaned.includes('매장') || cleaned.includes('먹고') || cleaned.includes('마시고') || cleaned.includes('안에서')) {
          return {
            matched: true,
            customResponse: '네, 매장용 머그잔에 준비해 드릴게요. 편하신 자리에 앉아 계시면 진동벨로 알려드릴게요!',
            tip: '매장 이용이 확인되었어요. 차분하게 대답하고 편한 자리를 잡으시면 됩니다.',
            nextKey: 'finish'
          };
        }

        if (cleaned.includes('카드') || cleaned.includes('영수증') || cleaned.includes('감사') || cleaned.includes('네')) {
          return {
            matched: true,
            customResponse: '네, 결제 완료되었습니다. 잠시만 기다려주시면 맛있게 만들어 드릴게요!',
            nextKey: 'finish'
          };
        }
      }

      if (scenarioId === 'hospital') {
        if (stepKey === 'start') {
          if (cleaned.includes('감기') || cleaned.includes('기침') || cleaned.includes('열') || cleaned.includes('아파') || cleaned.includes('진료')) {
            return {
              matched: true,
              customResponse: '네, 감기 증상이시군요. 오늘 오후 3시와 4시 30분에 예약 가능한데, 언제가 더 편하신가요?',
              tip: '증상(감기, 통증 등)과 예약 목적을 첫마디에 말하면 알맞은 시간대를 빠르게 안내받을 수 있어요.',
              nextKey: 'hosp_cold'
            };
          }
          if (cleaned.includes('시간') || cleaned.includes('오후') || cleaned.includes('언제') || cleaned.includes('문의')) {
            return {
              matched: true,
              customResponse: '네, 오늘 오후 진료 현황 확인해 드릴게요. 혹시 기존에 방문하신 적이 있으신가요?',
              tip: '원하는 시간대를 먼저 물어보면 통화가 길어지지 않아 부담이 적어요.',
              nextKey: 'hosp_time'
            };
          }
          if (cleaned.includes('초진') || cleaned.includes('처음') || cleaned.includes('예약없이') || cleaned.includes('그냥')) {
            return {
              matched: true,
              customResponse: '네, 예약 없이 바로 오셔도 진료 가능합니다! 다만 대기 시간이 20분 정도 발생할 수 있는데 괜찮으실까요?',
              tip: '초진 여부와 대기 가능성을 미리 물어보면 현장에서 당황하지 않고 편안하게 방문할 수 있어요.',
              nextKey: 'hosp_walkin'
            };
          }
        } else {
          if (cleaned.includes('3시') || cleaned.includes('4시') || cleaned.includes('오후') || cleaned.includes('예약')) {
            return {
              matched: true,
              customResponse: '네, 환자분 성함과 주민등록번호 앞자리를 말씀해주시면 예약 등록 도와드리겠습니다.',
              tip: '제시된 시간 중 이동하기 여유로운 시간을 선택하면 시간에 쫓기지 않아요.',
              nextKey: 'hosp_register'
            };
          }
          if (/\d{4,6}/.test(cleaned) || cleaned.includes('김') || cleaned.includes('이') || cleaned.includes('박') || cleaned.includes('하늘')) {
            return {
              matched: true,
              customResponse: '확인되었습니다! 오늘 예약 시간 10분 전에 2층 접수처로 오셔서 성함 말씀해주시면 됩니다.',
              tip: '숫자를 또박또박 전달해 예약이 안전하게 등록되었어요.',
              nextKey: 'finish'
            };
          }
        }
      }

      if (scenarioId === 'salon') {
        if (stepKey === 'start') {
          if (cleaned.includes('커트') || cleaned.includes('자르') || cleaned.includes('토요일')) {
            return {
              matched: true,
              customResponse: '네, 이번 주 토요일 커트 확인해 드릴게요! 혹시 오후 2시나 4시 반 중에 언제가 좋으실까요?',
              tip: '원하는 시술 종류(커트/펌 등)와 요일을 함께 말하면 디자이너의 빈 시간을 바로 찾아줘요.',
              nextKey: 'salon_cut'
            };
          }
          if (cleaned.includes('펌') || cleaned.includes('파마') || cleaned.includes('염색') || cleaned.includes('상담')) {
            return {
              matched: true,
              customResponse: '네, 물론이죠! 모발 손상도와 얼굴형에 맞게 꼼꼼히 상담해 드릴게요. 내일 오후 3시 어떠세요?',
              tip: '시술을 고민 중일 때는 ‘상담 후 결정하고 싶다’고 말하면 부담 없이 전문가의 조언을 들을 수 있어요.',
              nextKey: 'salon_consult'
            };
          }
          if (cleaned.includes('조용') || cleaned.includes('편안') || cleaned.includes('디자이너')) {
            return {
              matched: true,
              customResponse: '아, 네! 차분하고 세심하게 시술해주시는 지원 실장님 배정해 드릴게요. 목요일 4시 어떠세요?',
              tip: '내가 편안함을 느끼는 분위기나 성향을 미리 조심스레 전달하면 더 안락한 시술을 받을 수 있어요.',
              nextKey: 'salon_quiet'
            };
          }
        } else {
          if (cleaned.includes('2시') || cleaned.includes('3시') || cleaned.includes('4시') || cleaned.includes('좋아') || cleaned.includes('부탁')) {
            return {
              matched: true,
              customResponse: '네! 예약 잡아드렸습니다. 확인 문자 발송을 위해 성함과 연락처 남겨주시겠어요?',
              nextKey: 'salon_name_phone'
            };
          }
          if (cleaned.includes('010') || /\d{4}/.test(cleaned) || cleaned.includes('박지민')) {
            return {
              matched: true,
              customResponse: '확인되었습니다! 예약 안내 문자를 발송해 드렸습니다. 당일 뵙겠습니다!',
              nextKey: 'finish'
            };
          }
        }
      }

      if (scenarioId === 'parttime') {
        if (stepKey === 'start') {
          if (cleaned.includes('안녕') || cleaned.includes('첫출근') || cleaned.includes('잘부탁') || cleaned.includes('신입')) {
            return {
              matched: true,
              customResponse: '반가워요! 밝게 인사해주셔서 기분이 좋네요. 먼저 사물함에 짐 두고 앞치마 챙겨 나오시면 돼요.',
              tip: '자신의 이름과 긍정적인 인사 한마디는 함께 일하는 동료들에게 큰 신뢰감을 줘요.',
              nextKey: 'part_name'
            };
          }
          if (cleaned.includes('긴장') || cleaned.includes('떨려') || cleaned.includes('열심히') || cleaned.includes('배우')) {
            return {
              matched: true,
              customResponse: '처음엔 누구나 긴장되고 낯설죠, 너무 걱정 마세요. 모르는 건 언제든 편하게 물어보시면 다 친절하게 알려줄게요.',
              tip: '긴장된다는 솔직한 표현은 오히려 인간적인 공감을 얻고, 주변 동료들이 더 배려하게 만들어요.',
              nextKey: 'part_honest'
            };
          }
          if (cleaned.includes('짐') || cleaned.includes('사물함') || cleaned.includes('라커') || cleaned.includes('유니폼') || cleaned.includes('앞치마')) {
            return {
              matched: true,
              customResponse: '네, 준비성이 좋으시네요! 안쪽 직원 휴게실 오른편에 빈 라커 이용하시면 돼요. 이름표와 앞치마도 거기 준비되어 있어요.',
              tip: '근무 준비에 필요한 실질적인 안내를 정중하게 물어보는 것은 주도적이고 깔끔한 인상을 줘요.',
              nextKey: 'part_locker'
            };
          }
        } else {
          if (cleaned.includes('네') || cleaned.includes('감사') || cleaned.includes('준비') || cleaned.includes('나올게') || cleaned.includes('질문')) {
            return {
              matched: true,
              customResponse: '좋아요! 천천히 준비해서 나오세요. 오늘 첫날 멋지게 시작해봐요!',
              nextKey: 'finish'
            };
          }
        }
      }

      return { matched: false };
    }

    function getClarificationFallback(scenarioId, stepKey) {
      if (scenarioId === 'cafe') {
        return '죄송하지만 주변 소음 때문에 잘 듣지 못했어요. ‘아메리카노’ 같은 메뉴나 ‘매장/포장’ 이용 여부를 편하게 다시 말씀해 주시겠어요? 😊';
      }
      if (scenarioId === 'hospital') {
        return '전화 연결 상태가 잠시 고르지 못했네요. 진료 예약 희망 시간이나 증상을 편하게 다시 말씀해 주시겠어요?';
      }
      if (scenarioId === 'salon') {
        return '주변 드라이기 소리 때문에 잘 못 들었어요. 원하시는 시술(커트/펌 등)이나 편하신 날짜를 다시 알려주시겠어요?';
      }
      if (scenarioId === 'parttime') {
        return '제가 매장 소리 때문에 잠시 잘 못 들었네요! 다시 한 번 편하게 말씀해 주시겠어요?';
      }
      return '다시 한 번 편하게 말씀해 주시겠어요? 😊';
    }

    function renderFinalScript() {
      const timeline = document.getElementById('sim-script-timeline');
      timeline.innerHTML = '';

      dialogueHistory.forEach(item => {
        const div = document.createElement('div');
        div.className = 'dialogue-turn';

        const isMe = item.role === 'me';
        div.innerHTML = `
          <div class="turn-role ${isMe ? 'role-me' : ''}">
            ${isMe ? '👤 나' : `🏢 ${item.name}`}
          </div>
          <div class="turn-speech ${isMe ? 'me-speech' : ''}">
            ${item.text}
          </div>
        `;
        timeline.appendChild(div);
      });
    }

    function openSavePracticeModal() {
      if (!activeScenario) return;
      if (isPracticeSavedCurrentSession) {
        showToast('이미 기록된 연습이에요 💚');
        return;
      }

      pendingSaveItem = {
        type: 'practice',
        title: activeScenario.title,
        detail: '가상 상황 사회 연습 완료'
      };

      document.getElementById('memo-modal-title').innerText = '사회 연습 기록하기';
      document.getElementById('memo-modal-subtitle').innerText = `‘${activeScenario.title}’ 연습을 완료했어요. 오늘 느낀 점을 한 줄 메모로 남겨볼까요? (선택사항)`;
      document.getElementById('memo-text-input').value = '';

      // Reset photo area for practice (photo is mainly for missions, but supported)
      removePhotoSelection();

      document.getElementById('memo-modal').classList.add('open');
    }

    function restartCurrentSimulation() {
      if (!activeScenario) return;
      currentStepKey = 'start';
      dialogueHistory = [];
      isPracticeSavedCurrentSession = false;

      const saveBtn = document.getElementById('btn-save-practice');
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerText = '🌱 오늘의 연습 기록하기';
      }

      renderCurrentStep();
    }

    function exitSimulation() {
      activeScenario = null;
      document.getElementById('sim-stage-container').style.display = 'none';
      document.getElementById('sim-list-view').style.display = 'block';
    }

    /* ==========================================================
       6. FEATURE 2: DAILY MISSIONS & SHUFFLE
       ========================================================== */
    function selectTime(timeKey) {
      selectedTime = timeKey;
      document.querySelectorAll('#time-chips .chip-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-time') === timeKey);
      });
      hideMissionAlert();
      if (selectedTime && selectedScope) {
        renderMissionRecommendations();
      }
    }

    function selectScope(scopeKey) {
      selectedScope = scopeKey;
      document.querySelectorAll('#scope-chips .chip-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-scope') === scopeKey);
      });
      hideMissionAlert();
      if (selectedTime && selectedScope) {
        renderMissionRecommendations();
      }
    }

    function applyMissionFilter() {
      const alertBox = document.getElementById('mission-alert');
      const alertText = document.getElementById('mission-alert-text');

      if (!selectedTime && !selectedScope) {
        alertText.innerText = '시간대(아침·점심·저녁)와 활동 범위를 둘 다 선택해주세요 🌿';
        alertBox.style.display = 'flex';
        return;
      }

      if (!selectedTime) {
        alertText.innerText = '활동할 시간대(아침, 점심, 저녁 중 하나)를 선택해주세요 🌅';
        alertBox.style.display = 'flex';
        return;
      }

      if (!selectedScope) {
        alertText.innerText = '활동 범위(집 안에서, 집 근처에서, 동네와 연결하기)를 골라주세요 🗺️';
        alertBox.style.display = 'flex';
        return;
      }

      hideMissionAlert();
      renderMissionRecommendations();
    }

    function hideMissionAlert() {
      document.getElementById('mission-alert').style.display = 'none';
    }

    function shuffleMissions() {
      if (!selectedTime || !selectedScope) return;
      const comboKey = `${selectedTime}_${selectedScope}`;
      const currentOffset = missionShuffleOffsets[comboKey] || 0;
      missionShuffleOffsets[comboKey] = currentOffset + 2;
      renderMissionRecommendations();
      showToast('새로운 추천 미션을 불러왔어요 ✨');
    }

    function renderMissionRecommendations() {
      if (!selectedTime || !selectedScope) return;

      const comboKey = `${selectedTime}_${selectedScope}`;
      const allMissions = MISSIONS_DB[comboKey] || [];
      const todayStr = getTodayStr();

      // Exclude missions already completed today
      const availableMissions = allMissions.filter(m => {
        return !records.some(r => r.type === 'mission' && r.missionId === m.id && r.dateStr === todayStr);
      });

      const container = document.getElementById('mission-list-container');
      const wrap = document.getElementById('mission-cards-wrap');
      container.innerHTML = '';

      if (availableMissions.length === 0) {
        container.innerHTML = `
          <div class="empty-records-notice" style="background:#FFF;">
            🎉 오늘 이 조건의 모든 미션을 멋지게 완료했어요!<br>
            다른 시간대나 활동 범위를 둘러보거나 편히 쉬어가세요 🍃
          </div>
        `;
        wrap.style.display = 'block';
        return;
      }

      // Pick 2 missions using offset rotation
      let offset = (missionShuffleOffsets[comboKey] || 0) % availableMissions.length;
      let selectedTwo = [];

      for (let i = 0; i < Math.min(2, availableMissions.length); i++) {
        selectedTwo.push(availableMissions[(offset + i) % availableMissions.length]);
      }

      selectedTwo.forEach(m => {
        const isDone = records.some(r => r.type === 'mission' && r.missionId === m.id && r.dateStr === todayStr);

        const card = document.createElement('div');
        card.className = `mission-card ${isDone ? 'completed' : ''}`;
        card.id = `mission-card-${m.id}`;

        card.innerHTML = `
          <div class="mission-tag-row">
            <span class="m-tag m-tag-time">${m.timeLabel}</span>
            <span class="m-tag m-tag-scope">${m.scopeLabel}</span>
          </div>
          <h4 class="mission-title">${m.title}</h4>
          <p class="mission-desc">${m.desc}</p>
          <div class="mission-action-row">
            <button class="btn-complete-mission ${isDone ? 'done' : ''}" 
                    id="btn-mission-${m.id}"
                    onclick="${isDone ? '' : `openSaveMissionModal('${m.id}', '${m.title}')`}">
              ${isDone ? '완료했어요 💚' : '해봤어요 ✨'}
            </button>
          </div>
        `;

        container.appendChild(card);
      });

      wrap.style.display = 'block';
    }

    function openSaveMissionModal(missionId, title) {
      const todayStr = getTodayStr();
      const already = records.some(r => r.type === 'mission' && r.missionId === missionId && r.dateStr === todayStr);
      if (already) {
        showToast('이미 오늘 기록된 미션이에요 😊');
        return;
      }

      pendingSaveItem = {
        type: 'mission',
        missionId: missionId,
        title: title,
        detail: '데일리 미션 실천 완료'
      };

      document.getElementById('memo-modal-title').innerText = '미션 완료 기록';
      document.getElementById('memo-modal-subtitle').innerText = `‘${title}’ 미션을 해보셨군요! 원하시면 한 줄 메모나 사진을 남겨볼 수 있어요. (선택사항)`;
      document.getElementById('memo-text-input').value = '';

      removePhotoSelection();

      document.getElementById('memo-modal').classList.add('open');
    }

    /* PHOTO ATTACHMENT HELPERS */
    function triggerPhotoPick() {
      const fileInput = document.getElementById('modal-photo-input');
      if (fileInput) fileInput.click();
    }

    function handlePhotoSelect(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      // Compress photo using canvas
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 800;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          selectedPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.8);

          // Show preview
          const previewBox = document.getElementById('photo-preview-box');
          const previewImg = document.getElementById('photo-preview-img');
          if (previewBox && previewImg) {
            previewImg.src = selectedPhotoDataUrl;
            previewBox.style.display = 'flex';
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function removePhotoSelection() {
      selectedPhotoDataUrl = null;
      const fileInput = document.getElementById('modal-photo-input');
      if (fileInput) fileInput.value = '';
      const previewBox = document.getElementById('photo-preview-box');
      if (previewBox) previewBox.style.display = 'none';
    }

    /* SAVE MEMO & MISSION RECORD (PREVENT RAPID MULTI-CLICKS) */
    async function closeMemoModal(confirmed) {
      const modal = document.getElementById('memo-modal');
      const saveBtn = document.getElementById('btn-modal-save');

      if (!confirmed) {
        modal.classList.remove('open');
        pendingSaveItem = null;
        removePhotoSelection();
        return;
      }

      if (!pendingSaveItem) return;

      if (saveBtn) saveBtn.disabled = true;

      const memoText = document.getElementById('memo-text-input').value.trim();
      const now = new Date();
      const dateStr = getTodayStr();
      const timeStr = formatTimeStr(now);

      // Check duplicates for mission
      if (pendingSaveItem.type === 'mission') {
        const already = records.some(r => r.type === 'mission' && r.missionId === pendingSaveItem.missionId && r.dateStr === dateStr);
        if (already) {
          showToast('이미 오늘 기록된 미션이에요 😊');
          modal.classList.remove('open');
          pendingSaveItem = null;
          if (saveBtn) saveBtn.disabled = false;
          return;
        }
      }

      const recId = 'rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);

      // Save photo to IndexedDB if selected
      let hasPhoto = false;
      if (selectedPhotoDataUrl) {
        const idbSuccess = await savePhotoToIDB(recId, selectedPhotoDataUrl);
        if (idbSuccess) {
          hasPhoto = true;
        } else {
          showToast('사진 저장소 준비 중이라 사진 없이 완료를 기록합니다.');
        }
      }

      const newRecord = {
        id: recId,
        type: pendingSaveItem.type,
        missionId: pendingSaveItem.missionId || null,
        title: pendingSaveItem.title,
        memo: memoText,
        hasPhoto: hasPhoto,
        dateStr: dateStr,
        timeStr: timeStr,
        createdAt: now.getTime()
      };

      records.unshift(newRecord);
      saveRecordsToStorage();

      modal.classList.remove('open');
      showToast('소중한 활동이 기록되었어요 🌱');

      if (pendingSaveItem.type === 'mission') {
        const btn = document.getElementById(`btn-mission-${pendingSaveItem.missionId}`);
        const card = document.getElementById(`mission-card-${pendingSaveItem.missionId}`);
        if (btn) {
          btn.className = 'btn-complete-mission done';
          btn.innerText = '완료했어요 💚';
          btn.onclick = null;
        }
        if (card) card.classList.add('completed');
      }

      if (pendingSaveItem.type === 'practice') {
        isPracticeSavedCurrentSession = true;
        const practiceSaveBtn = document.getElementById('btn-save-practice');
        if (practiceSaveBtn) {
          practiceSaveBtn.disabled = true;
          practiceSaveBtn.innerText = '기록 완료됨 💚';
        }
      }

      if (saveBtn) saveBtn.disabled = false;
      pendingSaveItem = null;
      removePhotoSelection();
    }

    /* ==========================================================
       7. FEATURE 3: FREE DIARY SYSTEM (자유 일기)
       ========================================================== */
    function openDiaryModal(diaryId, dateStr) {
      editingDiaryId = diaryId;
      const targetDate = dateStr || selectedCalendarDayStr;

      const header = document.getElementById('diary-modal-header');
      const sub = document.getElementById('diary-modal-sub');
      const titleInput = document.getElementById('diary-modal-title');
      const bodyInput = document.getElementById('diary-modal-body');

      const [y, m, d] = targetDate.split('-');
      header.innerText = diaryId ? '📖 일기 수정하기' : '📖 자유 일기 쓰기';
      sub.innerText = `${y}년 ${parseInt(m)}월 ${parseInt(d)}일의 생각과 일상을 자유롭게 적어보세요.`;

      if (diaryId) {
        const existing = diaries.find(item => item.id === diaryId);
        if (existing) {
          titleInput.value = existing.title || '';
          bodyInput.value = existing.body || '';
        }
      } else {
        titleInput.value = '';
        bodyInput.value = '';
      }

      document.getElementById('diary-modal').classList.add('open');
      bodyInput.focus();
    }

    function closeDiaryModal() {
      document.getElementById('diary-modal').classList.remove('open');
      editingDiaryId = null;
    }

    function saveDiaryEntry() {
      const titleInput = document.getElementById('diary-modal-title');
      const bodyInput = document.getElementById('diary-modal-body');

      const bodyText = bodyInput.value.trim();
      const titleText = titleInput.value.trim();

      if (!bodyText) {
        showToast('일기 본문을 작성해 주세요 ✍️');
        bodyInput.focus();
        return;
      }

      const now = new Date();
      const timeStr = formatTimeStr(now);

      if (editingDiaryId) {
        // Edit existing diary
        const existing = diaries.find(d => d.id === editingDiaryId);
        if (existing) {
          existing.title = titleText;
          existing.body = bodyText;
          existing.updatedAt = now.getTime();
        }
        showToast('일기가 수정되었습니다 🌿');
      } else {
        // Create new diary (multiple per date allowed)
        const newDiary = {
          id: 'diary_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
          dateStr: selectedCalendarDayStr,
          timeStr: timeStr,
          title: titleText,
          body: bodyText,
          createdAt: now.getTime()
        };
        diaries.unshift(newDiary);
        showToast('소중한 일기가 저장되었어요 📖');
      }

      saveDiariesToStorage();
      closeDiaryModal();
    }

    function deleteDiary(diaryId) {
      if (!confirm('이 일기를 삭제할까요?')) return;
      diaries = diaries.filter(d => d.id !== diaryId);
      saveDiariesToStorage();
      showToast('일기가 삭제되었습니다.');
    }

    /* LIGHTBOX FOR PHOTO VIEWING */
    function openLightbox(dataUrl) {
      const modal = document.getElementById('lightbox-modal');
      const img = document.getElementById('lightbox-img');
      if (modal && img) {
        img.src = dataUrl;
        modal.classList.add('open');
      }
    }

    function closeLightbox() {
      const modal = document.getElementById('lightbox-modal');
      if (modal) modal.classList.remove('open');
    }

    /* ==========================================================
       8. MIND TEMPERATURE & CALENDAR (EXCLUDING DIARIES FROM TEMP)
       ========================================================== */
    function updateMindTemperatureUI() {
      // CRITICAL: ONLY practices and missions count! Diaries are EXCLUDED.
      const activitiesOnly = records.filter(r => r.type === 'practice' || r.type === 'mission');
      const count = activitiesOnly.length;

      let temp = 36.5 + (count * 0.2);
      if (temp > 40.0) temp = 40.0;
      const tempFormatted = temp.toFixed(1) + '°C';

      const percentage = Math.min(100, Math.max(15, 15 + ((temp - 36.5) / 3.5) * 85));

      const homeTemp = document.getElementById('home-temp-text');
      const homeBar = document.getElementById('home-temp-bar');
      if (homeTemp) homeTemp.innerText = tempFormatted;
      if (homeBar) homeBar.style.width = percentage + '%';

      const gaugeVal = document.getElementById('gauge-temp-value');
      const gaugeBar = document.getElementById('gauge-bar-fill');
      const gaugeCount = document.getElementById('gauge-count-label');
      const gaugeMsg = document.getElementById('gauge-encouragement');

      if (gaugeVal) gaugeVal.innerText = tempFormatted;
      if (gaugeBar) gaugeBar.style.width = percentage + '%';
      if (gaugeCount) gaugeCount.innerText = `누적 활동 ${count}회`;

      if (gaugeMsg) {
        if (count === 0) {
          gaugeMsg.innerText = '한 걸음 떼어보는 순간 마음의 온도가 차오를 거예요.';
        } else if (count <= 2) {
          gaugeMsg.innerText = '소중한 첫 발을 내디뎠어요. 천천히 가도 괜찮아요 🌱';
        } else if (count <= 5) {
          gaugeMsg.innerText = '작은 용기들이 차곡차곡 쌓여 따스한 온기가 퍼지고 있어요 ✨';
        } else {
          gaugeMsg.innerText = '나만의 멋진 속도로 세상과 마주하고 있어요. 참 대견해요 💚';
        }
      }
    }

    /* Monthly Calendar */
    function changeMonth(delta) {
      calendarDate.setMonth(calendarDate.getMonth() + delta);
      renderCalendar();
    }

    function renderCalendar() {
      const year = calendarDate.getFullYear();
      const month = calendarDate.getMonth();

      const monthLabel = document.getElementById('cal-month-label');
      if (monthLabel) {
        monthLabel.innerText = `${year}년 ${month + 1}월`;
      }

      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const grid = document.getElementById('calendar-days-container');
      if (!grid) return;
      grid.innerHTML = '';

      const todayStr = getTodayStr();

      for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'cal-day empty';
        grid.appendChild(emptyCell);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayCell = document.createElement('div');
        dayCell.className = 'cal-day';
        dayCell.innerText = d;

        if (dayStr === todayStr) {
          dayCell.classList.add('today');
        }

        if (dayStr === selectedCalendarDayStr) {
          dayCell.classList.add('selected');
        }

        // Check if there are completed activities OR diaries on this day
        const hasActivities = records.some(r => r.dateStr === dayStr && (r.type === 'practice' || r.type === 'mission'));
        const hasDiaries = diaries.some(d => d.dateStr === dayStr);

        if (hasActivities || hasDiaries) {
          const indicatorsWrap = document.createElement('span');
          indicatorsWrap.className = 'cal-day-indicators';

          if (hasActivities) {
            const dot = document.createElement('span');
            dot.className = 'cal-day-dot';
            indicatorsWrap.appendChild(dot);
          }

          if (hasDiaries) {
            const pencil = document.createElement('span');
            pencil.className = 'cal-day-pencil';
            pencil.innerText = '✏️';
            indicatorsWrap.appendChild(pencil);
          }

          dayCell.appendChild(indicatorsWrap);
        }

        dayCell.onclick = () => {
          selectedCalendarDayStr = dayStr;
          renderCalendar();
          renderDateRecords(dayStr);
        };

        grid.appendChild(dayCell);
      }
    }

    async function renderDateRecords(dateStr) {
      const container = document.getElementById('date-records-list');
      const titleSpan = document.getElementById('selected-date-title');
      const countSpan = document.getElementById('selected-date-count');
      if (!container) return;

      const [y, m, d] = dateStr.split('-');
      if (titleSpan) {
        titleSpan.innerText = `📅 ${y}년 ${parseInt(m)}월 ${parseInt(d)}일`;
      }

      const dayRecords = records.filter(r => r.dateStr === dateStr);
      const dayDiaries = diaries.filter(d => d.dateStr === dateStr);

      const totalItems = dayRecords.length + dayDiaries.length;
      if (countSpan) {
        countSpan.innerText = `총 ${totalItems}건 (활동 ${dayRecords.length} / 일기 ${dayDiaries.length})`;
      }

      container.innerHTML = '';

      if (totalItems === 0) {
        container.innerHTML = `
          <div class="empty-records-notice">
            이 날은 푹 쉬어간 날이에요.<br>
            쉬어가는 것도 훌륭한 하루의 일부예요 🍃<br>
            <span style="font-size: 12px; color: var(--primary-green); margin-top: 6px; display: inline-block;">
              상단의 ‘+ 일기 쓰기’ 버튼으로 오늘의 생각을 자유롭게 남겨보세요.
            </span>
          </div>
        `;
        return;
      }

      // 1. Render Diaries first if any
      dayDiaries.forEach(diary => {
        const diaryEl = document.createElement('div');
        diaryEl.className = 'diary-card-item';
        diaryEl.onclick = () => openDiaryModal(diary.id, diary.dateStr);

        diaryEl.innerHTML = `
          <div class="rec-top-row">
            <span class="rec-category-badge badge-diary">자유 일기 📖</span>
            <span class="rec-time">${diary.timeStr || ''}</span>
          </div>
          ${diary.title ? `<div class="rec-title">${diary.title}</div>` : ''}
          <div class="rec-memo" style="border-left-color: #DDA15E; white-space: pre-wrap;">${diary.body}</div>
          <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px;">
            <button class="rec-delete-btn" style="color: var(--primary-green);" onclick="event.stopPropagation(); openDiaryModal('${diary.id}', '${diary.dateStr}')">수정</button>
            <button class="rec-delete-btn" onclick="event.stopPropagation(); deleteDiary('${diary.id}')">삭제</button>
          </div>
        `;

        container.appendChild(diaryEl);
      });

      // 2. Render Activities (Practices & Missions)
      for (const rec of dayRecords) {
        const isPractice = rec.type === 'practice';
        const item = document.createElement('div');
        item.className = 'record-item';

        let photoMarkup = '';
        if (rec.hasPhoto) {
          const photoUrl = await getPhotoFromIDB(rec.id);
          if (photoUrl) {
            photoMarkup = `
              <div class="rec-photo-thumb-wrap">
                <img src="${photoUrl}" class="rec-photo-thumb" alt="완료 사진" onclick="openLightbox('${photoUrl}')">
                <span class="rec-photo-hint">📷 사진 탭하여 크게보기</span>
              </div>
            `;
          }
        }

        item.innerHTML = `
          <div class="rec-top-row">
            <span class="rec-category-badge ${isPractice ? 'badge-practice' : 'badge-mission'}">
              ${isPractice ? '사회 연습' : '데일리 미션'}
            </span>
            <span class="rec-time">${rec.timeStr}</span>
          </div>
          <div class="rec-title">${rec.title}</div>
          ${rec.memo ? `<div class="rec-memo">💬 “${rec.memo}”</div>` : ''}
          ${photoMarkup}
          <button class="rec-delete-btn" onclick="deleteRecord('${rec.id}')">삭제</button>
        `;

        container.appendChild(item);
      }
    }

    async function deleteRecord(recId) {
      if (!confirm('이 활동 기록을 삭제할까요?')) return;
      records = records.filter(r => r.id !== recId);
      await deletePhotoFromIDB(recId);
      saveRecordsToStorage();
      showToast('기록이 삭제되었습니다.');
    }

    /* Sample data & Clear */
    function seedSampleData() {
      const today = getTodayStr();
      const sample = [
        {
          id: 'sample_1',
          type: 'practice',
          title: '카페에서 음료 주문하기',
          memo: '조금 떨렸지만 “아아 하나요”라고 직접 입력해 주문을 해냈다!',
          hasPhoto: false,
          dateStr: today,
          timeStr: '오전 11:20',
          createdAt: Date.now() - 3600000
        },
        {
          id: 'sample_2',
          type: 'mission',
          missionId: 'm_mh_1',
          title: '창문을 열고 잠깐 환기하기',
          memo: '선선한 바람이 들어와 기분이 한결 맑아졌다.',
          hasPhoto: false,
          dateStr: today,
          timeStr: '오전 09:10',
          createdAt: Date.now() - 7200000
        }
      ];

      const sampleDiary = {
        id: 'sample_diary_1',
        dateStr: today,
        timeStr: '오후 02:30',
        title: '오늘의 작은 발걸음',
        body: '오늘 하루는 조용히 흘러갔다. 무리하지 않고 내 속도대로 천천히 걸어가도 괜찮다는 것을 다시 느꼈다.',
        createdAt: Date.now() - 1800000
      };

      records = [...sample, ...records];
      diaries = [sampleDiary, ...diaries];

      saveRecordsToStorage();
      saveDiariesToStorage();
      showToast('체험용 샘플 데이터가 추가되었어요 ✨');
    }

    function clearAllData() {
      if (!confirm('모든 활동 기록과 일기를 초기화하시겠습니까?')) return;
      records = [];
      diaries = [];
      saveRecordsToStorage();
      saveDiariesToStorage();
      showToast('모든 기록이 초기화되었습니다.');
    }

    /* ==========================================================
       9. MODALS & TOAST
       ========================================================= */
    function openSdgsModal() {
      document.getElementById('sdgs-modal').classList.add('open');
    }

    function closeSdgsModal() {
      document.getElementById('sdgs-modal').classList.remove('open');
    }

    function showToast(msg) {
      const toast = document.getElementById('toast-msg');
      if (!toast) return;
      toast.innerText = msg;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2300);
    }

    // Initialize when DOM is ready
    window.addEventListener('DOMContentLoaded', () => {
      initApp();
    });
