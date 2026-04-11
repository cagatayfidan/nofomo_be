import { TopicCategory } from './topic.schema';

export const topicSeeds = [
  {
    name: 'Python',
    description: 'Latest news and tutorials from the Python community',
    rssUrl: 'https://feeds.feedburner.com/PythonInsider',
    category: TopicCategory.SOFTWARE,
    imageUrl: 'https://www.python.org/static/favicon.ico',
  },
  {
    name: 'Django',
    description: 'Official Django project blog and release announcements',
    rssUrl: 'https://www.djangoproject.com/rss/weblog/',
    category: TopicCategory.SOFTWARE,
    imageUrl: 'https://static.djangoproject.com/img/favicon.6dbf28c0650e.ico',
  },
  {
    name: 'JavaScript Weekly',
    description: 'A newsletter of interesting JS links and news',
    rssUrl: 'https://javascriptweekly.com/rss/',
    category: TopicCategory.SOFTWARE,
    imageUrl: 'https://javascriptweekly.com/favicon.png',
  },
  {
    name: 'GitHub Blog',
    description: 'Updates, releases, and announcements from GitHub',
    rssUrl: 'https://github.blog/feed/',
    category: TopicCategory.SOFTWARE,
    imageUrl: 'https://github.githubassets.com/favicons/favicon.png',
  },
  {
    name: 'WSJ Markets',
    description: 'Wall Street Journal markets and finance news',
    rssUrl: 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml',
    category: TopicCategory.FINANCE,
    imageUrl: 'https://www.wsj.com/favicon.ico',
  },
];
