import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import './Origin.css';

const storySections = [
  {
    title: '灵感的火花',
    icon: <Icon icon="solar:lightbulb-bolt-bold" width={32} />,
    content: `这个项目是受到 OpenClaw 的启发，在 OpenClaw 刚发布的当天我就疯狂地玩了两天，开始觉得它很聪明貌似好多的活会自动在后台完成，而且还可以与飞书通信。

但我慢慢开始发现它变得越来越"蠢"似乎思维速度在持续地退化，最终发现是 QWenChat 的羊毛薅光了，我还很记得当时它的统计是 Token 用量为 680%。

这两天下来的感觉是兴奋属于高开低走，它的实际智能还比不上 AI 开发工具。可见 OpenClaw 的理念虽好，但是个烧钱怪，而且根本不是给中国人设计的，整个技能生态极度不友好。`,
  },
  {
    title: '打破阴谋',
    icon: <Icon icon="solar:shield-warning-bold" width={32} />,
    content: `从技术层面看，大模型玩错了！大家都在疯狂地比谁家的模型大，谁的参数多谁更能烧算力谁就是地表最强，而用户呢？钱 = Token，被模型厂疯狂地消耗。

打个比方，你会去请一个院士回来天天帮你算加减乘除，而只是在小量的情况下才让他给你算些高深的数学？

GPT + Opus 可是它的官方推荐配置，然后呢用它们来写备忘？执行命令行？给你买咖啡？是钱太多没地方用吗？

无论国内外，新跟进发布的 Agent 没有一个是真的为我们用户在想的，一切对话皆要钱，一切行为皆收费！

So，我必须打破这种阴谋！个人助理会知道我们的一切，包括大量的行为习惯与安全隐私，因此它不应该是一个可以被任何人、任何商家裹挟的软件！`,
  },
  {
    title: '初心',
    icon: <Icon icon="solar:heart-bold" width={32} />,
    content: `综上所述，我给这个项目定的目标是：

1. 必须将 Token 的消耗降到最低，至少占所有现有同款软件的 10% 以内
2. 必须保护用户数据隐私
3. 必须完全支持中国软件生态
4. 必须开源，让更多的中国人能参与到这个项目，打破国外垄断，打破厂商依赖`,
  },
  {
    title: '仿生学的思考',
    icon: <Icon icon="solar:brain-bold" width={32} />,
    content: `我是从仿生学的角度来思考如何设计 MindX 的架构的。一个人日常大多数行为其实并不会动脑，因为人的大脑实在是太耗能了，动脑会大量消耗我们的能量。

你试试让你全力动脑想问题你能支持多久？所以，人主要是靠"潜意识"层来支配日常行为，因为记忆力不单单存在于我们的大脑，还有很大一部分是在潜意识与身体中，也就是"身体记忆"。

也就是说，要降低 Token 的消耗的话只要给 AI 助手装载进一个具有潜意识层与主意识层的代码结构，不就完成了吗？`,
  },
  {
    title: '技能与能力',
    icon: <Icon icon="solar:widget-bold" width={32} />,
    content: `深入地看"身体记忆"，其实就是我们的日常行为习惯，或者后天因长期重复相同行为而形成的习惯，也就是"技能"。同样地，Agent 的技能本身就不是什么高深技术，只是一些简单的命令行或 API 接口，根本不需要动脑就能使用。

古话说得好"技多不压身"，一个人如果会的技能越多是不是给人的印象就越深刻，因为他"能干"啊！

那主意识是什么？主意识是指我们需要集中脑力时的控制中心，甚至需要进入深层的"心流"状态以最大限度地发挥大脑的思考能力。思考是一件非常消耗脑力的事情，但是长期的思考、记忆、整理再思考就会让我们获得另一种东西："能力"。这才是大模型该待的地方！

AI 不动用能力的时候就不应该消耗 Token！做些毫无技术含量的事情就应该用技能。`,
  },
  {
    title: '治愈健忘症',
    icon: <Icon icon="solar:database-bold" width={32} />,
    content: `最后，人如果没有记忆力会变成什么？金鱼吗？现代的 AI 有点像得了持续性健忘症的人，大模型能记住的也就是一个会话窗口中那几轮少得可怜的对话，同样的事情经常需要重复跟它说。

为此，我决定为 MindX 配置一个长时记忆系统去治愈 AI 们的这种持续性健忘症。

MindX 采用了仿生学的设计理念，仿效人脑的记忆机制，将记忆分为：永久性记忆、长期性记忆和短期性记忆。采用复合式权重对记忆进行排序。

MindX 的大脑在每次对话时都会主动调取与谈话内容相关的记忆内容作为参考，这样就完全解决了由于会话上下文窗口的限制导致健忘症。`,
  },
  {
    title: '自我进化',
    icon: <Icon icon="solar:magic-stick-3-bold" width={32} />,
    content: `随着时间的推移，记忆体中会存入我们与 AI 交流的大量对话内容。MindX 内置 Lora 模型训练机制，以当前主脑采用的本地模型作为底模，以记忆中的信息作为训练素材，进行持续化增量式的微调训练，将长期记忆与短期记忆融入模型之中。

每天晚上你在睡觉的时候它就在自我训练，自我进化。只要你天天使用它，它将会越来越懂你，最终成为你的数字分身。`,
  },
];

export default function Origin() {
  return (
    <div className="origin-page">
      <section className="origin-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              项目 <span className="gradient-text">起源</span>
            </h1>
            <p className="page-subtitle">
              一个关于打破垄断、保护隐私、让 AI 真正属于用户的故事
            </p>
          </motion.div>
        </div>
      </section>

      <section className="story-section">
        <div className="container">
          <div className="story-timeline">
            {storySections.map((section, index) => (
              <motion.div
                key={section.title}
                className="story-block"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="story-icon" style={{ animationDelay: `${index * 0.5}s` }}>
                  {section.icon}
                </div>
                <h2 className="story-title">{section.title}</h2>
                <div className="story-content">
                  {section.content.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="origin-quote">
        <div className="container">
          <motion.div
            className="quote-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Icon icon="solar:quote-down-square-bold" width={48} className="quote-icon" />
            <blockquote>
              我必须打破这种阴谋！个人助理会知道我们的一切，包括大量的行为习惯与安全隐私，因此它不应该是一个可以被任何人、任何商家裹挟的软件！
            </blockquote>
            <div className="quote-author">
              <span className="author-name">MindX 创始人</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
