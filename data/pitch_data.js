/* AUTO-GENERATED FROM demo/data/pitch_data.json - DO NOT EDIT DIRECTLY.
 * Run `node demo/sync_data.mjs` after updating pitch_data.json.
 */
window.PITCH_DATA = {
  "schema_version": "6.0.0",
  "last_updated": "2026-12-13",
  "meta": {
    "title": {
      "zh": "给大模型配了外部记忆库，为什么多轮长对话问答依然频繁答错？",
      "en": "Why Do Memory-Augmented LLMs Still Fail Multi-Session QA?"
    },
    "description": {
      "zh": "立项演示：先讲清问题，再用四步可视化对比说明问题的必要性与严重性。",
      "en": "Project pitch: the problem first, then four visual comparisons showing why it matters and how serious it is."
    }
  },
  "ui": {
    "brand": {
      "zh": "外部记忆问答 · 立项演示",
      "en": "Memory-augmented QA · Project pitch"
    },
    "lang_zh": "中文",
    "lang_en": "EN",
    "lang_group_label": {
      "zh": "界面语言",
      "en": "Interface language"
    },
    "pp_suffix": {
      "zh": " 个百分点",
      "en": " pp"
    },
    "nav_topic": {
      "zh": "问题",
      "en": "Problem"
    },
    "nav_future": {
      "zh": "计划",
      "en": "Plan"
    },
    "step_label": {
      "zh": "第 {n} 步",
      "en": "Step {n}"
    },
    "figure": {
      "zh": "交互对比",
      "en": "Interactive comparison"
    },
    "view": {
      "zh": "切换",
      "en": "Switch"
    },
    "next": {
      "zh": "下一步",
      "en": "Next"
    },
    "footer_left": {
      "zh": "所有数字来自本课题归档实验记录，测试集为 5 个日常场景下的 125 道未见考题。",
      "en": "All numbers come from the project’s archived experiment records; the test set is 125 unseen questions across 5 everyday scenarios."
    },
    "footer_right": {
      "zh": "更新于 2026-12-13",
      "en": "Updated 2026-12-13"
    }
  },
  "hero": {
    "eyebrow": {
      "zh": "研究问题",
      "en": "Research question"
    },
    "title": {
      "zh": "给大模型配了外部记忆库，为什么多轮长对话问答依然频繁答错？",
      "en": "Why Do Memory-Augmented LLMs Still Fail Multi-Session QA?"
    },
    "lede": [
      {
        "zh": "聊天助手常把过去的对话存进一个“记忆库”，需要时再查出来回答，可成绩往往很差。",
        "en": "Chat assistants often save past conversations in a “memory store” and look things up when asked, yet they still get many answers wrong."
      },
      {
        "zh": "我们把这条链路拆成四个环节，逐个排查到底是哪一环在丢分。",
        "en": "We split that chain into four links and checked, one by one, which link is losing the points."
      }
    ],
    "pipeline": [
      {
        "icon": "pen",
        "name": {
          "zh": "写入记忆",
          "en": "Write"
        },
        "desc": {
          "zh": "把聊过的事记下来",
          "en": "Note down what was said"
        }
      },
      {
        "icon": "search",
        "name": {
          "zh": "检索记忆",
          "en": "Retrieve"
        },
        "desc": {
          "zh": "被问到时去翻记录",
          "en": "Look it up when asked"
        }
      },
      {
        "icon": "chat",
        "name": {
          "zh": "读取作答",
          "en": "Answer"
        },
        "desc": {
          "zh": "看着记录回答问题",
          "en": "Answer from the notes"
        }
      },
      {
        "icon": "shield",
        "name": {
          "zh": "评测打分",
          "en": "Grade"
        },
        "desc": {
          "zh": "判断是不是真答对",
          "en": "Check it is truly right"
        }
      }
    ],
    "callouts_label": {
      "zh": "问题有多严重",
      "en": "How serious it is"
    },
    "callouts": [
      {
        "icon": "stairs",
        "value": "8.8% → 91.2%",
        "tone": "neg",
        "label": {
          "zh": "同一个模型：靠自己记的笔记只答对 8.8%，直接看原始聊天记录能答对 91.2%。",
          "en": "Same model: 8.8% correct from its own notes, 91.2% when it reads the original chat."
        }
      },
      {
        "icon": "stamp",
        "value": "17.3%",
        "tone": "warn",
        "label": {
          "zh": "官方评分判为“通过”的回答里，有 17.3% 其实根本没查到依据。",
          "en": "17.3% of answers the official grader passed had found no supporting evidence at all."
        }
      },
      {
        "icon": "trend_down",
        "value": "−43.2 pp",
        "tone": "neg",
        "label": {
          "zh": "资料明明已经送到，替模型多查几次反而让一个模型的答对率暴跌。",
          "en": "With the evidence already in hand, extra lookups made one model’s accuracy collapse."
        }
      }
    ],
    "note": {
      "zh": "本页的“答对”都指：答案正确，并且确实查到了依据。",
      "en": "Throughout this page, “correct” means the answer is right and the evidence was actually found."
    }
  },
  "steps": [
    {
      "id": "step-1",
      "n": 1,
      "icon": "shield",
      "nav": {
        "zh": "评分失真",
        "en": "Scores distorted"
      },
      "title": {
        "zh": "第一步：评分本身先失真——官方打分掺水，摘要的 1 万字上限也没生效",
        "en": "Step 1: The scores themselves are distorted: official grading over-credits, and the 10,000-character summary cap is not enforced"
      },
      "lead": {
        "zh": "找原因之前，先得确认分数可信：结果发现常用基准的打分规则和代码本身就有漏洞，连“哪种方法更好”的结论都会被改写。",
        "en": "Before looking for causes, we had to trust the scores; instead we found flaws in the benchmark’s grading rule and code that can even flip which method looks better."
      },
      "widget": {
        "type": "tabs",
        "title": {
          "zh": "评分为什么不可信",
          "en": "Why the scores cannot be trusted"
        },
        "caption": {
          "zh": "两个标签页各展示一个问题，点击按钮即可对比。",
          "en": "Each tab shows one problem; click the buttons to compare."
        },
        "tabs": [
          {
            "key": "grading",
            "icon": "stamp",
            "label": {
              "zh": "官方打分掺水",
              "en": "Inflated grading"
            },
            "widget": {
              "type": "grading",
              "caption": {
                "zh": "每个方块是 1 个被官方判为“通过”的回答（共 179 个）。换成“必须查到依据”再看。",
                "en": "Each square is one answer the official grader passed (179 in total). Now require evidence and look again."
              },
              "total": 179,
              "false_pass": 31,
              "control_label": {
                "zh": "打分方式",
                "en": "Grading"
              },
              "modes": [
                {
                  "key": "official",
                  "label": {
                    "zh": "官方：出现关键词就算对",
                    "en": "Official: keyword appears = pass"
                  },
                  "big": "179 / 179",
                  "text": {
                    "zh": "全部算通过。",
                    "en": "All counted as passing."
                  },
                  "verdict": {
                    "tone": "warn",
                    "label": {
                      "zh": "官方判分：通过",
                      "en": "Official: PASS"
                    }
                  }
                },
                {
                  "key": "grounded",
                  "label": {
                    "zh": "必须查到依据才算对",
                    "en": "Must find evidence to pass"
                  },
                  "big": "148 / 179",
                  "text": {
                    "zh": "31 个（17.3%）是假通过：没查到依据，只是碰巧说了关键词。",
                    "en": "31 (17.3%) are false passes: no evidence, the keyword just happened to appear."
                  },
                  "verdict": {
                    "tone": "fail",
                    "label": {
                      "zh": "按依据判：错误",
                      "en": "With evidence rule: WRONG"
                    }
                  }
                }
              ],
              "legend_real": {
                "zh": "有依据的通过",
                "en": "Pass with evidence"
              },
              "legend_false": {
                "zh": "假通过",
                "en": "False pass"
              },
              "readout_title": {
                "zh": "算作通过",
                "en": "Counted as passing"
              },
              "audit": {
                "zh": "人工蒙眼复查：自动标出的 16 个假通过里，15 个确认属实（93.8%）。",
                "en": "Blind human re-check: 15 of the 16 flagged false passes were confirmed (93.8%)."
              },
              "specimen": {
                "title": {
                  "zh": "一个真实例子",
                  "en": "A real example"
                },
                "rows": [
                  {
                    "icon": "chat",
                    "key": {
                      "zh": "问题",
                      "en": "Question"
                    },
                    "val": {
                      "zh": "我今年多大了？",
                      "en": "How old am I?"
                    }
                  },
                  {
                    "icon": "notebook",
                    "key": {
                      "zh": "记忆里写着",
                      "en": "Memory says"
                    },
                    "val": {
                      "zh": "Michael, 35yo（答案就在眼前）",
                      "en": "Michael, 35yo (the answer is right there)"
                    }
                  },
                  {
                    "icon": "search",
                    "key": {
                      "zh": "又被塞进",
                      "en": "Then added"
                    },
                    "val": {
                      "zh": "5 页不相关的记录",
                      "en": "5 unrelated pages"
                    }
                  },
                  {
                    "icon": "pen",
                    "key": {
                      "zh": "模型回答",
                      "en": "Model replies"
                    },
                    "val": {
                      "zh": "“I do not know”，只在解释里顺带提到了 [[35]]",
                      "en": "“I do not know”, mentioning [[35]] only in passing"
                    }
                  }
                ]
              }
            }
          },
          {
            "key": "cap",
            "icon": "gauge",
            "label": {
              "zh": "1 万字上限漏洞",
              "en": "10,000-character cap bug"
            },
            "widget": {
              "type": "cap",
              "caption": {
                "zh": "摘要式记忆本该最多 1 万字，但官方代码只检查“新加的部分”，总长度可以无限变长。",
                "en": "Summary memory should stay under 10,000 characters, but the official code only checks the newly added part, so the total can grow without limit."
              },
              "control_label": {
                "zh": "代码版本",
                "en": "Code version"
              },
              "default": "native",
              "cap": 10000,
              "axis_max": 44000,
              "cap_label": {
                "zh": "上限 1 万字",
                "en": "10,000-char cap"
              },
              "legend_len": {
                "zh": "最终摘要长度",
                "en": "Final summary length"
              },
              "over_label": {
                "zh": "超出上限的部分",
                "en": "Above the cap"
              },
              "unit": {
                "zh": "字",
                "en": "chars"
              },
              "modes": [
                {
                  "key": "native",
                  "label": {
                    "zh": "官方原版（有漏洞）",
                    "en": "Official code (buggy)"
                  }
                },
                {
                  "key": "strict",
                  "label": {
                    "zh": "修复后（严格 ≤ 1 万字）",
                    "en": "Fixed (≤ 10,000 chars)"
                  }
                }
              ],
              "scenarios": [
                {
                  "label": {
                    "zh": "学生日常",
                    "en": "Student"
                  },
                  "native": 41972,
                  "strict": 9671
                },
                {
                  "label": {
                    "zh": "个人理财",
                    "en": "Finance"
                  },
                  "native": 29106,
                  "strict": 9666
                },
                {
                  "label": {
                    "zh": "医疗健康",
                    "en": "Health"
                  },
                  "native": 19741,
                  "strict": 9783
                },
                {
                  "label": {
                    "zh": "客服",
                    "en": "Customer"
                  },
                  "native": 11035,
                  "strict": 9808
                }
              ],
              "improved_label": {
                "zh": "改进写法 答对率",
                "en": "Improved prompt, correct"
              },
              "basic_label": {
                "zh": "基础写法 答对率",
                "en": "Basic prompt, correct"
              },
              "verdict_label": {
                "zh": "结论",
                "en": "Conclusion"
              },
              "total": 125,
              "results": {
                "native": {
                  "improved": 95,
                  "basic": 77,
                  "delta": "+14.4 pp",
                  "significant": true,
                  "verdict": {
                    "zh": "看起来改进写法明显更好",
                    "en": "The improved prompt looks clearly better"
                  }
                },
                "strict": {
                  "improved": 69,
                  "basic": 61,
                  "delta": "+6.4 pp",
                  "significant": false,
                  "verdict": {
                    "zh": "差距缩小，已不算明显差异",
                    "en": "The gap shrinks and is no longer significant"
                  }
                }
              },
              "foot": {
                "zh": "漏洞让两种写法的分数都虚高：改进写法多算 26 题，基础写法多算 16 题。",
                "en": "The bug inflates both prompts: 26 extra questions for the improved one, 16 for the basic one."
              }
            }
          }
        ]
      }
    },
    {
      "id": "step-2",
      "n": 2,
      "icon": "wrench",
      "nav": {
        "zh": "常规手段失效",
        "en": "Obvious fixes fail"
      },
      "title": {
        "zh": "第二步：常规手段为何失效——微调伤了通用能力，模型放大到 14B 仍不主动查记忆",
        "en": "Step 2: Why obvious fixes fail: fine-tuning damages general skills, and a 14B model still does not look things up"
      },
      "lead": {
        "zh": "小模型几乎不去翻记忆库，最直接的两招——训练它去查、换个更大的模型——都没解决问题，只有把资料直接递到它面前才有效。",
        "en": "Small models hardly ever look in their memory; the two obvious fixes, training them to look or using a bigger model, did not work, and only handing them the material did."
      },
      "widget": {
        "type": "tabs",
        "title": {
          "zh": "两种常规补救的效果",
          "en": "What the two obvious fixes do"
        },
        "caption": {
          "zh": "左边看“训练模型去查”，右边看“换更大的模型”。",
          "en": "First tab: train the model to look. Second tab: use a bigger model."
        },
        "tabs": [
          {
            "key": "tune",
            "icon": "wrench",
            "label": {
              "zh": "改参数微调的副作用",
              "en": "Side effects of fine-tuning"
            },
            "widget": {
              "type": "method_compare",
              "caption": {
                "zh": "选一种做法，看它在“记忆问答”和“原有本领”上的表现（模型均为 Qwen3-8B）。",
                "en": "Pick an approach and see how it does on memory questions and on its existing skills (all Qwen3-8B)."
              },
              "default": "finetune",
              "options": [
                {
                  "key": "original",
                  "icon": "chat",
                  "name": {
                    "zh": "原版模型",
                    "en": "Original model"
                  },
                  "desc": {
                    "zh": "什么都不改",
                    "en": "Unchanged"
                  },
                  "verdict": {
                    "zh": "记忆题几乎全错（2/30）。",
                    "en": "Gets almost every memory question wrong (2/30)."
                  },
                  "tone": "muted"
                },
                {
                  "key": "finetune",
                  "icon": "wrench",
                  "name": {
                    "zh": "改参数微调",
                    "en": "Fine-tuned"
                  },
                  "desc": {
                    "zh": "专门训练它去查记忆",
                    "en": "Trained to look in memory"
                  },
                  "verdict": {
                    "zh": "记忆题好了一点（9/30），原有本领却从 11/24 掉到 1/24，新对话里几乎不再写记忆。",
                    "en": "Memory improves a bit (9/30), but existing skills fall from 11/24 to 1/24, and it nearly stops writing memory in new chats."
                  },
                  "tone": "neg"
                },
                {
                  "key": "assist",
                  "icon": "hand",
                  "name": {
                    "zh": "不训练，帮它查资料",
                    "en": "No training, look up for it"
                  },
                  "desc": {
                    "zh": "提前查好相关记录递给它",
                    "en": "Find relevant notes and hand them over"
                  },
                  "verdict": {
                    "zh": "记忆题升到 11/30，原有本领完全保住（11/24）。",
                    "en": "Memory rises to 11/30 and existing skills stay intact (11/24)."
                  },
                  "tone": "pos"
                }
              ],
              "metrics": [
                {
                  "label": {
                    "zh": "记忆问答（30 道练习题）",
                    "en": "Memory questions (30 practice items)"
                  },
                  "sub": {
                    "zh": "越高越好",
                    "en": "Higher is better"
                  },
                  "max": 30,
                  "values": {
                    "original": 2,
                    "finetune": 9,
                    "assist": 11
                  }
                },
                {
                  "label": {
                    "zh": "原有本领（24 道没见过的通用任务）",
                    "en": "Existing skills (24 unseen general tasks)"
                  },
                  "sub": {
                    "zh": "掉了就说明伤到了模型",
                    "en": "A drop means the model was damaged"
                  },
                  "max": 24,
                  "values": {
                    "original": 11,
                    "finetune": 1,
                    "assist": 11
                  }
                }
              ]
            }
          },
          {
            "key": "scale",
            "icon": "expand",
            "label": {
              "zh": "模型放大 1.75 倍也没用",
              "en": "1.75× bigger does not help"
            },
            "widget": {
              "type": "scale",
              "caption": {
                "zh": "125 道没见过的考题。对比：模型自己查 vs 帮它查好资料。",
                "en": "125 unseen test questions. Compare: the model looks on its own vs we look things up for it."
              },
              "control_label": {
                "zh": "记忆库类型",
                "en": "Memory type"
              },
              "default": "vector",
              "total": 125,
              "stores": [
                {
                  "key": "kv",
                  "icon": "tag",
                  "label": {
                    "zh": "按标签查的记忆本",
                    "en": "Labeled notebook"
                  },
                  "self_label": {
                    "zh": "自己查",
                    "en": "On its own"
                  },
                  "help_label": {
                    "zh": "帮它查好",
                    "en": "Looked up for it"
                  },
                  "models": [
                    {
                      "name": "Qwen3-8B",
                      "self": 20,
                      "help": 48,
                      "lookups": 7
                    },
                    {
                      "name": "Qwen3-14B",
                      "self": 19,
                      "help": 50,
                      "lookups": 9
                    },
                    {
                      "name": "xLAM-2-8B",
                      "self": 19,
                      "help": 41,
                      "lookups": null
                    }
                  ],
                  "note": {
                    "zh": "放大到 14B，自己查时 16.0% → 15.2%，几乎不动；帮它查好后，两个 Qwen3 模型都升到 38% 以上。",
                    "en": "At 14B, on its own 16.0% → 15.2%, basically flat; with lookups done for it, both Qwen3 models rise above 38%."
                  }
                },
                {
                  "key": "vector",
                  "icon": "sparkle",
                  "label": {
                    "zh": "按意思搜的记忆库",
                    "en": "Search-by-meaning store"
                  },
                  "self_label": {
                    "zh": "自己查",
                    "en": "On its own"
                  },
                  "help_label": {
                    "zh": "帮它查好",
                    "en": "Looked up for it"
                  },
                  "models": [
                    {
                      "name": "Qwen3-8B",
                      "self": 16,
                      "help": 74,
                      "lookups": 1
                    },
                    {
                      "name": "Qwen3-14B",
                      "self": 18,
                      "help": 76,
                      "lookups": 4
                    },
                    {
                      "name": "xLAM-2-8B",
                      "self": 18,
                      "help": 66,
                      "lookups": null
                    }
                  ],
                  "note": {
                    "zh": "放大到 14B，自己查时 12.8% → 14.4%，125 题里只有 4 题主动查了；帮它查好后跳到 60.8%。",
                    "en": "At 14B, on its own 12.8% → 14.4%, looking things up in only 4 of 125 questions; with lookups done for it, 60.8%."
                  }
                }
              ],
              "lookups_label": {
                "zh": "主动查了 {n} 题",
                "en": "looked up in {n} questions"
              }
            }
          }
        ]
      }
    },
    {
      "id": "step-3",
      "n": 3,
      "icon": "fork",
      "nav": {
        "zh": "多送资料反掉分",
        "en": "More help, worse score"
      },
      "title": {
        "zh": "第三步：同样多送资料，被动的模型提分，爱乱查的模型反而大幅掉分",
        "en": "Step 3: The same extra help lifts passive models but makes an over-eager model score much worse"
      },
      "lead": {
        "zh": "“多送资料”并不保险：同一种替模型提前多次查资料的做法，换到另一个模型家族上直接适得其反。",
        "en": "Giving more material is not a safe bet: the same “look it up in advance, several times” help backfires on a different model family."
      },
      "widget": {
        "type": "reversal",
        "title": {
          "zh": "四个模型：不帮忙 → 提前替它多次查资料",
          "en": "Four models: no help → several lookups done in advance"
        },
        "caption": {
          "zh": "绿色上升、红色下降（125 道考题，按标签查的记忆本）。",
          "en": "Green rises, red falls (125 test questions, labeled notebook)."
        },
        "total": 125,
        "axis_left": {
          "zh": "不帮忙",
          "en": "No help"
        },
        "axis_right": {
          "zh": "提前多查",
          "en": "With help"
        },
        "models": [
          {
            "name": "Qwen3-8B",
            "icon": "pause",
            "type": {
              "zh": "被动：几乎不自己查",
              "en": "Passive: rarely looks"
            },
            "bare": 20,
            "assisted": 48,
            "foot": {
              "zh": "零超时",
              "en": "No timeouts"
            }
          },
          {
            "name": "Qwen3-14B",
            "icon": "pause",
            "type": {
              "zh": "被动：大了也不查",
              "en": "Passive, even when bigger"
            },
            "bare": 19,
            "assisted": 50,
            "foot": {
              "zh": "零超时",
              "en": "No timeouts"
            }
          },
          {
            "name": "xLAM-2-8B",
            "icon": "loop",
            "type": {
              "zh": "爱兜圈：反复查同一处",
              "en": "Loops: re-checks the same spot"
            },
            "bare": 19,
            "assisted": 41,
            "foot": {
              "zh": "超时 2 → 9 题",
              "en": "Timeouts 2 → 9"
            }
          },
          {
            "name": "Mistral-Nemo-12B",
            "icon": "bolt",
            "type": {
              "zh": "过度活跃：查个不停",
              "en": "Over-active: never stops looking"
            },
            "bare": 34,
            "assisted": 20,
            "foot": {
              "zh": "超时交白卷 24 → 59 题",
              "en": "Timed out blank 24 → 59"
            },
            "focus": true
          }
        ],
        "control_label": {
          "zh": "细看 Mistral",
          "en": "Zoom in on Mistral"
        },
        "default": "all",
        "views": [
          {
            "key": "all",
            "label": {
              "zh": "全部 125 题",
              "en": "All 125 questions"
            },
            "kind": "bars",
            "groups": [
              {
                "title": {
                  "zh": "资料送到了的题",
                  "en": "Questions where the evidence arrived"
                },
                "max": 125,
                "good": "up",
                "rows": [
                  {
                    "label": {
                      "zh": "不帮忙",
                      "en": "No help"
                    },
                    "v": 45,
                    "tone": "muted"
                  },
                  {
                    "label": {
                      "zh": "提前多查",
                      "en": "With help"
                    },
                    "v": 65,
                    "tone": "pos"
                  }
                ]
              },
              {
                "title": {
                  "zh": "答对的题",
                  "en": "Questions answered correctly"
                },
                "max": 125,
                "good": "up",
                "rows": [
                  {
                    "label": {
                      "zh": "不帮忙",
                      "en": "No help"
                    },
                    "v": 34,
                    "tone": "muted"
                  },
                  {
                    "label": {
                      "zh": "提前多查",
                      "en": "With help"
                    },
                    "v": 20,
                    "tone": "neg"
                  }
                ]
              }
            ],
            "note": {
              "zh": "资料送到的比例从 36% 升到 52%，答对率却从 27.2% 跌到 16.0%。",
              "en": "Evidence delivery rises from 36% to 52%, yet accuracy falls from 27.2% to 16.0%."
            }
          },
          {
            "key": "shared",
            "label": {
              "zh": "只看两边都拿到资料的 44 题",
              "en": "Only the 44 with evidence in both"
            },
            "kind": "waffle",
            "total": 44,
            "panels": [
              {
                "label": {
                  "zh": "不帮忙",
                  "en": "No help"
                },
                "big": "34 / 44 · 77.3%",
                "segments": [
                  {
                    "n": 34,
                    "tone": "pos",
                    "label": {
                      "zh": "答对",
                      "en": "Correct"
                    }
                  },
                  {
                    "n": 10,
                    "tone": "muted",
                    "label": {
                      "zh": "没答对",
                      "en": "Not correct"
                    }
                  }
                ]
              },
              {
                "label": {
                  "zh": "提前多查",
                  "en": "With help"
                },
                "big": "15 / 44 · 34.1%",
                "segments": [
                  {
                    "n": 15,
                    "tone": "pos",
                    "label": {
                      "zh": "答对",
                      "en": "Correct"
                    }
                  },
                  {
                    "n": 15,
                    "tone": "neg",
                    "label": {
                      "zh": "原本答对，现交白卷",
                      "en": "Was right, now blank"
                    }
                  },
                  {
                    "n": 14,
                    "tone": "muted",
                    "label": {
                      "zh": "其余没答对",
                      "en": "Other not correct"
                    }
                  }
                ]
              }
            ],
            "note": {
              "zh": "资料完全一样，答对率下降 43.2 个百分点，5 个场景全部下降。",
              "en": "Identical evidence, yet accuracy drops 43.2 points, in all 5 scenarios."
            }
          }
        ],
        "foot": {
          "zh": "Mistral 并不弱：不帮忙时它答对 27.2%，高于其他三个；拿到资料后的读懂率达 97.3%。提前多查也让它剩余步数变少、输入变长（3,582 → 4,930 token），具体原因仍待拆清。",
          "en": "Mistral is not weak: with no help it scores 27.2%, above the other three, and understands 97.3% of the evidence it gets. The extra lookups also leave it fewer steps and longer input (3,582 → 4,930 tokens), so the exact cause is still open."
        }
      }
    },
    {
      "id": "step-4",
      "n": 4,
      "icon": "layers",
      "nav": {
        "zh": "问题全貌",
        "en": "Full picture"
      },
      "title": {
        "zh": "第四步：问题全貌——同一个 8B 模型，直接读原始对话能答对 91.2%，走默认记忆链路只有 8.8%",
        "en": "Step 4: The full picture: the same 8B model gets 91.2% reading the raw chat but 8.8% through its default memory pipeline"
      },
      "lead": {
        "zh": "同一批 125 题、同一个模型，只换“怎么记、怎么查”：模型本身读得懂，分数是在记笔记和找资料的环节丢掉的。",
        "en": "Same 125 questions, same model, only the way of noting and finding things changes: the model can read fine, and the points are lost while taking notes and finding material."
      },
      "widget": {
        "type": "ladder",
        "title": {
          "zh": "从“自己记笔记”到“直接读原文”的五级对比",
          "en": "Five levels, from “own notes” to “read the original”"
        },
        "caption": {
          "zh": "可切换看答对率，或看每一级要付出什么。",
          "en": "Switch between accuracy and what each level costs."
        },
        "control_label": {
          "zh": "视角",
          "en": "View"
        },
        "default": "acc",
        "total": 125,
        "views": [
          {
            "key": "acc",
            "label": {
              "zh": "答对率",
              "en": "Accuracy"
            }
          },
          {
            "key": "req",
            "label": {
              "zh": "写入与输入开销",
              "en": "Writing & input cost"
            }
          }
        ],
        "req_labels": {
          "writer": {
            "zh": "谁记笔记",
            "en": "Who writes notes"
          },
          "retrieval": {
            "zh": "怎么找资料",
            "en": "How it finds material"
          },
          "input": {
            "zh": "要读多少字",
            "en": "How much it reads"
          }
        },
        "levels": [
          {
            "icon": "notebook",
            "name": {
              "zh": "自己记、自己查",
              "en": "Own notes, own lookups"
            },
            "sub": {
              "zh": "默认做法",
              "en": "Default setup"
            },
            "v": 11,
            "tone": "muted",
            "req": {
              "writer": {
                "text": {
                  "zh": "8B 自己记",
                  "en": "8B writes"
                },
                "tone": "neg"
              },
              "retrieval": {
                "text": {
                  "zh": "自己决定查不查",
                  "en": "Decides on its own"
                },
                "tone": ""
              },
              "input": {
                "text": {
                  "zh": "—",
                  "en": "—"
                },
                "tone": ""
              }
            }
          },
          {
            "icon": "notebook_search",
            "name": {
              "zh": "自己记 + 帮它查",
              "en": "Own notes + lookup help"
            },
            "sub": {
              "zh": "只有 28.8% 的题关键信息记全了",
              "en": "Key facts fully noted for only 28.8% of questions"
            },
            "v": 30,
            "tone": "accent",
            "req": {
              "writer": {
                "text": {
                  "zh": "8B 自己记",
                  "en": "8B writes"
                },
                "tone": "neg"
              },
              "retrieval": {
                "text": {
                  "zh": "替它查一次",
                  "en": "One lookup done for it"
                },
                "tone": ""
              },
              "input": {
                "text": {
                  "zh": "—",
                  "en": "—"
                },
                "tone": ""
              }
            }
          },
          {
            "icon": "star",
            "name": {
              "zh": "强模型记 + 帮它查",
              "en": "Strong model’s notes + lookup help"
            },
            "sub": {
              "zh": "笔记质量更好",
              "en": "Better notes"
            },
            "v": 74,
            "tone": "accent",
            "req": {
              "writer": {
                "text": {
                  "zh": "外部强模型代记",
                  "en": "A strong model writes"
                },
                "tone": ""
              },
              "retrieval": {
                "text": {
                  "zh": "替它查一次",
                  "en": "One lookup done for it"
                },
                "tone": ""
              },
              "input": {
                "text": {
                  "zh": "—",
                  "en": "—"
                },
                "tone": ""
              }
            }
          },
          {
            "icon": "chat_search",
            "name": {
              "zh": "不记笔记，直接搜原始聊天",
              "en": "No notes, search the raw chat"
            },
            "sub": {
              "zh": "只取最相关的 3 段",
              "en": "Only the 3 most relevant passages"
            },
            "v": 87,
            "tone": "pos",
            "key": true,
            "req": {
              "writer": {
                "text": {
                  "zh": "不用记",
                  "en": "No writing"
                },
                "tone": "pos"
              },
              "retrieval": {
                "text": {
                  "zh": "按意思搜一次",
                  "en": "One meaning search"
                },
                "tone": "pos"
              },
              "input": {
                "text": {
                  "zh": "比读全文少 22 倍",
                  "en": "22× less than full text"
                },
                "tone": "pos"
              }
            }
          },
          {
            "icon": "book",
            "name": {
              "zh": "整本聊天记录直接读",
              "en": "Read the whole chat"
            },
            "sub": {
              "zh": "能达到的上限",
              "en": "The ceiling"
            },
            "v": 114,
            "tone": "ink",
            "req": {
              "writer": {
                "text": {
                  "zh": "不用记",
                  "en": "No writing"
                },
                "tone": "pos"
              },
              "retrieval": {
                "text": {
                  "zh": "不用查",
                  "en": "No lookup"
                },
                "tone": "pos"
              },
              "input": {
                "text": {
                  "zh": "全部读完（最长）",
                  "en": "Reads everything (longest)"
                },
                "tone": "neg"
              }
            }
          }
        ],
        "foot": {
          "zh": "直接搜原文时没答对的 29 题里，26 题是没搜到对的那几段（其中 22 题给全文就能答对）：瓶颈在“找对、递对资料”，不在模型聪不聪明。",
          "en": "Of the 29 misses when searching the raw chat, 26 came from not finding the right passages (22 of them are answered once the full text is given): the bottleneck is finding and handing over the right material, not model intelligence."
        }
      }
    }
  ],
  "future": {
    "title": {
      "zh": "接下来要做的",
      "en": "What comes next"
    },
    "items": [
      {
        "icon": "flask",
        "text": {
          "zh": "拆清原因：资料“直接递给模型”和“包装成查询记录递给模型”到底差在哪。",
          "en": "Pin down the cause: handing evidence over directly vs wrapped as lookup history."
        }
      },
      {
        "icon": "grid",
        "text": {
          "zh": "换更多开源模型，总结“怎样递资料才安全”的通用规则。",
          "en": "Test more open models and work out general rules for handing over evidence safely."
        }
      },
      {
        "icon": "clock",
        "text": {
          "zh": "在更长、更新更频繁的聊天记录上，检验结论是否依然成立。",
          "en": "Check that the conclusions hold on longer, more frequently updated chat histories."
        }
      }
    ]
  },
  "footnote": {
    "title": {
      "zh": "严谨性说明（点击展开）",
      "en": "Rigor notes (click to expand)"
    },
    "lines": [
      {
        "zh": "覆盖 3 个开源模型家族的 4 个模型，另用 DeepSeek-Flash 作外部参照；125 道考题在方案定好后只跑一次。",
        "en": "4 models from 3 open model families, plus DeepSeek-Flash as an external reference; the 125 test questions were run once, after the protocol was fixed."
      },
      {
        "zh": "80 题人工蒙眼复核：判断一致率 88.75%，假通过确认 15/16；在 44 道官方通过题上自动判 28、人工判 26，不宣称零误差；按意思搜的模块一致性最低（κ = 0.60）。",
        "en": "80-question blind human check: 88.75% agreement, 15/16 false passes confirmed; on 44 official passes, automatic 28 vs human 26, so we do not claim zero error; agreement is lowest for the meaning-search module (κ = 0.60)."
      },
      {
        "zh": "按标签查的记忆本上，Qwen3-8B 的提升逐题检验显著，但按 5 个场景整体检验 p = 0.0829。",
        "en": "On the labeled notebook, Qwen3-8B’s gain is significant question by question, but p = 0.0829 when tested by the 5 scenarios."
      },
      {
        "zh": "直接搜原文对“强模型记 + 帮它查”与 DeepSeek-Flash 只是数值领先（p = 0.0725 / 0.0854），未达统计显著。",
        "en": "Searching the raw chat leads “strong model’s notes + lookup help” and DeepSeek-Flash only numerically (p = 0.0725 / 0.0854), not significantly."
      },
      {
        "zh": "全部结论来自 BFCL v4 中相对静态的多轮对话场景，更长、更新更频繁的历史有待下一步验证。",
        "en": "All conclusions come from relatively static multi-turn scenarios in BFCL v4; longer, more frequently updated histories are still to be tested."
      }
    ]
  }
};
