# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
META = dict(repo="structure_first_drawing_lab_01", series="구조 먼저 그리기 연구실 01 · 옷장 편", short="옷장 편", h1="구조 분해 — 완성된 옷에서 당기는 곳을 찾는다",
 desc="완성 그림 6장에서 옷이 걸린 자리와 주름의 방향을 찾아 겹쳐 보고, 그 구조를 문장으로 옮겨 다시 만듭니다.",
 lead="주름은 아무 데나 생기지 않습니다. 옷이 몸에 걸리거나 눌린 자리에서 시작합니다. 완성 그림에서 그 자리를 먼저 찾고, 거기서 나온 선을 따라가 봅니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 빨간 점에서 시작해 주황 선은 당겨진 주름, 파란 선은 늘어지거나 모인 주름입니다. 자주 점선은 그림에 없어서 새로 더할 주름입니다.",
 note="주름을 모두 옮기지 않고 큰 흐름만 골랐습니다. 점과 선은 그림을 보고 직접 짚은 자리입니다.",
 key=[("con","걸리거나 눌린 자리"),("ten","당겨진 주름"),("fold","늘어지거나 모인 주름"),("add","새로 더할 주름"),("sh","그림자"),("sun","빛의 방향"),("out","옷과 몸의 겉선")],
 guide_en="It is a clothing fold map: gray = garment and body outline, gray oval = head, red dots = where the cloth is caught or pressed, orange = tension folds, blue = hanging or gathered folds, magenta dashes = folds that must also be drawn, gray areas = shadows, yellow arrow = light or movement direction.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 주름의 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
def dots(*p): return [("dot",q,"con",9) for q in p]
def T(*d): return [("path",q,"ten",5) for q in d]
def FO(*d): return [("path",q,"fold",5) for q in d]
def O(*d): return [("path",q,"out",3) for q in d]
def cnt(s): return [("걸리거나 눌린 자리",f"{sum(1 for x in s if x[0]=='dot')}곳",""),("당겨진 주름",f"{sum(1 for x in s if x[0]=='path' and x[2]=='ten')}줄",""),("늘어지거나 모인 주름",f"{sum(1 for x in s if x[0]=='path' and x[2]=='fold')}줄","고른 큰 흐름만 셌습니다.")]
c1=[("ell",316,170,78,108)]+O("M160,695 L140,800 L138,895 M412,698 L440,780 L442,895")+O("M255,318 C200,325 175,360 165,410 L125,478 L185,492","M480,508 L495,400 C490,350 455,325 385,318 M480,508 L420,478","M255,318 C270,350 290,368 315,366 C345,362 368,345 372,322","M188,612 L160,695 Q285,735 412,698 L388,640","M185,508 Q160,520 165,545 L285,598 L375,630 Q405,620 415,580 L440,480 M185,508 L290,532 L345,540 M125,480 L118,600 Q200,615 285,600")+T("M470,385 L440,440","M445,372 L400,425","M222,385 L198,402")+FO("M252,500 L272,524","M272,488 L286,532","M212,615 L245,655","M196,640 L222,680","M385,650 Q330,670 290,692")+dots((205,512),(300,536),(380,535),(230,608),(372,632))
c1g=c1+[("path",q,"add",5,"12 9") for q in ("M205,335 Q250,420 285,500","M452,338 Q400,420 345,505","M190,360 Q215,430 230,490","M178,470 L215,455","M425,470 L395,452","M330,650 L345,700")]
c2=[("ell",297,115,46,66)]+O("M210,425 L235,640 L245,825 M345,430 L370,640 L380,850 M270,510 L290,640 L292,830 M295,600 L330,850","M185,860 L292,850 M320,890 L376,885")+O("M205,150 L180,215 L205,290 L188,410 Q270,405 345,425 L355,475 L406,455 L403,290 L412,250 L428,180 L400,115","M258,160 Q290,200 338,160","M345,425 L345,300","M205,150 L205,45 L340,8 M400,115 L395,40 L360,12 M352,150 L352,60")+T("M238,165 L212,250","M350,170 L380,295","M405,255 L382,292")+FO("M252,185 C245,265 290,245 340,165","M242,190 C232,335 268,325 345,172","M234,215 C222,420 272,360 347,190","M312,310 L290,398")+dots((235,152),(352,150),(205,150),(400,115))
c2g=[(t,a[0].replace("L188,410 Q270,405 345,425","L183,455 Q270,475 345,472").replace("M345,425 L345,300","M345,472 L345,300"),*a[1:]) if t=="path" else (t,*a) for t,*a in c2]
c3=[("ell",335,115,42,62)]+O("M300,190 L285,315 M380,240 L385,315","M285,200 L240,330 L215,480 M385,335 L445,355","M155,770 L235,840 M425,840 L518,828 M200,740 L185,790 M430,745 L440,800")+O("M300,315 L385,315 L385,340 L300,340Z","M300,340 L150,580 L68,628 L130,712 L205,735 L260,765 Q360,780 460,745 L455,700 L400,480 L385,340","M300,345 L290,560 L255,700 Q350,765 458,712")+T("M310,350 L312,470","M335,350 Q345,560 400,690","M365,350 Q395,560 440,695","M290,365 Q230,520 110,650","M292,420 Q265,600 200,718")+FO("M260,712 Q275,735 290,718 Q310,745 330,728 Q350,752 372,732 Q395,750 415,725 Q435,735 455,712","M75,640 Q95,675 110,665 Q130,700 150,685 Q170,715 195,712")+[("line",[(230,800),(90,800)],"sun",6,"",True)]+dots((300,330),(342,330),(385,330))
c4=[("ell",262,215,66,82)]+O("M258,770 Q330,765 385,705 M345,798 Q430,790 480,730","M455,290 Q580,330 585,480 Q570,540 520,520")+O("M385,250 Q470,240 500,330 Q520,450 515,560","M385,300 Q450,330 440,520 L300,500 M240,310 Q215,380 200,470","M210,502 Q165,520 175,565 L285,650 M250,525 Q245,590 370,655 L425,650 Q505,640 512,570","M250,525 Q300,495 400,530")+T("M290,522 Q390,530 480,562","M270,545 Q300,600 380,640")+FO("M432,485 L372,508","M440,505 Q425,460 402,438","M332,535 L288,535","M336,548 L285,562","M338,558 L302,585","M288,642 Q310,655 330,645","M375,645 Q400,660 425,645")+dots((215,505),(275,520),(440,520),(505,560),(380,325))
c4g=c4+[("path",q,"add",5,"12 9") for q in ("M385,330 L350,365","M388,340 L365,390","M392,345 L395,400")]
DI=[[(470,637),(515,624),(545,640),(508,653)],[(455,565),(490,500),(482,592)],[(460,665),(500,682),(490,722),(452,702)],[(535,540),(560,505),(566,570),(545,600)],[(88,442),(130,430),(120,470),(90,482)],[(150,392),(188,420),(185,480),(152,470)]]
c5=[("ell",283,190,88,112)]+O("M80,420 L225,250 M120,435 L265,310","M440,720 L375,835 L400,890 M515,780 L405,895")+O("M205,350 Q175,430 182,560 L185,640 L142,810 L182,845 L212,780 L250,860 L385,830 L432,800 L415,650 L455,560 L415,540 L410,430 L465,345 L400,300 L232,530 Q235,420 250,340","M80,345 L25,380 L0,430 L0,490 L70,512 L182,485 M80,345 Q70,400 120,435 L200,345","M465,345 L520,365 L555,420 L568,500 L588,650 L555,770 L520,790 L435,720 L460,640 L455,560")+[("poly",p,"sh",.45) for p in DI]+T("M468,370 L455,470","M185,360 L150,440")+dots((40,495),(182,450),(575,650),(455,555),(440,718))
c6=[("ell",290,205,88,135)]+O("M175,755 L120,895 M440,785 L462,895")+O("M130,400 Q95,500 25,880 M165,420 L155,735 Q200,760 260,745 Q380,740 470,792 Q492,760 470,700 L455,640","M420,258 Q385,300 400,400 Q410,520 462,640 Q560,600 588,490 Q560,420 525,360 Q510,270 420,258","M205,350 Q290,470 390,350")+[("poly",[(112,430),(165,420),(142,700),(62,870),(30,870),(98,480)],"sh",.35),("poly",[(250,470),(285,440),(255,560),(205,690),(180,690),(215,570)],"sh",.3)]+T("M425,430 Q455,470 520,580","M440,410 Q500,470 580,500")+FO("M355,440 Q340,520 350,600","M300,700 Q345,680 345,620","M185,715 Q215,735 250,720","M380,720 Q420,735 455,765")+[("line",[(575,40),(455,210)],"sun",8,"",True)]+dots((588,492),(420,262),(165,738),(470,785))
c6g=c6+[("path",q,"add",5,"12 9") for q in ("M200,745 L208,705","M245,742 L250,700","M295,740 L298,700","M345,742 L350,705","M400,752 L402,712")]
HT="a plain white short-sleeved t-shirt and blue jeans"
ITEMS=[
dict(id="cross",key="st01_cross",img="e6_2_retry2_fixed",name="팔짱 낀 하루 — 눌린 자리에서 주름이 시작된다",lead="두 번 고쳐 그려도 팔에 눌린 주름이 모자랐던 그림입니다. 이번에는 주름의 길을 그려 줍니다.",**{"from":("06_failure_lab.html","6부")},
 s=c1,g=c1g,n=cnt(c1)+[("새로 더할 주름","6줄","아래 구조도 파일에 자주 점선으로 넣었습니다.")],
 pr=[("걸린 자리","팔짱 낀 팔이 배와 가슴 아래를 누릅니다.","Contact: the crossed forearms press the t-shirt against the torso; the shoulders hold the cloth from above."),("주름","어깨에서 팔뚝으로 비스듬히 당겨집니다.","Folds: diagonal tension folds run from both shoulders to the crossed forearms, short gathers sit inside both armpits, loose folds hang below the arms."),("빛","왼쪽 위에서 들어옵니다.","Light: from the upper left, shadows on the lower right side of each fold.")],
 fix=("어깨에서 팔로 이어지는 비스듬한 주름이 거의 없습니다. 글로 세게 적는 방법은 앞에서 통하지 않았으니 선으로 보여 줍니다.","Long diagonal folds with soft shadows clearly run from both shoulders down to the crossed forearms, and short gathers are visible at both armpits."),
 to="주름을 더한 하루",who=HARU+", wearing "+HT+", arms crossed in front of her chest, upper body view",ref="haru_anime_base.png",why="6부에서 다음 방법으로 남겨 둔 ‘주름 방향을 그린 밑그림 첨부’를 직접 해 봅니다."),
dict(id="up",key="st01_up",img="e2_1_retry",name="팔을 든 박사 — 두 어깨에 걸린 큰 처짐",lead="헐렁한 티셔츠를 입고 팔을 들면 두 어깨 사이에 천이 그네처럼 걸립니다.",**{"from":("02_fit.html","2부")},
 s=c2,g=c2g,n=cnt(c2),
 pr=[("걸린 자리","올린 두 어깨에 천이 걸립니다.","Contact: the oversized t-shirt hangs from the two raised shoulders."),("주름","두 어깨 사이에 U자 주름이 겹겹이 처집니다.","Folds: three large U-shaped drape folds hang between the shoulders across the chest, each one lower and wider; the wide sleeves fall into V-shaped folds."),("핏","두 치수 큰 옷입니다.","Fit: about two sizes too big, dropped shoulder seams, very wide sleeves.")],
 fix=("팔을 따라 앞쪽 밑단이 올라가 허리가 드러났습니다. 밑단의 높이를 적어 줍니다.","The front hem stays at hip height and covers the waistband completely."),
 to="모아로 옮기기",who=MOA+", wearing an oversized plain white t-shirt and blue jeans, both arms raised and hands clasped above her head, full body",ref="moa_anime_base.png",why="체형이 달라져도 U자 주름이 두 어깨에서 시작하는지 봅니다."),
dict(id="skirt",key="st01_skirt",img="p4_sia_walk_skirt",name="걷는 시아 — 허리에서 밑단으로 퍼지는 선",lead="걸을 때 치마는 허리에 매달린 채 뒤로 밀립니다.",**{"from":("04_motion.html","4부")},
 s=c3,n=cnt(c3)+[("밑단이 뒤로 밀린 거리",f"허리 너비의 {(300-68)/85:.1f}배","허리 뒤쪽에서 치마 뒤 끝까지 쟀습니다.")],
 pr=[("걸린 자리","허리끈이 치마를 붙잡습니다.","Contact: the waistband holds the skirt; everything below hangs from it."),("주름","허리에서 밑단으로 부챗살처럼 퍼집니다.","Folds: long folds fan out from the waist to the hem, and the back folds curve away behind her."),("흐름","오른쪽으로 걷고 밑단은 왼쪽으로 밀립니다.","Motion: she walks toward the viewer's right, so the hem trails to the viewer's left in soft waves.")],
 fix=("검은 치마의 주름은 색이 어두워 거의 보이지 않습니다.","On the dark skirt, show the main folds with slightly lighter gray highlights so they remain readable."),
 to="모아로 옮기기",who=MOA+", wearing a long black dress with a long white frilled apron, side view walking, full body",ref="moa_anime_base.png",why="밝은 선을 더해 뒤쪽 주름까지 읽히는지 봅니다."),
dict(id="crouch",key="st01_crouch",img="e4_2_haru_crouch_backpack",name="쪼그려 앉은 하루 — 접힌 안쪽과 당겨진 바깥",lead="무릎을 굽히면 안쪽에는 주름이 모이고 바깥쪽은 팽팽해집니다.",**{"from":("04_motion.html","4부")},
 s=c4,g=c4g,n=cnt(c4)+[("새로 더할 주름","3줄","가방끈이 누르는 어깨에 더합니다.")],
 pr=[("걸린 자리","무릎, 팔꿈치, 가방끈이 천을 누릅니다.","Contact: knees, bent elbow and the backpack strap press the cloth."),("주름","무릎 뒤와 팔꿈치 안쪽에 짧은 주름이 모입니다.","Folds: short gathered folds behind the knees, inside the elbow and at the ankles; the outer thigh is smooth and tight."),("자세","발뒤꿈치까지 붙이고 쪼그려 앉습니다.","Pose: crouching in three-quarter view facing the viewer's left, forearms resting on the knees.")],
 fix=("가방끈이 어깨를 누르는데 그 둘레에 주름이 적습니다.","Short pulled folds radiate from the spot where the backpack strap presses the shoulder."),
 to="시아로 옮기기",who=SIA+", wearing a light gray hoodie, blue jeans and white sneakers, navy backpack",ref="sia_anime_base.png",why="가방끈 둘레의 짧은 주름이 새로 생기는지 봅니다."),
dict(id="shirt",key="st01_shirt",img="p3_doctor_shirt_diamond",name="셔츠 입은 박사 — 빳빳한 천의 각진 그림자",lead="빳빳한 셔츠는 부드럽게 휘지 않고 꺾입니다. 그래서 그림자가 마름모와 세모로 남습니다.",**{"from":("03_material.html","3부")},
 s=c5,n=[("각진 그림자 조각",f"{len(DI)}개","크게 보이는 것만 골랐습니다."),("가장 많이 모인 곳","팔꿈치 둘레",""),("조끼 앞판의 주름","거의 없음","소매가 없어 팔에 당겨지지 않습니다.")],
 pr=[("걸린 자리","굽힌 팔꿈치와 걷어 올린 소매 끝입니다.","Contact: bent elbows and tightly rolled cuffs hold the sleeves."),("그림자","마름모와 세모로 각지게 그립니다.","Shadows: crisp cotton creases drawn as hard-edged diamond and triangle shapes, no soft gradients."),("소재","조끼는 두껍고 매끈합니다.","Material: crisp light-blue cotton shirt, thick smooth dark vest with almost no folds.")],
 fix=("팔꿈치 둘레는 각졌는데 겨드랑이 쪽은 세로줄에 가깝습니다.","Near the armpits, use the same angular triangle shadows instead of thin vertical lines."),
 to="하루로 옮기기",who=HARU+", wearing a crisp light-blue shirt with rolled sleeves, a dark vest and a black tie, one hand behind her neck, the other in the pocket, upper body view",ref="haru_anime_base.png",why="체형이 달라져도 천의 성질이 그림자 모양으로 남는지 봅니다."),
dict(id="light",key="st01_light",img="e2_2_retry",name="햇빛 받는 시아 — 빛이 주름을 고른다",lead="같은 주름도 빛이 비스듬히 들어와야 또렷해집니다.",**{"from":("02_fit.html","2부")},
 s=c6,g=c6g,n=cnt(c6)+[("새로 더할 주름","5줄","허리 밴드 위에 더합니다."),("빛의 방향","오른쪽 위","그래서 화면 왼쪽 소매가 통째로 그늘집니다.")],
 pr=[("빛","오른쪽 위 창에서 강하게 들어옵니다.","Light: strong directional sunlight from the upper right window; the sleeve on the viewer's left is fully in shadow."),("걸린 자리","굽힌 팔꿈치와 허리 밴드입니다.","Contact: the bent elbow and the waistband hold the thick hoodie."),("주름","크고 둥근 주름만 남깁니다.","Folds: only large rounded folds, each with a soft gray-lavender shadow on its lower left side.")],
 fix=("허리 밴드 위에 천이 불룩하게 나왔지만 모인 주름은 적습니다.","The fabric blouses over the waistband with five short vertical gathers."),
 to="모아로 옮기기",who=MOA+", wearing a loose plain white hoodie and a black skirt, one hand raised to her hair beside the ear, upper body view",ref="moa_anime_base.png",why="빛의 방향과 그늘진 소매가 구조도대로 옮겨지는지 봅니다."),
]
RES = {'cross': ('=', '드디어 어깨에서 팔로 이어지는 비스듬한 주름이 나왔습니다. 뜻밖에도 문장만 넣은 A에서도 나왔습니다. 주름이 시작하는 곳과 끝나는 곳을 짚어 적고, 앞 그림을 고치는 대신 새로 그리게 한 것이 달라진 점입니다. 주름의 자리는 B가 구조도에 더 가깝습니다.'),
  'up': ('=', '두 그림 모두 두 어깨 사이에 U자 주름이 겹겹이 처졌고, 밑단도 허리띠를 덮었습니다. ‘U자 주름 세 줄’처럼 모양과 개수를 적은 문장이 잘 통했습니다.'),
  'skirt': ('A', 'A가 옆모습과 치마의 흐름을 더 잘 지켰습니다. B는 얼굴이 앞을 보고, 앞치마가 치마 전체를 덮을 만큼 넓어졌습니다. 겉선이 겹친 구조도를 앞치마로 잘못 읽은 것으로 보입니다. 대신 A의 소매는 검은색이 아니라 기준 그림의 카디건 색이 되었습니다.'),
  'crouch': ('B', '가방끈 옆의 한 점에서 짧은 주름이 퍼지는 모습이 B에 또렷하게 나왔습니다. A는 어깨에 가는 선이 여러 겹 생겨 주름보다 바느질 자국처럼 보입니다. 몸의 크기와 자리도 B가 구조도에 가깝습니다.'),
  'shirt': ('A', '두 그림 모두 소매 그림자가 마름모와 세모로 각지게 나왔습니다. 그런데 각진 그림자가 주름이 없어야 할 조끼 앞판까지 번졌고, B에서 조금 더 넓습니다. ‘조끼에는 각진 그림자를 넣지 않는다’는 문장이 필요합니다.'),
  'light': ('=', '화면 왼쪽 소매가 통째로 그늘지고, 허리 밴드 위에 짧은 주름이 모였습니다. 둘 다 요청대로입니다. 허리 주름은 B가 더 자연스럽고, 창문으로 들어오는 강한 햇빛은 배경을 단색으로 적은 탓에 둘 다 약합니다.')}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
META["found"] = ['여섯 장을 견주어 보니', '옷에서는 문장만으로도 좋은 결과가 많았습니다. 걸린 자리, 주름의 방향, 개수를 구체적으로 적은 덕분입니다. 구조도가 분명히 도운 것은 가방끈 둘레처럼 작고 정확한 자리의 주름이었습니다.', '구조도가 오히려 헷갈리게 한 그림도 있습니다. 치마처럼 겉선이 여러 겹이면 AI가 어느 옷의 선인지 잘못 읽을 수 있습니다. 이럴 때는 옷마다 색을 다르게 하거나 겉선을 빼고 주름 선만 남기는 편이 낫습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']

META["v1"] = True
