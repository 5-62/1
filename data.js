// 题目数据
const mockQuestions = {
    chinese: {
        "1": [
            {
                id: "ch1_1_1",
                question: "下面哪个字是表示数字的？",
                options: ["大", "三", "好", "天"],
                correctAnswer: 1,
                explanation: "三是数字，表示3。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_2",
                question: "下面哪个是反义词？",
                options: ["大小", "好坏", "上下", "以上都是"],
                correctAnswer: 3,
                explanation: "大小、好坏、上下都是反义词。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_3",
                question: "\"日\"字的读音是？",
                options: ["rì", "yuè", "shuǐ", "huǒ"],
                correctAnswer: 0,
                explanation: "\"日\"字读作rì，意思是太阳。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_4",
                question: "下面哪个字表示颜色？",
                options: ["红", "木", "土", "石"],
                correctAnswer: 0,
                explanation: "红表示颜色，是红色。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_5",
                question: "\"春天\"是哪个季节？",
                options: ["第一个季节", "第二个季节", "第三个季节", "第四个季节"],
                correctAnswer: 0,
                explanation: "一年有四季，春天是第一个季节。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_6",
                question: "下面哪个是表示动物的字？",
                options: ["猫", "花", "树", "草"],
                correctAnswer: 0,
                explanation: "猫是动物，其他都是植物。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_7",
                question: "\"口\"字旁的字通常和什么有关？",
                options: ["手的动作", "嘴的动作或声音", "脚的动作", "眼睛的动作"],
                correctAnswer: 1,
                explanation: "\"口\"字旁的字通常和嘴的动作或声音有关，如吃、喝、叫等。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_8",
                question: "下面哪个字是左右结构？",
                options: ["明", "草", "国", "天"],
                correctAnswer: 0,
                explanation: "\"明\"是左右结构，由日和月组成。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_9",
                question: "\"水\"字的第三笔是？",
                options: ["横", "竖", "撇", "捺"],
                correctAnswer: 2,
                explanation: "\"水\"字的笔画顺序是：竖钩、横撇、撇、捺。第三笔是撇。",
                difficulty: "hard"
            },
            {
                id: "ch1_1_10",
                question: "下面哪个是量词？",
                options: ["一", "个", "好", "大"],
                correctAnswer: 1,
                explanation: "\"个\"是量词，如一个苹果。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_11",
                question: "\"木\"字可以组成哪个词？",
                options: ["树木", "水果", "石头", "天空"],
                correctAnswer: 0,
                explanation: "\"木\"字可以组成\"树木\"，表示树的意思。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_12",
                question: "\"飞\"字表示什么动作？",
                options: ["在地上走", "在水里游", "在空中移动", "站着不动"],
                correctAnswer: 2,
                explanation: "\"飞\"字表示在空中移动的动作。",
                difficulty: "easy"
            },
            {
                id: "ch1_1_13",
                question: "下面哪个字是上下结构？",
                options: ["林", "明", "草", "江"],
                correctAnswer: 2,
                explanation: "\"草\"是上下结构，由艹和早组成。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_14",
                question: "\"火\"字旁的字通常和什么有关？",
                options: ["水", "火或热", "土", "风"],
                correctAnswer: 1,
                explanation: "\"火\"字旁的字通常和火或热有关，如烧、烤、热等。",
                difficulty: "medium"
            },
            {
                id: "ch1_1_15",
                question: "\"青蛙\"是什么类动物？",
                options: ["鸟类", "鱼类", "两栖类", "昆虫类"],
                correctAnswer: 2,
                explanation: "青蛙是两栖类动物，既能在水中生活，也能在陆地生活。",
                difficulty: "hard"
            }
        ],
        "2": [
            {
                id: "ch1_2_1",
                question: "下面哪个字是形声字？",
                options: ["日", "月", "江", "水"],
                correctAnswer: 2,
                explanation: "\"江\"是形声字，左边是形旁（氵）表示与水有关，右边是声旁（工）表示读音。",
                difficulty: "hard"
            },
            {
                id: "ch1_2_2",
                question: "\"春天来了，花儿开了。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 1,
                explanation: "这句话使用了拟人手法，把春天当作人来写，说它\"来了\"。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_3",
                question: "\"木\"加一笔可以变成哪个字？",
                options: ["大", "禾", "土", "小"],
                correctAnswer: 1,
                explanation: "\"木\"字上面加一撇变成\"禾\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_4",
                question: "下面哪个是成语？",
                options: ["春夏秋冬", "花红柳绿", "金木水火", "东南西北"],
                correctAnswer: 1,
                explanation: "\"花红柳绿\"是成语，形容春天的美丽景色。",
                difficulty: "easy"
            },
            {
                id: "ch1_2_5",
                question: "\"日\"加一笔可以变成哪个字？",
                options: ["月", "目", "田", "白"],
                correctAnswer: 3,
                explanation: "\"日\"字上面加一笔变成\"白\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_6",
                question: "\"口\"加两笔可以变成哪个字？",
                options: ["日", "目", "田", "白"],
                correctAnswer: 0,
                explanation: "\"口\"字里面加一横变成\"日\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_7",
                question: "\"大\"加一笔可以变成哪个字？",
                options: ["天", "土", "小", "木"],
                correctAnswer: 0,
                explanation: "\"大\"字上面加一横变成\"天\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_8",
                question: "\"土\"加一笔可以变成哪个字？",
                options: ["大", "王", "小", "木"],
                correctAnswer: 1,
                explanation: "\"土\"字上面加一横变成\"王\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_9",
                question: "\"二\"加一笔可以变成哪个字？",
                options: ["三", "土", "小", "木"],
                correctAnswer: 0,
                explanation: "\"二\"字上面加一横变成\"三\"字。",
                difficulty: "easy"
            },
            {
                id: "ch1_2_10",
                question: "\"十\"加一笔可以变成哪个字？",
                options: ["土", "干", "千", "万"],
                correctAnswer: 1,
                explanation: "\"十\"字上面加一横变成\"干\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_11",
                question: "\"人\"加一笔可以变成哪个字？",
                options: ["大", "天", "土", "小"],
                correctAnswer: 0,
                explanation: "\"人\"字上面加一横变成\"大\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_12",
                question: "\"了\"加一笔可以变成哪个字？",
                options: ["子", "女", "土", "小"],
                correctAnswer: 0,
                explanation: "\"了\"字上面加一横变成\"子\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_13",
                question: "\"小\"加一笔可以变成哪个字？",
                options: ["少", "大", "土", "木"],
                correctAnswer: 0,
                explanation: "\"小\"字上面加一撇变成\"少\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_14",
                question: "\"目\"加一笔可以变成哪个字？",
                options: ["自", "日", "田", "白"],
                correctAnswer: 0,
                explanation: "\"目\"字上面加一撇变成\"自\"字。",
                difficulty: "medium"
            },
            {
                id: "ch1_2_15",
                question: "\"田\"加一笔可以变成哪个字？",
                options: ["由", "甲", "申", "以上都是"],
                correctAnswer: 3,
                explanation: "\"田\"字上面加一竖可以变成\"由\"、\"甲\"、\"申\"等字。",
                difficulty: "hard"
            }
        ],
        "3": [
            {
                id: "ch1_3_1",
                question: "\"春天来了，花儿开了，草儿绿了。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "排比", "夸张"],
                correctAnswer: 2,
                explanation: "这句话使用了排比手法，用结构相似的句子表达相关的意思。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_2",
                question: "\"弯弯的月亮像小船。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "排比", "夸张"],
                correctAnswer: 0,
                explanation: "这句话使用了比喻手法，把月亮比作小船。",
                difficulty: "easy"
            },
            {
                id: "ch1_3_3",
                question: "\"他的声音像打雷一样响。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 2,
                explanation: "这句话使用了夸张手法，夸大了声音的响度。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_4",
                question: "\"小鸟在树上唱歌。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 1,
                explanation: "这句话使用了拟人手法，把小鸟当作人来写，说它在唱歌。",
                difficulty: "easy"
            },
            {
                id: "ch1_3_5",
                question: "\"千山鸟飞绝，万径人踪灭。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 2,
                explanation: "这句话使用了夸张手法，夸大了环境的寂静。",
                difficulty: "hard"
            },
            {
                id: "ch1_3_6",
                question: "\"床前明月光，疑是地上霜。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 0,
                explanation: "这句话使用了比喻手法，把月光比作霜。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_7",
                question: "\"春眠不觉晓，处处闻啼鸟。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "对偶"],
                correctAnswer: 3,
                explanation: "这句话使用了对偶手法，上下句结构相似，意义相关。",
                difficulty: "hard"
            },
            {
                id: "ch1_3_8",
                question: "\"阳光像金子一样洒在地上。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 0,
                explanation: "这句话使用了比喻手法，把阳光比作金子。",
                difficulty: "easy"
            },
            {
                id: "ch1_3_9",
                question: "\"花儿向我点头，小树向我招手。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "排比"],
                correctAnswer: 1,
                explanation: "这句话使用了拟人手法，把花儿和小树当作人来写。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_10",
                question: "\"飞流直下三千尺，疑是银河落九天。\"这句话使用了什么修辞手法？",
                options: ["比喻", "拟人", "夸张", "对偶"],
                correctAnswer: 2,
                explanation: "这句话使用了夸张手法，夸大了瀑布的高度。",
                difficulty: "hard"
            },
            {
                id: "ch1_3_11",
                question: "\"红红火火\"是什么结构的词语？",
                options: ["AABB", "ABAB", "ABAC", "AABC"],
                correctAnswer: 0,
                explanation: "\"红红火火\"是AABB结构的词语。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_12",
                question: "\"自言自语\"是什么结构的词语？",
                options: ["AABB", "ABAB", "ABAC", "AABC"],
                correctAnswer: 2,
                explanation: "\"自言自语\"是ABAC结构的词语。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_13",
                question: "\"津津有味\"是什么结构的词语？",
                options: ["AABB", "ABAB", "ABAC", "AABC"],
                correctAnswer: 3,
                explanation: "\"津津有味\"是AABC结构的词语。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_14",
                question: "\"研究研究\"是什么结构的词语？",
                options: ["AABB", "ABAB", "ABAC", "AABC"],
                correctAnswer: 1,
                explanation: "\"研究研究\"是ABAB结构的词语。",
                difficulty: "medium"
            },
            {
                id: "ch1_3_15",
                question: "\"守株待兔\"这个成语出自哪里？",
                options: ["《论语》", "《孟子》", "《韩非子》", "《诗经》"],
                correctAnswer: 2,
                explanation: "\"守株待兔\"出自《韩非子·五蠹》。",
                difficulty: "hard"
            }
        ]
    },
    math: {
        "1": [
            {
                id: "ma1_1_1",
                question: "5 + 3 = ?",
                options: ["7", "8", "9", "10"],
                correctAnswer: 1,
                explanation: "5加3等于8。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_2",
                question: "10 - 4 = ?",
                options: ["5", "6", "7", "8"],
                correctAnswer: 1,
                explanation: "10减4等于6。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_3",
                question: "2 × 4 = ?",
                options: ["6", "7", "8", "9"],
                correctAnswer: 2,
                explanation: "2乘4等于8。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_4",
                question: "8 ÷ 2 = ?",
                options: ["3", "4", "5", "6"],
                correctAnswer: 1,
                explanation: "8除以2等于4。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_5",
                question: "1 + 2 + 3 + 4 = ?",
                options: ["8", "9", "10", "11"],
                correctAnswer: 2,
                explanation: "1加2加3加4等于10。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_6",
                question: "15 - 7 = ?",
                options: ["7", "8", "9", "10"],
                correctAnswer: 1,
                explanation: "15减7等于8。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_7",
                question: "3 × 5 = ?",
                options: ["12", "13", "14", "15"],
                correctAnswer: 3,
                explanation: "3乘5等于15。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_8",
                question: "12 ÷ 3 = ?",
                options: ["3", "4", "5", "6"],
                correctAnswer: 1,
                explanation: "12除以3等于4。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_9",
                question: "20 + 5 = ?",
                options: ["23", "24", "25", "26"],
                correctAnswer: 2,
                explanation: "20加5等于25。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_10",
                question: "30 - 10 = ?",
                options: ["15", "20", "25", "30"],
                correctAnswer: 1,
                explanation: "30减10等于20。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_11",
                question: "4 × 6 = ?",
                options: ["20", "22", "24", "26"],
                correctAnswer: 2,
                explanation: "4乘6等于24。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_12",
                question: "18 ÷ 3 = ?",
                options: ["5", "6", "7", "8"],
                correctAnswer: 1,
                explanation: "18除以3等于6。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_13",
                question: "5 + 5 + 5 = ?",
                options: ["10", "15", "20", "25"],
                correctAnswer: 1,
                explanation: "5加5加5等于15。",
                difficulty: "easy"
            },
            {
                id: "ma1_1_14",
                question: "25 - 8 = ?",
                options: ["15", "16", "17", "18"],
                correctAnswer: 2,
                explanation: "25减8等于17。",
                difficulty: "medium"
            },
            {
                id: "ma1_1_15",
                question: "7 × 2 = ?",
                options: ["12", "13", "14", "15"],
                correctAnswer: 2,
                explanation: "7乘2等于14。",
                difficulty: "medium"
            }
        ],
        "2": [
            {
                id: "ma1_2_1",
                question: "15 + 25 = ?",
                options: ["35", "38", "40", "42"],
                correctAnswer: 2,
                explanation: "15加25等于40。",
                difficulty: "easy"
            },
            {
                id: "ma1_2_2",
                question: "50 - 23 = ?",
                options: ["25", "26", "27", "28"],
                correctAnswer: 2,
                explanation: "50减23等于27。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_3",
                question: "8 × 7 = ?",
                options: ["52", "54", "56", "58"],
                correctAnswer: 2,
                explanation: "8乘7等于56。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_4",
                question: "48 ÷ 6 = ?",
                options: ["6", "7", "8", "9"],
                correctAnswer: 2,
                explanation: "48除以6等于8。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_5",
                question: "100 - 45 = ?",
                options: ["50", "55", "60", "65"],
                correctAnswer: 1,
                explanation: "100减45等于55。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_6",
                question: "12 × 5 = ?",
                options: ["50", "55", "60", "65"],
                correctAnswer: 2,
                explanation: "12乘5等于60。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_7",
                question: "72 ÷ 8 = ?",
                options: ["7", "8", "9", "10"],
                correctAnswer: 2,
                explanation: "72除以8等于9。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_8",
                question: "25 + 36 = ?",
                options: ["59", "60", "61", "62"],
                correctAnswer: 2,
                explanation: "25加36等于61。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_9",
                question: "81 - 37 = ?",
                options: ["42", "43", "44", "45"],
                correctAnswer: 2,
                explanation: "81减37等于44。",
                difficulty: "hard"
            },
            {
                id: "ma1_2_10",
                question: "15 × 4 = ?",
                options: ["50", "55", "60", "65"],
                correctAnswer: 2,
                explanation: "15乘4等于60。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_11",
                question: "90 ÷ 9 = ?",
                options: ["8", "9", "10", "11"],
                correctAnswer: 2,
                explanation: "90除以9等于10。",
                difficulty: "medium"
            },
            {
                id: "ma1_2_12",
                question: "37 + 48 = ?",
                options: ["83", "84", "85", "86"],
                correctAnswer: 2,
                explanation: "37加48等于85。",
                difficulty: "hard"
            },
            {
                id: "ma1_2_13",
                question: "100 - 63 = ?",
                options: ["35", "36", "37", "38"],
                correctAnswer: 2,
                explanation: "100减63等于37。",
                difficulty: "hard"
            },
            {
                id: "ma1_2_14",
                question: "18 × 3 = ?",
                options: ["50", "52", "54", "56"],
                correctAnswer: 2,
                explanation: "18乘3等于54。",
                difficulty: "hard"
            },
            {
                id: "ma1_2_15",
                question: "64 ÷ 4 = ?",
                options: ["14", "15", "16", "17"],
                correctAnswer: 2,
                explanation: "64除以4等于16。",
                difficulty: "hard"
            }
        ],
        "3": [
            {
                id: "ma1_3_1",
                question: "25 × 4 = ?",
                options: ["90", "95", "100", "105"],
                correctAnswer: 2,
                explanation: "25乘4等于100。",
                difficulty: "medium"
            },
            {
                id: "ma1_3_2",
                question: "125 ÷ 5 = ?",
                options: ["20", "25", "30", "35"],
                correctAnswer: 1,
                explanation: "125除以5等于25。",
                difficulty: "medium"
            },
            {
                id: "ma1_3_3",
                question: "36 + 47 + 28 = ?",
                options: ["109", "110", "111", "112"],
                correctAnswer: 2,
                explanation: "36加47加28等于111。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_4",
                question: "150 - 68 = ?",
                options: ["80", "81", "82", "83"],
                correctAnswer: 2,
                explanation: "150减68等于82。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_5",
                question: "16 × 7 = ?",
                options: ["110", "112", "114", "116"],
                correctAnswer: 1,
                explanation: "16乘7等于112。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_6",
                question: "144 ÷ 12 = ?",
                options: ["10", "11", "12", "13"],
                correctAnswer: 2,
                explanation: "144除以12等于12。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_7",
                question: "45 × 3 = ?",
                options: ["130", "135", "140", "145"],
                correctAnswer: 1,
                explanation: "45乘3等于135。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_8",
                question: "180 ÷ 15 = ?",
                options: ["10", "11", "12", "13"],
                correctAnswer: 2,
                explanation: "180除以15等于12。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_9",
                question: "78 + 96 = ?",
                options: ["172", "173", "174", "175"],
                correctAnswer: 2,
                explanation: "78加96等于174。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_10",
                question: "200 - 87 = ?",
                options: ["112", "113", "114", "115"],
                correctAnswer: 2,
                explanation: "200减87等于113。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_11",
                question: "23 × 5 = ?",
                options: ["110", "115", "120", "125"],
                correctAnswer: 1,
                explanation: "23乘5等于115。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_12",
                question: "160 ÷ 8 = ?",
                options: ["18", "19", "20", "21"],
                correctAnswer: 2,
                explanation: "160除以8等于20。",
                difficulty: "medium"
            },
            {
                id: "ma1_3_13",
                question: "32 × 4 = ?",
                options: ["126", "127", "128", "129"],
                correctAnswer: 2,
                explanation: "32乘4等于128。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_14",
                question: "176 ÷ 11 = ?",
                options: ["14", "15", "16", "17"],
                correctAnswer: 2,
                explanation: "176除以11等于16。",
                difficulty: "hard"
            },
            {
                id: "ma1_3_15",
                question: "56 + 78 + 92 = ?",
                options: ["224", "225", "226", "227"],
                correctAnswer: 2,
                explanation: "56加78加92等于226。",
                difficulty: "hard"
            }
        ]
    },
    english: {
        "1": [
            {
                id: "en1_1_1",
                question: "What is the English word for '猫'?",
                options: ["Dog", "Cat", "Bird", "Fish"],
                correctAnswer: 1,
                explanation: "猫的英文是Cat。",
                difficulty: "easy"
            },
            {
                id: "en1_1_2",
                question: "What is the English word for '狗'?",
                options: ["Cat", "Dog", "Bird", "Fish"],
                correctAnswer: 1,
                explanation: "狗的英文是Dog。",
                difficulty: "easy"
            },
            {
                id: "en1_1_3",
                question: "What is the English word for '苹果'?",
                options: ["Apple", "Banana", "Orange", "Grape"],
                correctAnswer: 0,
                explanation: "苹果的英文是Apple。",
                difficulty: "easy"
            },
            {
                id: "en1_1_4",
                question: "What is the English word for '书'?",
                options: ["Pen", "Paper", "Book", "Desk"],
                correctAnswer: 2,
                explanation: "书的英文是Book。",
                difficulty: "easy"
            },
            {
                id: "en1_1_5",
                question: "What is the English word for '水'?",
                options: ["Fire", "Water", "Air", "Earth"],
                correctAnswer: 1,
                explanation: "水的英文是Water。",
                difficulty: "easy"
            },
            {
                id: "en1_1_6",
                question: "What is the English word for '太阳'?",
                options: ["Moon", "Sun", "Star", "Cloud"],
                correctAnswer: 1,
                explanation: "太阳的英文是Sun。",
                difficulty: "medium"
            },
            {
                id: "en1_1_7",
                question: "What is the English word for '月亮'?",
                options: ["Sun", "Moon", "Star", "Cloud"],
                correctAnswer: 1,
                explanation: "月亮的英文是Moon。",
                difficulty: "medium"
            },
            {
                id: "en1_1_8",
                question: "What is the English word for '红色'?",
                options: ["Red", "Blue", "Green", "Yellow"],
                correctAnswer: 0,
                explanation: "红色的英文是Red。",
                difficulty: "easy"
            },
            {
                id: "en1_1_9",
                question: "What is the English word for '蓝色'?",
                options: ["Red", "Blue", "Green", "Yellow"],
                correctAnswer: 1,
                explanation: "蓝色的英文是Blue。",
                difficulty: "easy"
            },
            {
                id: "en1_1_10",
                question: "What is the English word for '一'?",
                options: ["One", "Two", "Three", "Four"],
                correctAnswer: 0,
                explanation: "一的英文是One。",
                difficulty: "easy"
            },
            {
                id: "en1_1_11",
                question: "What is the English word for '二'?",
                options: ["One", "Two", "Three", "Four"],
                correctAnswer: 1,
                explanation: "二的英文是Two。",
                difficulty: "easy"
            },
            {
                id: "en1_1_12",
                question: "What is the English word for '三'?",
                options: ["One", "Two", "Three", "Four"],
                correctAnswer: 2,
                explanation: "三的英文是Three。",
                difficulty: "easy"
            },
            {
                id: "en1_1_13",
                question: "What is the English word for '妈妈'?",
                options: ["Father", "Mother", "Brother", "Sister"],
                correctAnswer: 1,
                explanation: "妈妈的英文是Mother。",
                difficulty: "easy"
            },
            {
                id: "en1_1_14",
                question: "What is the English word for '爸爸'?",
                options: ["Father", "Mother", "Brother", "Sister"],
                correctAnswer: 0,
                explanation: "爸爸的英文是Father。",
                difficulty: "easy"
            },
            {
                id: "en1_1_15",
                question: "What is the English word for '学校'?",
                options: ["Home", "School", "Park", "Shop"],
                correctAnswer: 1,
                explanation: "学校的英文是School。",
                difficulty: "medium"
            }
        ],
        "2": [
            {
                id: "en1_2_1",
                question: "What is the English word for '电脑'?",
                options: ["Television", "Computer", "Radio", "Phone"],
                correctAnswer: 1,
                explanation: "电脑的英文是Computer。",
                difficulty: "medium"
            },
            {
                id: "en1_2_2",
                question: "What is the English word for '电话'?",
                options: ["Television", "Computer", "Radio", "Phone"],
                correctAnswer: 3,
                explanation: "电话的英文是Phone。",
                difficulty: "medium"
            },
            {
                id: "en1_2_3",
                question: "What is the English word for '电视'?",
                options: ["Television", "Computer", "Radio", "Phone"],
                correctAnswer: 0,
                explanation: "电视的英文是Television。",
                difficulty: "medium"
            },
            {
                id: "en1_2_4",
                question: "What is the English word for '椅子'?",
                options: ["Table", "Chair", "Desk", "Bed"],
                correctAnswer: 1,
                explanation: "椅子的英文是Chair。",
                difficulty: "medium"
            },
            {
                id: "en1_2_5",
                question: "What is the English word for '桌子'?",
                options: ["Table", "Chair", "Desk", "Bed"],
                correctAnswer: 0,
                explanation: "桌子的英文是Table。",
                difficulty: "medium"
            },
            {
                id: "en1_2_6",
                question: "What is the English word for '床'?",
                options: ["Table", "Chair", "Desk", "Bed"],
                correctAnswer: 3,
                explanation: "床的英文是Bed。",
                difficulty: "medium"
            },
            {
                id: "en1_2_7",
                question: "What is the English word for '头'?",
                options: ["Head", "Hand", "Foot", "Body"],
                correctAnswer: 0,
                explanation: "头的英文是Head。",
                difficulty: "medium"
            },
            {
                id: "en1_2_8",
                question: "What is the English word for '手'?",
                options: ["Head", "Hand", "Foot", "Body"],
                correctAnswer: 1,
                explanation: "手的英文是Hand。",
                difficulty: "medium"
            },
            {
                id: "en1_2_9",
                question: "What is the English word for '脚'?",
                options: ["Head", "Hand", "Foot", "Body"],
                correctAnswer: 2,
                explanation: "脚的英文是Foot。",
                difficulty: "medium"
            },
            {
                id: "en1_2_10",
                question: "What is the English word for '眼睛'?",
                options: ["Eye", "Ear", "Nose", "Mouth"],
                correctAnswer: 0,
                explanation: "眼睛的英文是Eye。",
                difficulty: "medium"
            },
            {
                id: "en1_2_11",
                question: "What is the English word for '耳朵'?",
                options: ["Eye", "Ear", "Nose", "Mouth"],
                correctAnswer: 1,
                explanation: "耳朵的英文是Ear。",
                difficulty: "medium"
            },
            {
                id: "en1_2_12",
                question: "What is the English word for '鼻子'?",
                options: ["Eye", "Ear", "Nose", "Mouth"],
                correctAnswer: 2,
                explanation: "鼻子的英文是Nose。",
                difficulty: "medium"
            },
            {
                id: "en1_2_13",
                question: "What is the English word for '嘴巴'?",
                options: ["Eye", "Ear", "Nose", "Mouth"],
                correctAnswer: 3,
                explanation: "嘴巴的英文是Mouth。",
                difficulty: "medium"
            },
            {
                id: "en1_2_14",
                question: "What is the English word for '黄色'?",
                options: ["Red", "Blue", "Green", "Yellow"],
                correctAnswer: 3,
                explanation: "黄色的英文是Yellow。",
                difficulty: "medium"
            },
            {
                id: "en1_2_15",
                question: "What is the English word for '绿色'?",
                options: ["Red", "Blue", "Green", "Yellow"],
                correctAnswer: 2,
                explanation: "绿色的英文是Green。",
                difficulty: "medium"
            }
        ],
        "3": [
            {
                id: "en1_3_1",
                question: "What is the English word for '朋友'?",
                options: ["Friend", "Family", "Classmate", "Teacher"],
                correctAnswer: 0,
                explanation: "朋友的英文是Friend。",
                difficulty: "medium"
            },
            {
                id: "en1_3_2",
                question: "What is the English word for '家庭'?",
                options: ["Friend", "Family", "Classmate", "Teacher"],
                correctAnswer: 1,
                explanation: "家庭的英文是Family。",
                difficulty: "medium"
            },
            {
                id: "en1_3_3",
                question: "What is the English word for '同学'?",
                options: ["Friend", "Family", "Classmate", "Teacher"],
                correctAnswer: 2,
                explanation: "同学的英文是Classmate。",
                difficulty: "hard"
            },
            {
                id: "en1_3_4",
                question: "What is the English word for '老师'?",
                options: ["Friend", "Family", "Classmate", "Teacher"],
                correctAnswer: 3,
                explanation: "老师的英文是Teacher。",
                difficulty: "medium"
            },
            {
                id: "en1_3_5",
                question: "What is the English word for '医生'?",
                options: ["Doctor", "Nurse", "Teacher", "Student"],
                correctAnswer: 0,
                explanation: "医生的英文是Doctor。",
                difficulty: "hard"
            },
            {
                id: "en1_3_6",
                question: "What is the English word for '护士'?",
                options: ["Doctor", "Nurse", "Teacher", "Student"],
                correctAnswer: 1,
                explanation: "护士的英文是Nurse。",
                difficulty: "hard"
            },
            {
                id: "en1_3_7",
                question: "What is the English word for '学生'?",
                options: ["Doctor", "Nurse", "Teacher", "Student"],
                correctAnswer: 3,
                explanation: "学生的英文是Student。",
                difficulty: "medium"
            },
            {
                id: "en1_3_8",
                question: "What is the English word for '警察'?",
                options: ["Doctor", "Nurse", "Police", "Fireman"],
                correctAnswer: 2,
                explanation: "警察的英文是Police。",
                difficulty: "hard"
            },
            {
                id: "en1_3_9",
                question: "What is the English word for '消防员'?",
                options: ["Doctor", "Nurse", "Police", "Fireman"],
                correctAnswer: 3,
                explanation: "消防员的英文是Fireman。",
                difficulty: "hard"
            },
            {
                id: "en1_3_10",
                question: "What is the English word for '司机'?",
                options: ["Driver", "Cook", "Cleaner", "Worker"],
                correctAnswer: 0,
                explanation: "司机的英文是Driver。",
                difficulty: "hard"
            },
            {
                id: "en1_3_11",
                question: "What is the English word for '厨师'?",
                options: ["Driver", "Cook", "Cleaner", "Worker"],
                correctAnswer: 1,
                explanation: "厨师的英文是Cook。",
                difficulty: "hard"
            },
            {
                id: "en1_3_12",
                question: "What is the English word for '清洁工'?",
                options: ["Driver", "Cook", "Cleaner", "Worker"],
                correctAnswer: 2,
                explanation: "清洁工的英文是Cleaner。",
                difficulty: "hard"
            },
            {
                id: "en1_3_13",
                question: "What is the English word for '工人'?",
                options: ["Driver", "Cook", "Cleaner", "Worker"],
                correctAnswer: 3,
                explanation: "工人的英文是Worker。",
                difficulty: "hard"
            },
            {
                id: "en1_3_14",
                question: "What is the English word for '农民'?",
                options: ["Farmer", "Fisherman", "Hunter", "Gardener"],
                correctAnswer: 0,
                explanation: "农民的英文是Farmer。",
                difficulty: "hard"
            },
            {
                id: "en1_3_15",
                question: "What is the English word for '渔夫'?",
                options: ["Farmer", "Fisherman", "Hunter", "Gardener"],
                correctAnswer: 1,
                explanation: "渔夫的英文是Fisherman。",
                difficulty: "hard"
            }
        ]
    },
    science: {
        "1": [
            {
                id: "sc1_1_1",
                question: "水在常温下是什么状态？",
                options: ["固体", "液体", "气体", "不知道"],
                correctAnswer: 1,
                explanation: "水在常温下是液体状态。",
                difficulty: "easy"
            },
            {
                id: "sc1_1_2",
                question: "太阳是什么颜色的？",
                options: ["红色", "黄色", "白色", "黑色"],
                correctAnswer: 2,
                explanation: "太阳是白色的，但由于大气散射，我们看到的是黄色或红色。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_3",
                question: "植物需要什么才能生长？",
                options: ["阳光", "水", "土壤", "以上都是"],
                correctAnswer: 3,
                explanation: "植物需要阳光、水和土壤才能生长。",
                difficulty: "easy"
            },
            {
                id: "sc1_1_4",
                question: "天空为什么是蓝色的？",
                options: ["因为海水是蓝色的", "因为大气散射蓝光", "因为太阳是蓝色的", "因为云朵是蓝色的"],
                correctAnswer: 1,
                explanation: "天空是蓝色的是因为大气散射了太阳光中的蓝光。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_5",
                question: "彩虹有几种颜色？",
                options: ["5种", "6种", "7种", "8种"],
                correctAnswer: 2,
                explanation: "彩虹有红、橙、黄、绿、蓝、靛、紫7种颜色。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_6",
                question: "青蛙是什么类动物？",
                options: ["鸟类", "鱼类", "两栖类", "昆虫类"],
                correctAnswer: 2,
                explanation: "青蛙是两栖类动物，既能在水中生活，也能在陆地生活。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_7",
                question: "蜜蜂靠什么传播花粉？",
                options: ["翅膀", "腿", "触角", "嘴巴"],
                correctAnswer: 1,
                explanation: "蜜蜂靠腿部的绒毛传播花粉。",
                difficulty: "hard"
            },
            {
                id: "sc1_1_8",
                question: "地球是什么形状的？",
                options: ["正方形", "圆形", "椭圆形", "三角形"],
                correctAnswer: 2,
                explanation: "地球是一个略扁的椭圆形球体。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_9",
                question: "空气是由什么组成的？",
                options: ["只有氧气", "只有氮气", "氧气和氮气", "不知道"],
                correctAnswer: 2,
                explanation: "空气主要由氧气和氮气组成。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_10",
                question: "磁铁能吸引什么？",
                options: ["木头", "塑料", "铁", "纸"],
                correctAnswer: 2,
                explanation: "磁铁能吸引铁等磁性物质。",
                difficulty: "easy"
            },
            {
                id: "sc1_1_11",
                question: "声音在什么中传播最快？",
                options: ["空气", "水", "固体", "真空"],
                correctAnswer: 2,
                explanation: "声音在固体中传播最快。",
                difficulty: "hard"
            },
            {
                id: "sc1_1_12",
                question: "光在什么中传播最快？",
                options: ["空气", "水", "玻璃", "真空"],
                correctAnswer: 3,
                explanation: "光在真空中传播最快。",
                difficulty: "hard"
            },
            {
                id: "sc1_1_13",
                question: "植物的哪个部分吸收阳光？",
                options: ["根", "茎", "叶", "花"],
                correctAnswer: 2,
                explanation: "植物的叶子吸收阳光进行光合作用。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_14",
                question: "动物的哪个部分用来呼吸？",
                options: ["鼻子", "嘴巴", "肺", "以上都是"],
                correctAnswer: 3,
                explanation: "动物可以通过鼻子、嘴巴和肺进行呼吸。",
                difficulty: "medium"
            },
            {
                id: "sc1_1_15",
                question: "水的化学式是什么？",
                options: ["H2O", "CO2", "O2", "N2"],
                correctAnswer: 0,
                explanation: "水的化学式是H2O，表示由2个氢原子和1个氧原子组成。",
                difficulty: "hard"
            }
        ],
        "2": [
            {
                id: "sc1_2_1",
                question: "什么是光合作用？",
                options: ["植物吸收水分的过程", "植物吸收阳光制造养分的过程", "植物开花的过程", "植物结果的过程"],
                correctAnswer: 1,
                explanation: "光合作用是植物吸收阳光、二氧化碳和水，制造养分并释放氧气的过程。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_2",
                question: "什么是食物链？",
                options: ["动物吃植物的链条", "植物吃动物的链条", "生物之间吃与被吃的关系", "生物之间的合作关系"],
                correctAnswer: 2,
                explanation: "食物链是生物之间吃与被吃的关系，如草→羊→狼。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_3",
                question: "什么是生态系统？",
                options: ["只有植物的系统", "只有动物的系统", "生物和环境相互作用的系统", "只有人类的系统"],
                correctAnswer: 2,
                explanation: "生态系统是生物和环境相互作用、相互影响的系统。",
                difficulty: "hard"
            },
            {
                id: "sc1_2_4",
                question: "什么是气候变化？",
                options: ["天气的变化", "季节的变化", "长期的天气模式变化", "一天内的温度变化"],
                correctAnswer: 2,
                explanation: "气候变化是指长期的天气模式变化，如全球变暖。",
                difficulty: "hard"
            },
            {
                id: "sc1_2_5",
                question: "什么是可再生能源？",
                options: ["用不完的能源", "可以再生的能源", "太阳能、风能等清洁能源", "以上都是"],
                correctAnswer: 3,
                explanation: "可再生能源是指太阳能、风能、水能等可以再生、用不完的清洁能源。",
                difficulty: "hard"
            },
            {
                id: "sc1_2_6",
                question: "什么是污染？",
                options: ["环境变得不干净", "空气变得不好", "水变得不干净", "以上都是"],
                correctAnswer: 3,
                explanation: "污染是指环境（空气、水、土壤等）变得不干净、不卫生。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_7",
                question: "什么是保护动物？",
                options: ["保护所有动物", "保护珍稀动物", "保护对人类有益的动物", "以上都是"],
                correctAnswer: 3,
                explanation: "保护动物是指保护所有动物，特别是珍稀、濒危的动物。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_8",
                question: "什么是节约用水？",
                options: ["少喝水", "不浪费水", "循环利用水", "B和C"],
                correctAnswer: 3,
                explanation: "节约用水是指不浪费水，循环利用水资源。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_9",
                question: "什么是垃圾分类？",
                options: ["把垃圾分开", "把不同类型的垃圾分开回收", "把垃圾扔到不同的地方", "不知道"],
                correctAnswer: 1,
                explanation: "垃圾分类是指把不同类型的垃圾分开，便于回收和处理。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_10",
                question: "什么是环保？",
                options: ["保护环境", "保护动物", "保护植物", "以上都是"],
                correctAnswer: 3,
                explanation: "环保是指保护环境、动物和植物，维护生态平衡。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_11",
                question: "什么是温室效应？",
                options: ["房间里变暖", "地球表面温度升高", "植物生长更好", "不知道"],
                correctAnswer: 1,
                explanation: "温室效应是指大气中的二氧化碳等气体吸收热量，导致地球表面温度升高的现象。",
                difficulty: "hard"
            },
            {
                id: "sc1_2_12",
                question: "什么是酸雨？",
                options: ["酸性的雨", "污染的雨", "对环境有害的雨", "以上都是"],
                correctAnswer: 3,
                explanation: "酸雨是指含有酸性物质的雨，主要是由空气污染造成的，对环境有害。",
                difficulty: "hard"
            },
            {
                id: "sc1_2_13",
                question: "什么是森林砍伐？",
                options: ["砍树", "破坏森林", "为了农业或建筑而砍伐森林", "以上都是"],
                correctAnswer: 3,
                explanation: "森林砍伐是指为了农业、建筑等目的而大量砍伐树木，破坏森林。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_14",
                question: "什么是水资源？",
                options: ["海水", "淡水", "地下水", "以上都是"],
                correctAnswer: 3,
                explanation: "水资源包括海水、淡水、地下水等所有的水。",
                difficulty: "medium"
            },
            {
                id: "sc1_2_15",
                question: "什么是土壤污染？",
                options: ["土壤变得不干净", "土壤中的有害物质过多", "土壤无法种植植物", "以上都是"],
                correctAnswer: 3,
                explanation: "土壤污染是指土壤中的有害物质过多，导致土壤变得不干净，无法种植植物。",
                difficulty: "hard"
            }
        ],
        "3": [
            {
                id: "sc1_3_1",
                question: "什么是生物多样性？",
                options: ["只有动物的多样性", "只有植物的多样性", "所有生物的多样性", "只有人类的多样性"],
                correctAnswer: 2,
                explanation: "生物多样性是指地球上所有生物（动物、植物、微生物）的多样性。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_2",
                question: "什么是生态平衡？",
                options: ["生态系统中的生物数量相等", "生态系统中的生物和环境保持相对稳定", "生态系统中只有一种生物", "不知道"],
                correctAnswer: 1,
                explanation: "生态平衡是指生态系统中的生物和环境保持相对稳定的状态。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_3",
                question: "什么是生物入侵？",
                options: ["外国生物来到本地", "外来生物影响本地生态", "有害生物进入", "以上都是"],
                correctAnswer: 3,
                explanation: "生物入侵是指外来生物进入本地生态系统，影响本地生物的生存。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_4",
                question: "什么是濒危物种？",
                options: ["数量很少的物种", "即将灭绝的物种", "需要保护的物种", "以上都是"],
                correctAnswer: 3,
                explanation: "濒危物种是指数量很少、即将灭绝、需要保护的物种。",
                difficulty: "medium"
            },
            {
                id: "sc1_3_5",
                question: "什么是自然保护区？",
                options: ["保护自然的区域", "保护动物的区域", "保护植物的区域", "以上都是"],
                correctAnswer: 3,
                explanation: "自然保护区是指为了保护自然环境、动物和植物而设立的区域。",
                difficulty: "medium"
            },
            {
                id: "sc1_3_6",
                question: "什么是可持续发展？",
                options: ["满足当代人的需求", "不损害后代人满足需求的能力", "保护环境", "以上都是"],
                correctAnswer: 3,
                explanation: "可持续发展是指既满足当代人的需求，又不损害后代人满足需求的能力的发展方式。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_7",
                question: "什么是碳足迹？",
                options: ["碳的脚印", "个人或组织排放的二氧化碳量", "煤炭的痕迹", "不知道"],
                correctAnswer: 1,
                explanation: "碳足迹是指个人、组织或产品在生命周期中排放的二氧化碳量。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_8",
                question: "什么是绿色能源？",
                options: ["绿色的能源", "环保的能源", "可再生能源", "B和C"],
                correctAnswer: 3,
                explanation: "绿色能源是指环保、可再生的能源，如太阳能、风能等。",
                difficulty: "medium"
            },
            {
                id: "sc1_3_9",
                question: "什么是循环经济？",
                options: ["资源循环利用", "减少浪费", "保护环境", "以上都是"],
                correctAnswer: 3,
                explanation: "循环经济是指资源循环利用、减少浪费、保护环境的经济模式。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_10",
                question: "什么是清洁生产？",
                options: ["生产干净的产品", "减少污染的生产方式", "使用清洁能源生产", "以上都是"],
                correctAnswer: 3,
                explanation: "清洁生产是指减少污染、使用清洁能源、生产环保产品的生产方式。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_11",
                question: "什么是环境影响评价？",
                options: ["评价环境的好坏", "评价人类活动对环境的影响", "评价动物的影响", "不知道"],
                correctAnswer: 1,
                explanation: "环境影响评价是指评价人类活动（如建设项目）对环境可能造成的影响。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_12",
                question: "什么是生物修复？",
                options: ["修复生物", "利用生物修复环境", "修复生态系统", "以上都是"],
                correctAnswer: 3,
                explanation: "生物修复是指利用生物（如植物、微生物）修复被污染的环境，恢复生态系统。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_13",
                question: "什么是生态农业？",
                options: ["不使用农药的农业", "保护环境的农业", "可持续的农业", "以上都是"],
                correctAnswer: 3,
                explanation: "生态农业是指不使用或少使用农药、保护环境、可持续发展的农业方式。",
                difficulty: "hard"
            },
            {
                id: "sc1_3_14",
                question: "什么是绿色消费？",
                options: ["购买绿色的产品", "环保的消费方式", "减少浪费的消费", "B和C"],
                correctAnswer: 3,
                explanation: "绿色消费是指环保、减少浪费的消费方式。",
                difficulty: "medium"
            },
            {
                id: "sc1_3_15",
                question: "什么是环保意识？",
                options: ["保护环境的意识", "节约资源的意识", "减少污染的意识", "以上都是"],
                correctAnswer: 3,
                explanation: "环保意识是指保护环境、节约资源、减少污染的意识。",
                difficulty: "medium"
            }
        ]
    }
};

// 任务数据
const tasksData = {
    daily: [
        {
            id: "daily_1",
            title: "每日签到",
            description: "每天登录应用，养成好习惯",
            points: 5,
            icon: "fa-calendar-check-o",
            color: "bg-blue-500"
        },
        {
            id: "daily_2",
            title: "阅读时间",
            description: "每天阅读15分钟",
            points: 10,
            icon: "fa-book",
            color: "bg-green-500"
        },
        {
            id: "daily_3",
            title: "完成作业",
            description: "完成今天的学习任务",
            points: 15,
            icon: "fa-pencil",
            color: "bg-yellow-500"
        },
        {
            id: "daily_4",
            title: "运动锻炼",
            description: "进行30分钟的体育锻炼",
            points: 10,
            icon: "fa-running",
            color: "bg-red-500"
        },
        {
            id: "daily_5",
            title: "帮助他人",
            description: "今天帮助了别人吗？",
            points: 10,
            icon: "fa-handshake-o",
            color: "bg-purple-500"
        }
    ],
    learning: [
        {
            id: "learning_1",
            title: "语文练习",
            description: "完成一次语文知识测验",
            points: 20,
            icon: "fa-book",
            color: "bg-red-500"
        },
        {
            id: "learning_2",
            title: "数学练习",
            description: "完成一次数学知识测验",
            points: 20,
            icon: "fa-calculator",
            color: "bg-blue-500"
        },
        {
            id: "learning_3",
            title: "英语练习",
            description: "完成一次英语知识测验",
            points: 20,
            icon: "fa-language",
            color: "bg-green-500"
        },
        {
            id: "learning_4",
            title: "科学探索",
            description: "完成一次科学知识测验",
            points: 20,
            icon: "fa-flask",
            color: "bg-yellow-500"
        },
        {
            id: "learning_5",
            title: "记忆训练",
            description: "玩一次记忆翻牌游戏",
            points: 15,
            icon: "fa-gamepad",
            color: "bg-purple-500"
        }
    ],
    charity: [
        {
            id: "charity_1",
            title: "节约用水",
            description: "今天有没有节约用水？",
            points: 10,
            icon: "fa-tint",
            color: "bg-blue-400"
        },
        {
            id: "charity_2",
            title: "垃圾分类",
            description: "今天有没有进行垃圾分类？",
            points: 10,
            icon: "fa-recycle",
            color: "bg-green-400"
        },
        {
            id: "charity_3",
            title: "保护环境",
            description: "今天有没有保护环境的行为？",
            points: 10,
            icon: "fa-leaf",
            color: "bg-green-600"
        },
        {
            id: "charity_4",
            title: "种植绿植",
            description: "种植一棵小植物或照顾现有植物",
            points: 20,
            icon: "fa-tree",
            color: "bg-green-500"
        },
        {
            id: "charity_5",
            title: "公益宣传",
            description: "向家人朋友宣传环保知识",
            points: 15,
            icon: "fa-bullhorn",
            color: "bg-orange-500"
        }
    ]
};

// 成就数据
const achievementsData = [
    {
        id: "achievement_1",
        title: "学习达人",
        description: "完成10次知识测验",
        icon: "fa-graduation-cap",
        color: "bg-blue-500",
        requirement: 10,
        type: "quiz_completed"
    },
    {
        id: "achievement_2",
        title: "游戏高手",
        description: "记忆翻牌游戏得分达到1000分",
        icon: "fa-gamepad",
        color: "bg-purple-500",
        requirement: 1000,
        type: "game_score"
    },
    {
        id: "achievement_3",
        title: "任务达人",
        description: "完成50个任务",
        icon: "fa-tasks",
        color: "bg-green-500",
        requirement: 50,
        type: "tasks_completed"
    },
    {
        id: "achievement_4",
        title: "连续登录",
        description: "连续登录7天",
        icon: "fa-calendar-check-o",
        color: "bg-yellow-500",
        requirement: 7,
        type: "login_streak"
    },
    {
        id: "achievement_5",
        title: "环保先锋",
        description: "完成20次公益任务",
        icon: "fa-leaf",
        color: "bg-green-600",
        requirement: 20,
        type: "charity_tasks"
    }
];

// 导出数据
window.AppData = {
    mockQuestions,
    tasksData,
    achievementsData
};