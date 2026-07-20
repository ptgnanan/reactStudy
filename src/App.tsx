import { useState } from 'react';
import _ from 'lodash';
import './App.css'

// 评论项的类型定义
interface CommentItem {
  id: number;
  avatar: string;
  userName: string;
  content: string;
  time: string;
  likes: number;
}

// 评论列表假数据
const defaultCommentList: CommentItem[] = [
  {
    id: 1,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack',
    userName: 'jack',
    content: '这是一条评论回复hhhh',
    time: '2023-11-11',
    likes: 100,
  },
  {
    id: 2,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    userName: 'Alice_Cool',
    content: '哇！这页面看着也太清爽了吧，喜欢！🥳',
    time: '2023-11-12',
    likes: 88,
  },
  {
    id: 3,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    userName: '前端老兵',
    content: 'React 配合 TypeScript 其实很好上手，加油加油！',
    time: '2023-11-14',
    likes: 56,
  },
  {
    id: 4,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    userName: '摸鱼达人',
    content: '借楼问一下，这个随机头像接口怎么找的？太魔性了🤣',
    time: '2023-11-18',
    likes: 12,
  }
];


// 排序枚举和数组
type TabType = 'latest' | 'hottest';
const tabs: { type: TabType; text: string }[] = [
  { type: 'latest', text: '最新' },
  { type: 'hottest', text: '最热' }
];



function App() {
  const [commentList, setCommentList] = useState<CommentItem[]>(defaultCommentList);
  // 当前高亮的排序类型
  const [activeTab, setActiveTab] = useState<TabType>('latest');

  // 点击切换排序的函数
  const handleTabChange = (type: TabType) => {
    setActiveTab(type);
    
    // 使用 lodash 的 orderBy 方法进行排序，不修改原数组并返回新数组
    if (type === 'latest') {
      // 最新：按时间倒序（desc）
      setCommentList(_.orderBy(commentList, ['time'], ['desc']));
    } else {
      // 最热：按点赞数倒序（desc）
      setCommentList(_.orderBy(commentList, ['likes'], ['desc']));
    }
  };
// 发表评论
  const [content, setContent] = useState('');

  const handlePublish = () => {
    // 文本为空时不执行发布
    if (!content.trim()) return;

    // 格式化当前日期为 YYYY-MM-DD
    const date = new Date();
    const timeStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

    // 拼装新评论项
    const newComment: CommentItem = {
      id: Date.now(),
      // 取输入框旁边的那个头像
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', 
      userName: 'Felix',
      content: content.trim(),
      time: timeStr,
      likes: 0
    };

    // 把新评论查到列表里前头，然后再重新依据当前 tab 来排序一次
    const newList = [newComment, ...commentList];
    if (activeTab === 'latest') {
      setCommentList(_.orderBy(newList, ['time'], ['desc']));
    } else {
      setCommentList(_.orderBy(newList, ['likes'], ['desc']));
    }

    // 清空输入框
    setContent('');
  };
  return (
    <div className="app-container">
      {/* 评论头部 */}
      <div className="comment-header">
        <span className="comment-title">评论</span>
        <span className="comment-count">10</span>
        <div className="comment-sort">
          {tabs.map((tab) => (
            <span
              key={tab.type}
              className={`sort-item ${activeTab === tab.type ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.type)}
            >
              {tab.text}
            </span>
          ))}
        </div>
      </div>

      {/* 评论发布区 */}
      <div className="comment-publish">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="avatar" />
        <textarea value={content} onChange={(e)=>setContent(e.target.value)} className="comment-input" placeholder="发一条友善的评论" />
        <button className="publish-btn" onClick={handlePublish}>发布</button>
      </div>

      {/* 评论列表区 */}
      <div className="comment-list">
        {/* 渲染列表数据 */}
        {commentList.map(item=>(
           <div className="comment-item" key={item.id}>
          <div className="comment-user-avatar">
            <img src={item.avatar} alt="avatar" />
          </div>
          <div className="comment-content-container">
            <div className="comment-user-name">{item.userName}</div>
            <div className="comment-content">{item.content}</div>
            <div className="comment-footer">
              <span className="comment-time">{item.time}</span>
              <span className="comment-likes">点赞数fgfff:{item.likes}</span>
              <span className="comment-delete">删除</span>
            </div>
          </div>
        </div>
        ))}
       
      </div>
    </div>
  )
}

export default App
