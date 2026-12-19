> Location: docs/jiincheon-play_en.md · 한국어: docs/jiincheon-play_ko.md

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
- Files: `docs/jiincheon-play_ko.md` (Korean) · `docs/jiincheon-play_en.md` (English)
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
