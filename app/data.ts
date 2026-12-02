type SocialLink = {
  label: string
  link: string
}

type Project = {
  name: string
  link: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Telegram',
    link: 'https://t.me/nyahua?direct',
  },
  {
    label: 'QQ',
    link: 'https://qm.qq.com/q/HHNfhK8rS2',
  },
]

export const PROJECTS: Project[] = [
  {
    name: '2048',
    link: 'https://2048.mahua.uk/',
  },
  {
    name: '贪吃蛇',
    link: 'https://snake.dmhpro.top/',
  },
  {
    name: '跳一跳',
    link: 'https://jump.dmhpro.top/',
  },
  {
    name: 'Minesweeper',
    link: 'https://minesweeper.mahua.uk/',
  },
  {
    name: '2fa 验证',
    link: 'https://2fa.dmhpro.top/',
  },
  {
    name: 'Mikutap',
    link: 'https://miku.dmhpro.top/',
  },
  {
    name: '烟花',
    link: 'https://fireworks.dmhpro.top/',
  },
  {
    name: '六一',
    link: 'https://liuyi.dmhpro.top/',
  },
  {
    name: '临时邮箱',
    link: 'https://mail.dmhpro.top/',
  },
  {
    name: '短链接',
    link: 'https://dmhpro.top',
  },
  {
    name: '高中电子教材',
    link: 'https://pan.mahua.uk/s/dJHo',
  },
  {
    name: '心宿',
    link: 'https://xinsu.dmhpro.top',
  },
  {
    name: '电子图片包浆',
    link: 'https://oldpic.mahua.uk',
  },
  {
    name: 'MuteApp',
    link: 'https://github.com/xiaomuahua666/MuteApp',
  },
  {
    name: 'MyCloudApp',
    link: 'https://github.com/xiaomuahua666/myowncloudapp',
  },
  {
    name: 'TelegramDMM',
    link: 'https://github.com/xiaomuahua666/TelegramDirectmessageManager/tree/main?tab=readme-ov-file',
  },
]

export const BIG_PROJECTS: Project[] = [
  {
    name: '麻花的备忘录',
    link: 'https://gossip.mahua.uk',
  },
]

export const EMAIL = 'mahua@mahua.uk'

type FriendLink = {
  name: string
  link: string
  avatar: string
  description: string
}

// 在此添加友链，每项形如：
// { name: '站点名', link: 'https://example.com', avatar: 'https://example.com/avatar.png', description: '一句话简介' }
export const FRIEND_LINKS: FriendLink[] = [
  {
    name: 'Vincy云昔',
    link: 'https://blog.vincy1230.net/',
    avatar: 'https://a.vincy1230.net/blogroll/avatar.jpg',
    description: '太阳出来了 雾就会散的',
  },
]
