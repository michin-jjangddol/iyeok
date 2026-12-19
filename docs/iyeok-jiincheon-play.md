> Location: docs/iyeok-jiincheon-play.md

# Jiincheon Play

A small lab where you come for the trigrams and stay to play with space

iYeok Idea Archive  
Status: concept draft · 2026-12-19

*Jiincheon* (지인천) means Earth (*ji*), Human (*in*), Heaven (*cheon*) — the three axes of this lab, read from the bottom line of a trigram up.

---

## 01. I came for the trigrams and ended up touching space

I never set out to build a math classroom.

I was on iYeok drawing hexagrams, making pictures of the eight trigrams, and placing eight beads in a 3D space. As I spun the beads around and stood the game board up in three dimensions, questions I hadn't expected started to appear.

Which way should we call "forward"? What happens if we write a bead's position as numbers? If we stretch or tilt the space, what changes?

Paths that overlapped on a flat screen turned out, once I rotated the view, to pass at different heights. The same picture read completely differently depending on where I looked from.

Somewhere along the way, I was thinking about space.

A place where someone who came to look at the trigrams ends up, by playing with beads, getting a feel for directions and angles.

That is the small learning space I wanted to build.


## 02. It began with one and two

I drew a single line.

If I open a gap in the middle, does it become two? Or is it still one line with a gap in it?

iYeok's essay "One and Two" started from that question.

I decided to read the unbroken line as yang and the line broken in the middle as yin. I wrote yang as 1 and yin as 0.

With that convention, I read each figure and gave it a binary number.

Other ways of writing it are possible. What matters is knowing which convention you are reading with — and sticking to it.

Even the symbols we read without thinking had a starting point somewhere.

I'd like Jiincheon Play to be a place where you get to touch those starting points, one at a time.


## 03. Where a person stands

A person stands between heaven and earth.

The land has mountains and water in view. The person stands on a small rise, looking around.

I take the spot under that person's feet as the origin.

If we treat the Earth as a perfect sphere, "up" is the direction from the Earth's center, through where I stand, and outward. "Down" is the opposite. The plane perpendicular to that up–down direction is my horizontal plane.

On that plane, the way the person first faces is "forward," and the opposite is "back." Left and right are set at right angles to forward and back.

The slope of the hill doesn't define these directions, and neither does the top edge of your phone screen.

We set up, one by one, the references for reading directions from the place where the person stands.


## 04. From Heaven–Earth–Human to Heaven–Human–Earth

First I made the page "Heaven, Earth, Human" (*cheonjiin*).

There, front–back was the Human axis, left–right the Earth axis, and up–down the Heaven axis.

Then I made "Heaven, Human, Earth" (*cheoninji*). Front–back became the Earth axis and left–right the Human axis, while up–down stayed the Heaven axis.

The beads and the landscape stayed exactly where they were.

A visitor might stop for a moment.

"Wait — isn't this the same picture as before?"

And then it may click.

"Oh. The space hasn't changed. Only the names we use for it have."

I put the two pages side by side not to decide which naming is correct, but to let people experience that we are the ones choosing the references and names for reading the same space.

Jiincheon Play will use the following as its default:

| Math axis | Axis name | Positive (+) | Negative (−) | Trigram line |
|---|---|---|---|---|
| x | Earth axis | forward | back | bottom line |
| y | Human axis | left | right | middle line |
| z | Heaven axis | up | down | top line |

Read from the bottom line up, it goes Earth, Human, Heaven — *ji, in, cheon*. That's where the name Jiincheon Play comes from.

Read from the top line down, it goes Heaven, Human, Earth, with Human — the person — in the middle line.

In the tradition, *cheonjiin* (天地人) is a phrase that brings together heaven, earth and humankind. The coordinate mapping above takes its cue from that phrase, but it is a convention iYeok has chosen for describing space.

We will also show clearly that "the person corresponds to the middle line" and "the person stands at the origin" are two different statements.


## 05. Three choices, eight directions

Forward or back. Left or right. Up or down.

Pick one from each axis and you get eight combinations.

2 × 2 × 2 = 8.

Put one bead in each of those directions, and the eight trigrams appear: Kun, Zhen, Kan, Dui, Gen, Li, Xun, Qian.

A trigram's binary number is written from the top line down. Its coordinates are read Earth, Human, Heaven — that is, from the bottom line up.

Take Zhen. From the top it is yin, yin, yang, so it is `001₂`. Read as signs along Earth, Human, Heaven, it becomes `(+1, −1, −1)`.

That is the direction forward, right, down.

| Trigram | Binary (top line first) | Earth·Human·Heaven components |
|---|---|---|
| Kun ☷ | 000 | (−1, −1, −1) |
| Zhen ☳ | 001 | (+1, −1, −1) |
| Kan ☵ | 010 | (−1, +1, −1) |
| Dui ☱ | 011 | (+1, +1, −1) |
| Gen ☶ | 100 | (−1, −1, +1) |
| Li ☲ | 101 | (+1, −1, +1) |
| Xun ☴ | 110 | (−1, +1, +1) |
| Qian ☰ | 111 | (+1, +1, +1) |

Use these components directly as positions, and the eight beads sit on the corners of a cube. Each position vector has length √3. To turn them into directions of length 1, divide each component by √3.

So the "eight directions" here are not the eight compass points on a flat plane. Each one stands for one of the eight 3D regions that the three axes carve out.

Students tap the beads and spin the space around.

Before memorizing the trigrams, they might first get a feel for which beads are neighbors and which sit opposite each other.


## 06. Why the right hand?

While setting up the three directions, a question comes up.

Why do we use the right-hand rule? Would it be wrong to use the left hand?

We show the hand shapes next to the three axes and compare a right-handed setup with a left-handed one.

The order chosen here — forward, left, up — forms a right-handed coordinate system: the cross product of forward and left points up.

Other conventions can be used too. But once you choose the handedness of your axes, the signs of cross products and rotations have to follow it consistently.

This is where observing nature meets agreeing on how to calculate and communicate what we observe.

I'd like to go one step beyond "it's the right hand, so memorize it" — and let people feel why a shared reference is needed at all.


## 07. Turning the view vs. changing the space

You spin the phone screen with your finger.

The beads seem to move, but what actually changed is where you're looking from. The distances and angles between the beads stay the same.

Next, read the same beads against a different set of reference axes. The objects haven't moved, but their coordinate numbers can change.

Finally, stretch or tilt the beads themselves. Now the shape and the relationships really can change.

Jiincheon Play wants to set these three scenes side by side:

- Changing where you look from
- Reading the same thing with a different reference
- Transforming the thing itself

Because a rotation alone doesn't change shape, the resulting pictures can sometimes look alike. So the screen will always show what changed: the camera, the reference axes, or the object.

Students discover that "it moved" can mean several quite different things.


## 08. Joining arrows tip to tail

Draw an arrow from Kun to Zhen.

If the positions follow the table above, Kun is at `(−1, −1, −1)` and Zhen at `(+1, −1, −1)`. Subtract one from the other and the vector describing the move is `(2, 0, 0)`.

Zhen's position vector and the displacement from Kun to Zhen are not the same thing.

Keep only the direction of that move and scale it to length 1, and you get `(+1, 0, 0)` — the positive direction of the Earth axis.

Now attach one arrow's tail to the tip of another. The arrow from the very start to the final tip is the sum of the two vectors.

Stretch an arrow to twice its length; flip it to point the other way.

Addition, subtraction, scaling, normalization.

Rather than memorizing the terms first, we give names to moves you've already made with your own hands.


## 09. Finding angles and planes between two directions

Place two arrows.

How much do they point the same way?

For two vectors of length 1, the dot product is the cosine of the angle between them. It also connects to projection — shining one direction onto another.

Next, show the plane spanned by two vectors that aren't parallel.

Stand an arrow up perpendicular to that plane.

That's the cross product.

Its length is the area of the parallelogram the two vectors make, and its direction follows the handedness convention you chose. Swap the order of the vectors and the cross product flips.

Make the two vectors more and more parallel, and the plane flattens until the cross product becomes zero. At that point the cross product can no longer give you a unit normal direction.

Students move a slider and watch the plane appear and vanish.

Strange-sounding words like "dot product" and "cross product" become tools for looking at angles and planes.


## 10. Stretch, tilt, flip

Start with the cube that holds the eight trigram beads.

Stretch it along the Earth axis, then along the Human axis, then change its height along the Heaven axis.

Look together at which lengths changed, and how much the areas and volume changed.

Next, keep the height fixed and push the top sideways. The box becomes a slanted parallelepiped.

"The shape changed — so why is the volume the same?"

This is what shear feels like.

Shrink the Heaven-axis scale to 0 and the solid collapses into a flat plane. Push it into negative values and the orientation of space flips.

The table of numbers that records such a transformation is a matrix. Its determinant tells you two things: its absolute value is how much volume is scaled, and its sign tells you whether orientation flipped.

A determinant of 0 means the 3D volume has disappeared. A negative determinant does not mean the actual volume is negative.

Only after students have moved the sliders do we open up the table and the formulas.

By then, a matrix is no longer a scary grid that appears out of nowhere — it's simply a record of the change you just made.


## 11. From eight trigrams to sixty-four hexagrams

Pick one trigram.

Pick a second one, and stack them as an upper and a lower trigram.

8 × 8 = 64.

Now add the two trigrams' direction vectors as well.

Something interesting happens: different hexagrams can land at the same sum. Swap the upper and lower trigrams and the vector sum doesn't change.

Using the un-normalized ±1 components, each component of the sum of two trigram vectors is −2, 0 or +2. So the 64 combinations gather into just 27 positions.

Arriving at the same point doesn't mean being made of the same parts.

That's why we keep both arrows — and their roles as upper and lower — on screen.

We can also compare two representations: one that writes the six lines as six components, and one that adds two trigram vectors in 3D.

Some representations keep things apart; others gather different things into the same result.

On the way from eight trigrams to sixty-four hexagrams, how we represent information becomes something to learn about in its own right.


## 12. A small lab that starts with a phone

You spin the space with a finger.

You tap a bead, move a slider, and bring back the original shape.

The controls and the Back/Next buttons sit right under the picture. Explanations open only when you're curious.

Things are told apart not just by color but also by names, signs and shapes, and if motion is uncomfortable, the same ideas can be explored through still, side-by-side comparisons.

Rather than cramming a whole textbook onto a small screen, I'd like people to fully experience one question at a time.

I don't expect anyone to finish Jiincheon Play with every formula memorized.

"What convention was this picture drawn with?"

"What does this number stand for?"

"What exactly did I just change?"

If people start asking questions like these on their own, that's enough.

It's a small lab: you come in for the trigrams, end up touching space, and leave curious about how we describe the world.


## 13. What happens if we push on this space?

After exploring how to describe space, a next question may come up.

What happens if I pull on this rod?

If I press on this block, where does it deform, and by how much?

Those questions lead into force, deformation, stress — and numerical analysis.

The rest of this journey will continue in the "3D System" (3d system) document in the Shardhana Idea Archive. Building on the feel for geometry and vectors gained here, it will gradually explore the path from force and equilibrium to the ideas behind the finite element method (FEM), the applied element method (AEM) and HEM.

iYeok's Jiincheon Play is the first gate on that path.

Not a place that claims to know everything about the world, but a place to start observing it and asking questions from where you stand.

I'd like to share that beginning with you.


---

## Workshop notes

### Current status

- This is a draft education concept that grew out of iYeok's existing experiments with space.
- It does not mean the lessons described here have been built.
- Lessons will be built one at a time, starting from the existing pages: "One and Two," "Heaven, Earth, Human," "Heaven, Human, Earth," the eight trigrams and the 64 hexagrams.
- Historical concepts and iYeok's own mappings will be kept clearly apart as the content grows.
- The follow-up path into force, stress and numerical analysis is covered in Shardhana's "3D System" (3d system) document.
- Once both documents have published locations, they will link to each other.

### Title and menu

- Title: Jiincheon Play (Korean: 지인천 놀이)
- File: `docs/iyeok-jiincheon-play.md` (English first, then the Korean original)
- Entry point: add "Jiincheon Play" to the iYeok menu, below the 64 hexagrams
- Meaning of the name: Earth, Human, Heaven, matched from the bottom line up
- "Jiin-axis Play" (Earth–Human axes) could be used for an early experience covering only the two horizontal axes and the plane.

### Basic conventions for describing space

- The origin is under the person's feet.
- In the first experience, the person doesn't walk or turn around.
- x = Earth axis, y = Human axis, z = Heaven axis.
- Positive directions are forward, left, up; negative directions are back, right, down.
- Trigram codes are read from the top line; coordinate components from the bottom line.
- Keep these apart: renaming the reference axes, moving the camera, and transforming the object.
- After a transformation, the beads can serve as markers showing where each original trigram direction has moved to.

### Lesson design — the 3D teacher shows one thing at a time

The teacher in Jiincheon Play doesn't start by opening a thick textbook. It offers one small question.

"What happens if we stretch this axis to twice its length?"

It gives students time to guess, lets them try it themselves, and has them compare before and after. Then it asks something new.

"We tilted it this time — and the volume stayed the same?"

The hope is that after the explanation, students want to try the next experiment. The basic flow of each lesson:

1. Draw one question from everyday life or a scene.
2. The learner predicts the result.
3. The learner tries one key manipulation.
4. Observe the before and after, and what stays the same.
5. Open the explanation to check terms, formulas and assumptions.
6. Try a short check question or apply it to a new situation.
7. Leave a question that leads to the next exploration.

I want to leave room for discovery. Not everyone has to go at the same pace or in the same order — people can skip what they know and linger on, or replay, the scenes they're curious about.

### First build

The first lesson is "The Convention of Directions."

1. Show a person on the ground and the origin under their feet.
2. Raise the front–back, left–right and up–down directions one at a time.
3. Show each direction's yin/yang sign and its Earth·Human·Heaven / XYZ mapping.
4. Compare with the names used on the existing Heaven–Earth–Human and Heaven–Human–Earth pages.
5. Confirm that the beads haven't moved.
6. Build the eight directions from the yin/yang combinations of the three axes.
7. Leave the next question: "What if we stretch or tilt this space?"

Reuse features that overlap with existing pages, and make the questions and comparisons unique to this lesson stand out.

### Order of follow-up experiences

| Step | Topic | Key action / discovery |
|---|---|---|
| 1 | The convention of directions | Origin and axes; comparing names, signs and order |
| 2 | Position and movement | Finding a displacement as the difference of two positions |
| 3 | Adding vectors, and length | Joining arrows, scaling, normalizing |
| 4 | Angles and projection | How two directions relate to the dot product |
| 5 | Planes and normals | Cross product, area, and the order of vectors |
| 6 | Transforming space | Stretch, shear, rotate, reflect |
| 7 | Recording a transformation | Matrix, determinant, collapse and orientation |
| 8 | Reading the same thing differently | Camera vs. change of basis vs. object transform |
| 9 | Two trigrams and the 64 hexagrams | Combination, order, and information overlapping in a sum |
| Side trip | Names for direction and time | Compass directions, the Twelve Branches, the Ten Stems, the sixty-year cycle |

The actual order and amount will be adjusted after building trial versions of the first experiences and watching how people respond.

### Side trip — directions and time under other names

How are front/back and left/right different from north, south, east and west? When a person turns around, "forward" changes — but north at that spot doesn't turn with them. The two are read against different references.

This question could lead into the Twelve Earthly Branches, the Ten Heavenly Stems and the sixty-year cycle.

- Twelve names, beginning *ja, chuk, in, myo* (子丑寅卯)
- Ten names, beginning *gap, eul, byeong, jeong* (甲乙丙丁)
- The sixty-year cycle, formed as the two series pair up and repeat

We'll look at how each set of names has been used historically, and keep that clearly separate from any new space-and-time ideas iYeok tries out.

Rather than forcing eight, ten and twelve into one arrangement, I'd like to compare what people were trying to divide and record. It's a side trip to meet the thinking of different eras and places.

### Image and scene ideas

1. A person standing on a small rise, with mountains and water in view
2. A single line and a line broken in the middle, labeled with yang/yin and 1/0
3. Front–back, left–right and up–down axes appearing one by one from under the person's feet
4. Beads staying put while the Human and Earth axis names swap
5. Each trigram bead shown with its figure, binary number and direction signs
6. Right-handed and left-handed conventions side by side
7. Kun's and Zhen's position vectors, distinguished from the displacement from Kun to Zhen
8. Two arrows joined tip to tail to make a sum vector
9. Changing the angle between two vectors along with the projected length
10. The plane and normal spanned by two vectors appearing — and the plane flattening
11. A cube being stretched and sheared into a parallelepiped
12. The moment the height reaches 0, and the flip at a negative scale
13. Comparisons highlighting which one changed: the camera, the reference axes or the object
14. Two different trigram pairs arriving at the same sum position
15. A final screen where the next question appears: "What if we push on this space?"

### Screen and interaction

- Soft pastel tones and simple 3D shapes by default.
- The key object and the result of each action stand out more than the background.
- The first screen leads with a question and a scene.
- Each step focuses on one key action.
- The original state stays as faint lines for before/after comparison.
- Step indicator, Back, Next and Reset sit right under the picture.
- Length, angle, area and volume are labeled distinctly.
- Show whether values are normalized, and any display magnification.
- Convey information through names, signs and line styles, not color alone.
- Support keyboard control and reduced motion.
- Keep the learning state when the phone rotates between portrait and landscape.

### Narration notes

- Use the document's short sentences as the rhythm of the narration.
- On the web, group sentences in twos or threes where it reads better.
- Leave time to predict and try before explaining.
- Introduce technical terms after the experience.
- Often ask, "Under this condition, what changed?"
- Make sure the narration and what the viewer sees point to the same thing.
- End each chapter with a question to try in the next.

### To check and improve

- Sources for the traditional ideas of heaven–earth–human, yin–yang and the trigrams, and their history
- Consistent axis names and component order across pages
- Telling apart position vectors, displacement vectors and unit direction vectors
- How right- and left-handed systems relate to cross-product and rotation signs
- Explaining change of basis vs. transforming an object
- Matrix rows/columns and vector notation
- Order of applying transformations, and which point is the origin
- Explaining the determinant as volume scale and orientation
- The difference in information between a 6-component hexagram and a 3D sum
- Readability, touch controls and accessibility on mobile
- Whether beginners can actually predict, try and discover

### About this English edition

- iYeok is always written iYeok.
- The public name of the person behind the concept is JJDD.
- The title is Jiincheon Play; the text explains how *ji–in–cheon* maps to Earth–Human–Heaven.
- Trigram names follow the site's English edition (Kun, Zhen, Kan, Dui, Gen, Li, Xun, Qian).
- The first-person voice and the viewpoint of the observed scenes in the Korean original are kept.
- It favors natural English over word-for-word translation, without changing the meaning or making claims sound more certain than the original.
- Historical concepts are kept apart from the spatial conventions iYeok has chosen.
- Position, displacement and direction — and camera, basis and object transforms — are kept distinct.
- Terms such as dot product, cross product, normal, shear and determinant are used as fits the context.
- Ideas still being planned are not presented as built features or established science.
- Chapter numbers and the structure of the workshop notes match the Korean original.
- No features, historical explanations or scientific claims are added that aren't in the original.


---

*iYeok Idea Archive*

This document was written from JJDD's ideas and conversations, with help from Shana (GPT) and Laude (Claude).

---
<br>
<br>

# 지인천 놀이

괘를 보러 왔다가 공간을 만지는 작은 연구소

아이역 생각창고  
상태: 구상 초안 · 2026-12-19

---

## 01. 괘를 보러 왔다가 공간을 만졌다

처음부터 수학 교실을 만들려고 했던 것은 아니다.

아이역에서 괘를 뽑고, 팔괘의 그림을 만들고, 여덟 구슬을 공간에 놓아 보고 있었다. 구슬을 돌려 보고 말판을 입체로 세우다 보니, 생각하지 않았던 질문들이 생겼다.

어느 방향을 앞이라고 할까? 구슬의 자리를 숫자로 적으면 어떻게 될까? 그 공간을 늘이고 기울이면 무엇이 달라질까?

평면에서 겹쳐 보이던 길은 화면을 돌리자 서로 다른 높이로 지나갔다. 같은 그림도 보는 자리에 따라 전혀 다르게 읽혔다.

놀다 보니 공간을 생각하고 있었다.

괘를 보러 들어온 사람이 구슬을 가지고 놀다가 방향과 각도를 알아 가는 곳.

나는 그런 작은 학습 공간을 만들어 보고 싶어졌다.


## 02. 시작은 하나와 둘이었다

선을 하나 그었다.

그 가운데에 틈을 내면 둘이 되는가? 아니면 빈틈이 있는 하나인가?

아이역의 「하나와 둘」은 그런 질문에서 출발했다.

나는 우선 이어진 실선을 양으로, 가운데가 끊어진 선을 음으로 읽기로 했다. 양은 1, 음은 0으로 적었다.

그 약속으로 괘상을 읽고 이진수를 붙였다.

다른 표현을 상상할 수도 있다. 중요한 것은 내가 어떤 약속으로 그림을 읽고 있는지 알고, 그 약속을 일관되게 사용하는 일이다.

우리가 익숙하게 읽는 기호에도 출발점이 있다.

지인천 놀이는 그 출발점을 한 번씩 만져 보는 곳이었으면 좋겠다.


## 03. 사람이 서 있는 자리

하늘과 땅 사이에 한 사람이 서 있다.

산과 물이 보이는 땅이다. 사람은 작은 둔덕 위에 서서 주변을 바라본다.

나는 그 사람의 발밑을 원점으로 삼는다.

지구를 이상적인 구로 생각하면, 위는 지구 중심에서 내 자리를 지나 바깥으로 뻗는 방향이다. 아래는 그 반대다. 그 위아래 방향에 수직인 평면을 내 자리의 수평면으로 정한다.

그 평면에서 사람이 처음 바라보는 쪽을 앞으로, 반대를 뒤로 정한다. 앞뒤와 직각인 왼쪽과 오른쪽도 정한다.

산의 경사나 휴대폰 화면의 위쪽을 기준으로 삼는 것이 아니다.

사람이 서 있는 자리에서, 방향을 읽을 기준을 하나씩 세우는 것이다.


## 04. 천지인에서 천인지로

먼저 「천지인」을 만들었다.

앞뒤를 인축, 좌우를 지축, 위아래를 천축으로 불렀다.

다음에는 「천인지」를 만들었다. 앞뒤를 지축, 좌우를 인축으로 바꾸고, 위아래는 천축으로 두었다.

구슬과 풍경의 자리는 그대로 남겼다.

관객은 잠깐 멈출 수 있다.

“어? 아까와 같은 그림인데?”

그러다 알아차릴 수 있다.

“아, 공간은 그대로인데 그것을 부르는 약속이 바뀌었구나.”

두 페이지를 이어 놓은 이유는 어느 이름이 정답인지 고르기 위해서가 아니다. 같은 공간을 읽는 기준과 이름을 우리가 정하고 있다는 사실을 경험하게 하기 위해서다.

지인천 놀이에서는 다음 대응을 기본으로 사용하려 한다.

| 수학 좌표 | 축의 이름 | 양(+) 방향 | 음(−) 방향 | 대응 효 |
|---|---|---|---|---|
| x | 지축 | 앞 | 뒤 | 아래 효 |
| y | 인축 | 왼쪽 | 오른쪽 | 가운데 효 |
| z | 천축 | 위 | 아래 | 위 효 |

아래 효부터 읽으면 지·인·천이다. 그래서 이 놀이의 이름을 「지인천 놀이」로 잡았다.

위 효부터 읽으면 천·인·지이고, 사람을 뜻하는 인이 가운데 효에 놓인다.

천지인은 전통에서 하늘·땅·사람을 아우르는 말이다. 위의 좌표 대응은 그 말에서 생각을 이어 받아 아이역이 정한 공간 표현의 약속이다.

사람이 가운데 효에 대응하는 것과, 좌표 원점에 서 있는 것은 구분해서 보여 준다.


## 05. 세 번의 선택에서 여덟 방향으로

앞이나 뒤. 왼쪽이나 오른쪽. 위나 아래.

세 축에서 하나씩 선택하면 여덟 가지 조합이 생긴다.

2 × 2 × 2 = 8.

그 방향마다 구슬을 하나씩 놓으면 곤·진·감·태·간·리·손·건이 나타난다.

괘의 이진수는 위 효부터 적는다. 좌표 성분은 지·인·천, 곧 아래 효부터 읽는다.

예를 들어 진은 위에서부터 음·음·양이므로 `001₂`이다. 이를 지·인·천 방향의 부호로 읽으면 `(+1, −1, −1)`이다.

앞·오른쪽·아래를 향하는 조합이다.

| 괘 | 위 효부터 읽는 이진수 | 지·인·천 방향 성분 |
|---|---|---|
| 곤 ☷ | 000 | (−1, −1, −1) |
| 진 ☳ | 001 | (+1, −1, −1) |
| 감 ☵ | 010 | (−1, +1, −1) |
| 태 ☱ | 011 | (+1, +1, −1) |
| 간 ☶ | 100 | (−1, −1, +1) |
| 리 ☲ | 101 | (+1, −1, +1) |
| 손 ☴ | 110 | (−1, +1, +1) |
| 건 ☰ | 111 | (+1, +1, +1) |

이 성분을 그대로 위치로 쓰면 여덟 구슬은 정육면체의 꼭짓점에 놓인다. 각 위치 벡터의 길이는 √3이다. 방향의 길이를 1로 맞추려면 각 성분을 √3으로 나누면 된다.

여기서 팔방은 수평면의 여덟 방위가 아니라, 세 축이 나누는 여덟 입체 영역을 대표한다.

학생은 구슬을 누르고 공간을 돌려 본다.

팔괘를 외우기 전에, 이웃한 자리와 반대편 자리를 먼저 느낄 수도 있다.


## 06. 왜 오른손일까?

세 방향을 세우다가 질문이 생긴다.

왜 오른손 법칙을 사용할까? 왼손으로 정하면 안 될까?

손 모양과 세 축을 나란히 보여 주고, 오른손 기준과 왼손 기준을 비교해 본다.

이 글에서 정한 앞·왼쪽·위의 순서는 오른손 좌표계를 이룬다. 앞 방향과 왼쪽 방향의 외적은 위를 향한다.

다른 방향 규약도 사용할 수 있다. 다만 좌표계의 방향과 외적·회전의 부호를 함께 일관되게 다뤄야 한다.

자연을 살펴보는 일과, 살펴본 것을 계산하고 전달하는 약속을 정하는 일이 만난다.

“오른손이니까 외운다”에서 한 걸음 더 나아가, 왜 함께 쓰는 기준이 필요한지 느껴 보고 싶다.


## 07. 화면을 돌리는 것과 공간을 바꾸는 것

휴대폰 화면을 손가락으로 돌린다.

구슬이 움직이는 것처럼 보이지만, 실제로는 바라보는 자리가 바뀐 것이다. 구슬 사이 거리와 각도는 그대로다.

이번에는 같은 구슬을 다른 기준축으로 읽어 본다. 물체는 그대로인데 좌표의 숫자가 달라질 수 있다.

마지막으로 구슬 자체를 늘이거나 기울인다. 이제는 물체의 모양과 관계가 실제로 달라질 수 있다.

지인천 놀이에서는 이 세 장면을 비교하고 싶다.

- 보는 자리 바꾸기
- 같은 대상을 다른 기준으로 읽기
- 대상 자체를 변환하기

회전만으로는 모양이 달라지지 않으므로, 어떤 경우에는 결과 그림이 비슷하게 보일 수 있다. 바뀐 대상이 카메라인지, 기준축인지, 물체인지를 화면에 표시한다.

학생은 “움직였다”는 말 안에도 서로 다른 일이 있다는 것을 발견한다.


## 08. 화살표를 이어 붙인다

곤에서 진으로 가는 화살표를 그린다.

위치를 위 표의 좌표로 놓았다면 곤은 `(−1, −1, −1)`, 진은 `(+1, −1, −1)`이다. 두 위치를 빼면 이동을 나타내는 벡터는 `(2, 0, 0)`이 된다.

진의 위치 벡터와 곤에서 진으로 가는 이동 벡터는 다르다.

그 이동에서 방향만 남기고 길이를 1로 맞추면 `(+1, 0, 0)`, 지축의 양 방향이다.

이번에는 화살표 하나의 끝에 다른 화살표를 이어 붙인다. 출발점에서 마지막 끝까지 향하는 화살표가 두 벡터의 합이다.

같은 방향으로 두 배 늘려 보고, 반대 방향으로 뒤집어 본다.

더하기·빼기·수 곱하기·정규화.

용어를 먼저 외우기보다, 직접 해 본 동작에 이름을 붙인다.


## 09. 두 방향 사이에서 각도와 면을 찾는다

화살표 두 개를 놓는다.

얼마나 같은 쪽을 향하고 있을까?

길이를 1로 맞춘 두 벡터의 내적은 그 사이 각도의 코사인이다. 한 방향으로 다른 방향을 비추어 보는 투영과도 이어진다.

이번에는 서로 나란하지 않은 두 벡터가 펼치는 면을 보여 준다.

그 면에 수직인 화살표를 세운다.

외적이다.

그 크기는 두 벡터가 만드는 평행사변형의 넓이이고, 방향은 정한 방향 규약에 따라 결정된다. 벡터의 순서를 바꾸면 외적의 방향이 뒤집힌다.

두 벡터를 점점 나란하게 만들면 면이 납작해지고 외적은 0이 된다. 그때는 외적에서 단위 법선 방향을 정할 수 없다.

학생은 막대를 움직이며 면이 생기고 사라지는 것을 본다.

내적과 외적이라는 낯선 말이, 각도와 면을 살펴보는 도구로 다가온다.


## 10. 늘이고 기울이고 뒤집는다

팔괘 구슬이 놓인 정육면체를 준비한다.

지축 방향으로 늘이고, 인축 방향으로 늘이고, 천축 방향의 높이도 바꿔 본다.

어떤 길이가 달라졌는지, 넓이와 부피는 얼마나 달라졌는지 함께 본다.

다음에는 높이를 유지한 채 윗부분을 옆으로 민다. 상자가 비스듬한 평행육면체가 된다.

“모양이 달라졌는데 부피는 왜 그대로지?”

전단을 경험하는 장면이다.

천축 방향 배율을 0으로 줄이면 입체는 평면으로 납작해진다. 음수 쪽으로 넘기면 공간의 방향이 뒤집힌다.

이 변환을 기록하는 숫자표가 행렬이다. 이때 행렬식의 절댓값은 부피의 배율을, 부호는 방향의 뒤집힘을 알려 준다.

행렬식이 0이면 3차원 부피가 사라진다. 음수라고 실제 부피가 음수가 되는 것은 아니다.

학생이 막대를 움직여 본 뒤에 숫자표와 공식을 펼친다.

그제야 행렬은 갑자기 나타난 어려운 표가 아니라, 방금 일어난 변화를 기록한 방법이 된다.


## 11. 팔괘에서 64괘로

팔괘 하나를 고른다.

다른 팔괘 하나를 더 골라 위 괘와 아래 괘로 놓는다.

8 × 8 = 64.

두 팔괘의 방향 벡터도 더해 본다.

그런데 다른 괘가 같은 합의 위치에 놓이는 경우가 생긴다. 위 괘와 아래 괘의 순서를 바꾸어도 벡터의 합은 같다.

정규화하기 전의 ±1 성분으로 두 팔괘 벡터를 더하면, 각 성분은 −2, 0, +2 가운데 하나가 된다. 그래서 64가지 조합이 27개의 위치로 모인다.

도착점이 같다고 구성까지 같은 것은 아니다.

그래서 두 화살표와 위아래의 역할을 함께 남겨 둔다.

여섯 효를 여섯 성분으로 나타내는 방법과, 두 팔괘 벡터를 3차원에서 더하는 방법을 비교할 수도 있다.

어떤 표현은 대상을 구별하고, 어떤 표현은 여러 대상을 같은 결과로 모은다.

팔괘에서 64괘로 가면서, 정보를 표현하는 방법 자체도 학습의 대상이 된다.


## 12. 휴대폰 하나로 시작하는 작은 연구소

손가락으로 공간을 돌린다.

구슬을 누르고, 조절 막대를 움직이고, 원래 모양을 다시 불러온다.

그림 바로 아래에 조작과 이전·다음 버튼이 있다. 설명은 궁금할 때 펼친다.

색뿐 아니라 이름·부호·모양으로도 구분하고, 움직임이 부담스러우면 정적인 비교로 같은 내용을 살펴볼 수 있게 한다.

작은 화면에 책 한 권을 구겨 넣기보다, 질문 하나를 충분히 경험하게 하고 싶다.

지인천 놀이를 마친 사람이 모든 공식을 외우고 있기를 바라지는 않는다.

“이 그림은 어떤 약속으로 그린 것일까?”

“이 숫자는 무엇을 나타낼까?”

“내가 바꾸어 본 것은 무엇일까?”

그런 질문을 스스로 시작할 수 있다면 좋겠다.

괘를 보러 들어왔다가 공간을 만지고, 세상을 표현하는 방법에 호기심을 갖게 되는 작은 연구소다.


## 13. 이 공간에 힘을 주면 어떻게 될까?

공간을 표현하는 방법을 살펴보다 보면 다음 질문이 생길 수 있다.

이 막대를 당기면 어떻게 될까?

이 블록을 누르면 어디가 얼마나 변할까?

그 질문은 힘·변형·응력과 수치해석의 학습으로 이어진다.

이후의 구상은 샤드하나 생각창고의 「3차원 시스템(3d system)」 문서에서 이어 정리하려 한다. 기하학과 벡터에서 익힌 감각을 바탕으로, 힘과 평형에서 유한요소법(FEM)·응용요소법(AEM)·HEM의 개념까지 차차 탐구하는 길이다.

아이역의 「지인천 놀이」는 그 앞에 놓인 첫 관문이다.

세상을 다 안다고 말하는 자리가 아니라, 내가 서 있는 자리에서 세상을 관찰하고 질문하기 시작하는 자리.

그 출발을 함께 나누고 싶다.


---

## 제작 생각창고

### 문서의 현재 상태

- 아이역의 기존 공간 탐색 경험에서 출발한 교육 구상 초안이다.
- 이 문서의 전체 수업이 구현되었다는 뜻은 아니다.
- 기존 「하나와 둘」·「천지인」·「천인지」·팔괘·64괘 페이지를 바탕으로 수업을 하나씩 제작한다.
- 역사적 개념과 아이역의 창작 대응을 구분하며 내용을 보완한다.
- 힘·응력·수치해석으로 이어지는 후속 구상은 샤드하나의 「3차원 시스템(3d system)」 문서에서 다룬다.
- 두 문서의 실제 게시 경로가 정해지면 서로 연결한다.

### 제목과 메뉴 구상

- 문서 제목: 지인천 놀이
- 파일: `docs/iyeok-jiincheon-play.md` (앞쪽 영문, 뒤쪽 한글 원문)
- 입구: 아이역 메뉴의 64괘 아래에 「지인천 놀이」 추가
- 이름의 뜻: 아래 효부터 대응시키는 지·인·천 순서
- 「지인축 놀이」는 두 수평축과 평면을 다루는 초기 체험 이름으로 활용할 수 있다.

### 공간 표현의 기본 약속

- 원점은 사람의 발밑이다.
- 사람은 첫 체험에서 이동하거나 돌아서지 않는다.
- x=지축, y=인축, z=천축이다.
- 양 방향은 앞·왼쪽·위, 음 방향은 뒤·오른쪽·아래다.
- 괘 코드는 위 효부터, 좌표 성분은 아래 효부터 읽는다.
- 구슬 위치와 기준축 이름의 변경, 카메라 이동, 물체 변환을 구분한다.
- 변환 뒤의 구슬은 원래 팔괘 방향이 어디로 옮겨졌는지 보여 주는 표지로 사용할 수 있다.

### 수업 구성 — 3차원 선생님은 하나씩 보여 준다

지인천 놀이의 선생님은 처음부터 두꺼운 책을 펼치지 않는다. 작은 질문 하나를 건넨다.

“이 축을 두 배로 늘리면 어떻게 될까?”

학생이 예상할 시간을 준다. 직접 조작하게 하고, 바뀌기 전과 후를 비교하게 한다. 다음에는 다른 질문을 꺼낸다.

“이번에는 기울였는데, 부피가 그대로네?”

설명을 들은 학생이 다음 실험을 해 보고 싶어지면 좋겠다. 수업은 다음 흐름을 기본으로 한다.

1. 생활이나 장면에서 질문 하나를 꺼낸다.
2. 학습자가 결과를 예상한다.
3. 하나의 핵심 조작을 직접 해 본다.
4. 전후 상태와 그대로 남는 관계를 관찰한다.
5. 설명을 열어 용어·공식·가정을 확인한다.
6. 짧은 확인 질문이나 새로운 상황에 적용해 본다.
7. 다음 탐험으로 이어지는 질문을 남긴다.

관객이 발견할 시간을 남기고 싶다. 모든 사람이 같은 속도로 같은 순서를 따라갈 필요는 없다. 익숙한 내용은 넘어가고, 궁금한 장면은 다시 돌려 보며 머무를 수 있으면 좋겠다.

### 첫 제작 범위

첫 수업은 「방향의 약속」으로 시작한다.

1. 땅 위의 사람과 발밑 원점을 보여 준다.
2. 앞뒤·좌우·위아래 방향을 하나씩 세운다.
3. 각 방향의 양음과 지인천·XYZ 대응을 표시한다.
4. 기존 천지인·천인지의 이름 대응을 비교한다.
5. 구슬의 자리는 그대로임을 확인한다.
6. 세 축의 양음 조합으로 여덟 방향을 만든다.
7. 다음 질문으로 “이 공간을 늘이거나 기울이면?”을 남긴다.

기존 페이지와 중복되는 기능은 재사용하고, 이번 수업만의 질문과 비교가 드러나도록 구성한다.

### 후속 체험 순서

| 순서 | 주제 | 핵심 조작·발견 |
|---|---|---|
| 1 | 방향의 약속 | 원점과 축, 이름·부호·순서 비교 |
| 2 | 위치와 이동 | 두 위치의 차이로 변위 구하기 |
| 3 | 벡터 더하기와 길이 | 화살표 연결·수 곱하기·정규화 |
| 4 | 각도와 투영 | 두 방향과 내적의 관계 |
| 5 | 평면과 법선 | 외적·넓이·벡터 순서 비교 |
| 6 | 공간 변환 | 늘이기·전단·회전·반사 |
| 7 | 변환을 기록하기 | 행렬·행렬식·퇴화와 방향성 |
| 8 | 같은 대상을 다르게 읽기 | 카메라·기저변환·물체 변환 비교 |
| 9 | 두 팔괘와 64괘 | 조합·순서·합에서의 정보 겹침 |
| 곁가지 | 방향과 시간의 이름 | 방위·십이지·십간·육십갑자 |

실제 순서와 분량은 첫 체험을 시험 제작하고 이용자 반응을 보며 조정한다.

### 곁가지 탐험 — 다른 이름으로 읽는 방향과 시간

앞뒤·좌우와 동서남북은 어떻게 다를까? 사람이 몸을 돌리면 앞은 달라진다. 그러나 그 자리의 북쪽이 함께 돌아가는 것은 아니다. 방향을 읽는 기준이 다르기 때문이다.

이 질문에서 십이지와 십간, 육십갑자의 이야기로 이어질 수도 있다.

- 자축인묘로 시작하는 열두 이름
- 갑을병정으로 시작하는 열 이름
- 두 계열이 짝을 이루어 순환하는 육십갑자

각 이름이 역사적으로 어떻게 쓰였는지 살펴보고, 아이역의 새로운 공간·시간 구상과 연결해 보는 것은 따로 구분한다.

여덟·열·열둘을 억지로 같은 배열에 맞추기보다, 사람들이 무엇을 나누고 기록하려 했는지 비교하고 싶다. 서로 다른 시대와 지역의 생각을 만나는 곁가지 탐험이다.

### 이미지·장면 후보

1. 산과 물이 보이는 둔덕 위에 사람이 서 있는 장면
2. 하나의 선과 가운데가 끊어진 선에 양음·1·0 표기가 붙는 장면
3. 사람의 발밑에서 앞뒤·좌우·위아래 축이 하나씩 생기는 장면
4. 구슬은 고정된 채 인·지 축 이름이 서로 바뀌는 비교
5. 팔괘 구슬의 괘상·이진수·방향 부호가 함께 보이는 장면
6. 오른손과 왼손의 방향 규약을 나란히 비교하는 장면
7. 곤과 진의 위치 벡터, 곤에서 진으로 가는 변위를 구분하는 장면
8. 두 화살표를 이어 붙여 합벡터를 만드는 장면
9. 두 벡터의 각도와 투영 길이를 함께 바꾸는 장면
10. 두 벡터가 펼치는 면과 법선이 생기고, 면이 납작해지는 장면
11. 정육면체가 늘어나고 전단되어 평행육면체가 되는 장면
12. 높이가 0이 되는 순간과 음수 배율에서 뒤집히는 장면
13. 카메라·기준축·물체 중 바뀌는 대상을 각각 강조한 비교
14. 서로 다른 두 팔괘 조합이 같은 합의 위치에 도착하는 장면
15. 마지막 화면에서 “이 공간에 힘을 주면?”이라는 다음 질문이 나타나는 장면

### 화면과 조작

- 부드러운 파스텔톤과 단순한 입체 형상을 기본으로 한다.
- 핵심 대상과 조작 결과를 배경보다 선명하게 보여 준다.
- 첫 화면은 질문과 장면 중심으로 구성한다.
- 한 단계에는 핵심 조작 하나를 우선한다.
- 원래 상태는 옅은 선으로 남겨 전후를 비교하게 한다.
- 단계 표시·이전·다음·초기화는 그림 바로 아래에 둔다.
- 길이·각도·넓이·부피를 구분해 표시한다.
- 정규화 전후와 표시용 확대 배율을 명시한다.
- 색 외에도 이름·부호·선 모양으로 정보를 전달한다.
- 키보드 조작과 움직임 줄이기를 지원한다.
- 휴대폰의 세로·가로 전환에도 학습 상태를 유지한다.

### 나레이션 제작 메모

- 문서의 짧은 문장은 나레이션의 호흡으로 활용한다.
- 웹 본문에서는 필요에 따라 두세 문장씩 묶어 읽는 길이를 조절한다.
- 설명 전에 예상하고 조작할 시간을 남긴다.
- 전문용어는 체험 뒤에 소개한다.
- “이 조건에서 무엇이 바뀌었을까?”라는 질문을 자주 사용한다.
- 관객이 볼 수 있는 변화와 나레이션의 설명이 같은 대상을 가리키게 한다.
- 한 장의 끝은 다음 장에서 해 볼 질문으로 연결한다.

### 확인하고 보완할 것

- 전통 천지인·음양·팔괘 개념과 역사 설명의 출처
- 페이지마다 사용하는 축 이름·성분 순서의 일관성
- 위치 벡터·변위 벡터·단위 방향 벡터의 구분
- 오른손·왼손 좌표계와 외적·회전 부호의 관계
- 기저변환과 물체 변환을 구분하는 설명
- 행렬의 행·열과 벡터 표기 방식
- 변환의 적용 순서와 원점 기준
- 행렬식의 부피 배율과 방향성 설명
- 64괘의 6성분 표현과 3차원 표현의 정보 차이
- 모바일에서의 가독성·터치 조작·접근성
- 초급 학습자가 실제로 예상·조작·발견할 수 있는지

### 영문판 작성 기준

- 아이역의 영문 표기는 iYeok으로 통일한다.
- 공개 구상자 이름은 JJDD로 표기한다.
- 영문 제목은 Jiincheon Play로 하고, 지·인·천과 Earth·Human·Heaven의 대응을 본문에서 설명한다.
- 팔괘 이름은 사이트 영문판과 같은 표기(Kun·Zhen·Kan·Dui·Gen·Li·Xun·Qian)를 쓴다.
- 한국어 원문의 1인칭과 관찰 장면의 시점을 유지한다.
- 직역보다 영어권 독자가 자연스럽게 읽을 수 있는 의역을 우선하되, 원문의 뜻과 확신의 정도는 바꾸지 않는다.
- 역사적 개념과 아이역이 정한 공간 표현의 약속을 구분한다.
- 위치·변위·방향, 카메라·기저·물체 변환을 구별한다.
- 내적·외적·법선·전단·행렬식 등 용어를 문맥에 맞게 사용한다.
- 구상을 구현된 기능이나 확립된 과학 이론처럼 바꾸지 않는다.
- 장 번호와 제작 생각창고의 구조를 유지한다.
- 원문에 없는 기능·역사 설명·과학적 주장을 추가하지 않는다.


---

*아이역 생각창고*

이 문서는 JJDD의 구상과 대화를 바탕으로 샤나(GPT)와 로드(Claude)의 도움을 받아 작성되었습니다.
