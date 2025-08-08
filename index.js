import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port = '3000';

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index.ejs', {
    stories: stories,
  });
});

app.get('/view/:storyNumber', (req, res) => {
  // console.log(req.params.storyNumber);

  const storyIndex = Number(req.params.storyNumber) - 1;
  const storyRes = stories[storyIndex];

  res.render('view.ejs', { story: storyRes, storyNumber: storyIndex + 1 });
});

app.get('/create', (req, res) => {
  res.render('create.ejs');
});

app.post('/submit', (req, res) => {
  // console.log(req.body);

  const story = {
    storyTitle: req.body.title,
    storyContent: req.body.content,
  };

  stories.push(story);

  res.render('index.ejs', { stories: stories });
});

app.get('/delete/:storyNumber', (req, res) => {
  // console.log(req.params.storyNumber);

  const storyIndex = Number(req.params.storyNumber) - 1;

  stories.splice(storyIndex, 1);

  res.render('index.ejs', { stories: stories });
});

app.get('/edit/:storyNumber', (req, res) => {
  // console.log(req.params.storyNumber);

  const storyIndex = Number(req.params.storyNumber) - 1;
  const story = stories[storyIndex];

  res.render('edit.ejs', { story: story, storyNumber: storyIndex + 1 });
});

app.post('/submit/:storyNumber', (req, res) => {
  // console.log(req.body);
  const storyIndex = req.params.storyNumber - 1;

  const story = {
    storyTitle: req.body.title,
    storyContent: req.body.content,
  };

  stories[storyIndex] = story;

  res.render('view.ejs', { story: story, storyNumber: storyIndex + 1 });
});

app.listen(port, () => {
  console.log(`Our Application is Successfully Running on Port: ${port}`);
});

const stories = [
  {
    storyTitle: 'The Man and the Dog Islamic Story',
    storyContent: `Once upon a time, there was a man, who was walking in the desert. The sun was blazing, and it was cruelly hot. The man was so exhausted from walking for a long time; as he was searching desperately for some water. He felt like his throat was as hot and dry as the desert around him.

Finally, he found a deep well of water, from which he satisfied his thirst. He felt his throat stop itching, and his body came to life with energy. He was hopeful again and started to move again.

Suddenly, he came across a dog that was gasping in desperation of thirst. The man felt so much pity for the little dog; as he could relate to his suffering. But how can he get him to drink water from the deep well? 

He kept thinking until he reached a solution. He took off his shoe, filled it with water, and brought it to the poor dog’s mouth. The dog drank to his heart’s content.

Later, when the man died, Allah decided to have mercy on him, and accept him in heaven; for his deed of compassion towards the little dog was proof of the purity of his heart.`,
  },
  {
    storyTitle: 'The Kindness of Abu Bakr (May Allah Be Pleased With Him)',
    storyContent: `Once upon a time in the city of Makkah, there lived a man named Abu Bakr. He was a close companion and a dear friend of Prophet Muhammad (peace be upon him). Abu Bakr was known for his kindness, generosity, and compassion.

One day, Abu Bakr was walking through the busy market when he saw a poor old woman struggling to carry a heavy load of groceries. Her face was tired, and her hands trembled under the weight of the bags. Without hesitation, Abu Bakr rushed to her aid.

He greeted her with a warm smile and said, “Peace be upon you, dear sister. Let me help you with these heavy bags.” Abu Bakr took some of the bags from her hands and carried them with a cheerful heart.

As they walked together, Abu Bakr learned that the old woman was a widow who lived alone. She had no family to support her, and life had become difficult for her. Abu Bakr felt a deep sense of empathy and compassion for her.

Instead of just helping her with the groceries, Abu Bakr decided to make a positive change in her life. He asked her about her needs and discovered that her house was in need of repair. The roof leaked, and the walls were crumbling.

Abu Bakr, with his big heart, immediately took the responsibility to fix her house. He gathered a group of skilled workers and provided all the necessary materials. They worked tirelessly until the old woman’s house was transformed into a comfortable and secure home.

When the old woman saw the changes, tears of gratitude filled her eyes. She thanked Abu Bakr and prayed for his well-being. Abu Bakr, in his humility, attributed the kindness to the teachings of Islam and the compassionate example set by Prophet Muhammad (peace be upon him).

This story teaches us the importance of kindness, compassion, and going the extra mile to help those in need. Abu Bakr’s actions reflect the true spirit of Islam and the beautiful character of the Prophet and his companions.`,
  },
  {
    storyTitle: 'The Orphan and Uthman ibn Affan’s Compassion',
    storyContent: `Once in the bustling city of Madinah, there lived a young orphan named Abdullah. His parents had passed away, leaving him with no one to care for him. Despite his difficult circumstances, Abdullah was known for his cheerful spirit and warm heart.

<p>
The Encounter with Uthman ibn Affan (May Allah be pleased with him)
</p>

One day, while playing in the streets of Madinah, Abdullah caught the attention of Uthman ibn Affan, one of the closest companions of Prophet Muhammad (peace be upon him). Uthman was known for his kindness and generosity, and he was deeply moved by the sight of the orphaned boy.

Uthman approached Abdullah with a gentle smile and said, “Peace be upon you, young one. What is your name, and where are your parents?” Abdullah, with a hint of sadness in his eyes, explained his situation and how he had lost his parents.

Touched by compassion, Uthman took Abdullah under his wing. He not only became a guardian to the orphan but also treated him as if he were his own son. Uthman provided Abdullah with food, clothing, and a loving home. He ensured that the young boy received an education, teaching him valuable lessons from the Quran and the traditions of Prophet Muhammad (peace be upon him).
<br /><br />

    <p>
The Garden of Happiness
    </p>


Uthman also owned a beautiful garden in Madinah, known for its lush greenery and fragrant flowers. He would often take Abdullah to the garden, where the young boy found solace and happiness amid the natural beauty.

In the garden, Uthman taught Abdullah about the importance of gratitude, compassion, and caring for those less fortunate. He shared stories of the Prophet’s love for orphans and emphasized the significance of kindness in Islam.

As the years passed, Abdullah grew into a responsible and kind-hearted young man under Uthman’s guidance. Uthman’s compassion had not only transformed Abdullah’s life but had also instilled in him the values of generosity and empathy.
<br /><br />

    <p>
The Legacy of Compassion
    </p>


When Uthman ibn Affan passed away, Abdullah continued his guardian’s legacy of compassion. He dedicated his life to helping other orphans and those in need, spreading love and kindness throughout the community.

This heartwarming story illustrates the profound impact of compassion and care, showcasing the beautiful relationship between Uthman ibn Affan and the orphan Abdullah. It serves as a reminder of the importance of looking after the vulnerable in society and living by the noble principles of Islam.`,
  },
  {
    storyTitle: 'The Honest Merchant: Abdur Rahman ibn Awf’s Integrity',
    storyContent: `In the vibrant market of Madinah, there lived a man named Abdur Rahman ibn Awf, a companion of Prophet Muhammad (peace be upon him). Abdur Rahman was renowned not only for his success as a merchant but, more importantly, for his unwavering honesty and integrity.
<p>
The Lost Goods
</p>
One day, as Abdur Rahman was conducting his business, he discovered a pouch containing a considerable amount of gold coins left behind by a forgetful customer. The honest merchant immediately picked up the pouch and, instead of keeping it for himself, set out to find the rightful owner.

Abdur Rahman inquired among the people in the market, describing the lost item in detail. Eventually, he identified the distressed owner, a fellow merchant who had unknowingly dropped the pouch while attending to his goods. The man was astonished and deeply grateful when Abdur Rahman handed him back the lost pouch.
<br /><br />

<p>
Prophet Muhammad’s Appreciation
</p>
Word of Abdur Rahman’s honesty reached Prophet Muhammad (peace be upon him). Impressed by his integrity, the Prophet praised Abdur Rahman’s actions, saying, “May Allah bless your business and your family.” This acknowledgment from the Prophet was a source of immense joy and honor for Abdur Rahman.

<br /><br />
<P>
The Generosity of Abdur Rahman
</p>
Inspired by the teachings of Islam and motivated by his success, Abdur Rahman embraced a lifestyle of generosity. He became known for his acts of charity and kindness, helping those in need and supporting various community initiatives.
<br /><br />

<p>
The Legacy of Honesty
</p>
Abdur Rahman’s story is a shining example of the importance of honesty and integrity in both business and personal conduct. His commitment to truthfulness not only earned him the respect of his peers but also the commendation of Prophet Muhammad (peace be upon him).

This tale teaches us the lasting impact of ethical behavior, emphasizing that true success is not just about financial prosperity but also about maintaining a principled and honest character. Abdur Rahman ibn Awf’s legacy continues to inspire generations, reminding us of the noble values upheld by the companions of Prophet Muhammad (peace be upon him).`,
  },
  {
    storyTitle: 'Omar Ibn Al-Khatab and the Messenger of Kesra Islamic Story',
    storyContent: `One day, the messenger of Kesra reached the land of the Muslims, and he was looking for their ruler and leader, Omar Ibn Al-Khatab. So, he went around asking people where he could find Omar.

People started to point out the direction to him, and as he walked around the city, he couldn’t help but think about the kind of palace in which Omar lives. He thought that Omar probably lived in a glamorous palace, where all imaginable luxuries were within the palm of his hands. 

He imagined him to be surrounded by nobles who try so hard to befriend him, servants and maids who run up and down serving him, and tons upon tons of guards, whose job is to make sure he is safe and sound.

He imagined him dressed in the finest silks and velvet, and the richest garments ever, with jewellery as accessories decorating and completing his luxurious, and expensive appearance.

He arrived at a man who was asleep under a tree. The man was dressed in simple and humble clothing, and nothing about him gave a glimpse of power, or wealth. Kesra’s messenger asked him where Omar was. The man sat up, and told him that he was Omar.

Kesra’s messenger was astonished, and couldn’t believe it. Only then did he understand the difference in the definition of ruling a country between the rulers of his country, who thought it was an honor, and a joyful power, and Omar, who understood how grave the responsibility was, which is why he deprived himself of all the luxuries of life.`,
  },
];
