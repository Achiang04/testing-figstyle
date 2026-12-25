# Screen: Science Details (393x1464)

Build this screen using the project's existing framework and conventions.
- Use the values in this spec exactly. Don't guess spacing, fonts or colors.
- Reuse the project's existing components and tokens first (tokens: ../../tokens/). For each component
  listed below, read its file and build it only if it doesn't exist.
- Use the icon and image files at the given `asset` paths. No placeholders.
- Compare your result with [Science_Details-16006_121751.png](Science_Details-16006_121751.png). If they disagree, this spec wins for
  values; report the difference.

## Components
- [iPhone Status bar](../../components/iPhone_Status_bar-738_8410.json)
- [(M) Header](../../components/-M-_Header-745_10233.json)
- [Header](../../components/Header-1037_15338.json)
- [(M)Card Details Title](../../components/-M-Card_Details_Title-6802_37191.json)
- [Text](../../components/Text-933_22678.json)
- [(M) Text](../../components/-M-_Text-1081_15681.json)
- [(M) Button](../../components/-M-_Button-899_10231.json)
- [Button](../../components/Button-738_8393.json)
- [(M) Comments Section](../../components/-M-_Comments_Section-13390_50806.json)
- [(M) Divider](../../components/-M-_Divider-934_14003.json)
- [Comments](../../components/Comments-10205_60694.json)
- [NEW AVATAR](../../components/NEW_AVATAR-16131_24874.json)
- [Stats Icon Stack](../../components/Stats_Icon_Stack-808_18242.json)

## Modals opened from here
None found.

## Layout
```json
{
  "layer": "Science Details",
  "type": "FRAME",
  "size": "393x1464",
  "layout": {
    "direction": "column",
    "gap": "0px",
    "padding": "0px 0px 0px 0px",
    "justifyContent": "flex-start",
    "alignItems": "flex-start",
    "sizing": "H:FIXED V:HUG"
  },
  "styles": {
    "gradient": "linear-gradient(180deg, #133463 0%, #0A1E40 46%, #081734 100%)",
    "overflow": "hidden"
  },
  "children": [
    {
      "layer": "iPhone Status bar",
      "type": "INSTANCE",
      "size": "393x60",
      "component": {
        "name": "iPhone Status bar",
        "file": "components/iPhone_Status_bar-738_8410.json",
        "properties": {}
      },
      "layout": {
        "direction": "row",
        "gap": "232px",
        "padding": "16px 24px 24px 24px",
        "justifyContent": "space-between",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "styles": {
        "overflow": "hidden"
      },
      "children": [
        {
          "layer": "time",
          "type": "TEXT",
          "size": "38x20",
          "typography": {
            "text": "19:02",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "19:02"
              }
            ]
          }
        },
        {
          "layer": "reception",
          "type": "BOOLEAN_OPERATION",
          "size": "17.2x10.4",
          "asset": "../../assets/reception-56b5376b.svg"
        },
        {
          "layer": "wifi",
          "type": "VECTOR",
          "size": "17.1x12.3",
          "asset": "../../assets/wifi-b09391d3.svg"
        },
        {
          "layer": "_battery",
          "type": "INSTANCE",
          "size": "25.3x11.9",
          "asset": "../../assets/_battery-7f063ff4.svg"
        }
      ]
    },
    {
      "layer": "(M) Header",
      "type": "INSTANCE",
      "size": "393x46",
      "component": {
        "name": "(M) Header",
        "file": "components/-M-_Header-745_10233.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "10px",
        "padding": "0px 24px 24px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:HUG V:HUG"
      },
      "children": [
        {
          "layer": "Header",
          "type": "INSTANCE",
          "size": "345x22",
          "component": {
            "name": "Header",
            "file": "components/Header-1037_15338.json",
            "properties": {
              "Property 1": "Backward + Logo"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "4px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "center",
            "alignItems": "flex-start",
            "sizing": "H:FIXED V:FIXED"
          },
          "children": [
            {
              "layer": "Arrow",
              "type": "INSTANCE",
              "size": "24x24",
              "asset": "../../assets/arrow-82ebfdc5.svg"
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "21x21",
              "asset": "../../assets/svg-330817b1.svg"
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "21x21",
              "asset": "../../assets/svg-323e6b13.svg"
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "21x21",
              "asset": "../../assets/svg-3f8c3a71.svg"
            }
          ]
        }
      ]
    },
    {
      "layer": "(M)Card Details Title",
      "type": "INSTANCE",
      "size": "393x215",
      "component": {
        "name": "(M)Card Details Title",
        "file": "components/-M-Card_Details_Title-6802_37191.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "14px",
        "padding": "0px 24px 18px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "SCIENCE",
          "type": "TEXT",
          "size": "50x16",
          "typography": {
            "text": "SCIENCE",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 700 12px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#25E9FF",
                "text": "SCIENCE"
              }
            ]
          }
        },
        {
          "layer": "·",
          "type": "TEXT",
          "size": "5x16",
          "typography": {
            "text": "·",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 12px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.45)",
                "text": "·"
              }
            ]
          }
        },
        {
          "layer": "JACC",
          "type": "TEXT",
          "size": "19x7",
          "typography": {
            "text": "JACC",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 7px",
                "lineHeight": "7px",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "JACC"
              }
            ]
          }
        },
        {
          "layer": "J. Am. Coll. Cardiology",
          "type": "TEXT",
          "size": "135x17",
          "typography": {
            "text": "J. Am. Coll. Cardiology",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "J. Am. Coll. Cardiology"
              }
            ]
          }
        },
        {
          "layer": "Text",
          "type": "INSTANCE",
          "size": "345x105",
          "component": {
            "name": "Text",
            "file": "components/Text-933_22678.json",
            "properties": {
              "Property 1": "Title"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "children": [
            {
              "layer": "Title",
              "type": "TEXT",
              "size": "345x105",
              "typography": {
                "text": "Five-Year Outcomes of\nTAVR vs Surgery in Low-\nRisk Aortic Stenosis",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 30px",
                    "lineHeight": "35px",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Five-Year Outcomes of\nTAVR vs Surgery in Low-\nR..."
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Date",
          "type": "TEXT",
          "size": "332x40",
          "typography": {
            "text": "Paul Sorajja, Mackram Eleid, Amir Lerman, and 11\nothers · 13 Mar 2026",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Paul Sorajja, Mackram Eleid, Amir Lerman, and 1..."
              }
            ]
          }
        }
      ]
    },
    {
      "layer": "Container",
      "type": "FRAME",
      "size": "393x47",
      "layout": {
        "direction": "row",
        "gap": "16px",
        "padding": "0px 24px 30px 24px",
        "justifyContent": "flex-start",
        "alignItems": "center",
        "sizing": "H:FILL V:HUG"
      },
      "children": [
        {
          "layer": "Container",
          "type": "FRAME",
          "size": "34x17",
          "layout": {
            "direction": "row",
            "gap": "4px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "children": [
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-b2045abd.svg"
            },
            {
              "layer": "71",
              "type": "TEXT",
              "size": "15x17",
              "typography": {
                "text": "71",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "71"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Container",
          "type": "FRAME",
          "size": "27x17",
          "layout": {
            "direction": "row",
            "gap": "4px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "children": [
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-c1bc31b3.svg"
            },
            {
              "layer": "8",
              "type": "TEXT",
              "size": "8x17",
              "typography": {
                "text": "8",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "8"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Container",
          "type": "FRAME",
          "size": "41x17",
          "layout": {
            "direction": "row",
            "gap": "4px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "children": [
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "22x17",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Margin",
          "type": "FRAME",
          "size": "195x15",
          "layout": {
            "direction": "column",
            "gap": "0px",
            "padding": "0px 0px 0px 152.31199645996094px",
            "justifyContent": "flex-start",
            "alignItems": "flex-end",
            "sizing": "H:FILL V:HUG"
          },
          "children": [
            {
              "layer": "Container",
              "type": "FRAME",
              "size": "44x15",
              "layout": {
                "direction": "row",
                "gap": "14px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:HUG V:HUG"
              },
              "children": [
                {
                  "layer": "Container",
                  "type": "FRAME",
                  "size": "15x15",
                  "asset": "../../assets/container-4ea8990e.svg"
                },
                {
                  "layer": "Container",
                  "type": "FRAME",
                  "size": "15x15",
                  "asset": "../../assets/container-cd75f366.svg"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "layer": "(M) Text",
      "type": "INSTANCE",
      "size": "393x270",
      "component": {
        "name": "(M) Text",
        "file": "components/-M-_Text-1081_15681.json",
        "properties": {
          "Property 1": "Regular + See more"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "16px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "center",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Title",
          "type": "TEXT",
          "size": "345x17",
          "typography": {
            "text": "ABSTRACT",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "ABSTRACT"
              }
            ]
          }
        },
        {
          "layer": "Body",
          "type": "TEXT",
          "size": "345x221",
          "typography": {
            "text": "Among low-risk patients with severe aortic\nstenosis randomized to transcatheter or\nsurgical valve replacement, five-year all-\ncause mortality and disabling stroke\nremained statistically non-inferior between\nthe two arms. Valve hemodynamics stayed\ndurable, and rates of structural valve\ndeterioration were low in both groups.",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 17px",
                "lineHeight": "28px",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Among low-risk patients with severe aortic\nsten..."
              }
            ]
          }
        }
      ]
    },
    {
      "layer": "(M) Text",
      "type": "INSTANCE",
      "size": "393x192",
      "component": {
        "name": "(M) Text",
        "file": "components/-M-_Text-1081_15681.json",
        "properties": {
          "Property 1": "Abstract (small)"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "8px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "center",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "KEY POINTS",
          "type": "TEXT",
          "size": "345x17",
          "typography": {
            "text": "KEY POINTS",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "KEY POINTS"
              }
            ]
          }
        },
        {
          "layer": "No significant difference in the composite of death or disabling stroke at five years.",
          "type": "TEXT",
          "size": "292x40",
          "absolutePosition": {
            "top": 2,
            "left": 16,
            "right": 37,
            "bottom": 3
          },
          "typography": {
            "text": "No significant difference in the composite of\ndeath or disabling stroke at five years.",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "No significant difference in the composite of\nd..."
              }
            ]
          }
        },
        {
          "layer": "Durable valve hemodynamics with low structural deterioration in both arms.",
          "type": "TEXT",
          "size": "327x40",
          "absolutePosition": {
            "top": 2,
            "left": 16,
            "right": 2,
            "bottom": 3
          },
          "typography": {
            "text": "Durable valve hemodynamics with low structural\ndeterioration in both arms.",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Durable valve hemodynamics with low structural\n..."
              }
            ]
          }
        },
        {
          "layer": "Permanent pacemaker implantation remained more frequent after the transcatheter approach.",
          "type": "TEXT",
          "size": "325x40",
          "absolutePosition": {
            "top": 2,
            "left": 16,
            "right": 4,
            "bottom": 3
          },
          "typography": {
            "text": "Permanent pacemaker implantation remained\nmore frequent after the transcatheter approach.",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 400 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Permanent pacemaker implantation remained\nmore ..."
              }
            ]
          }
        }
      ]
    },
    {
      "layer": "(M) Button",
      "type": "INSTANCE",
      "size": "393x68",
      "component": {
        "name": "(M) Button",
        "file": "components/-M-_Button-899_10231.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "10px",
        "padding": "12px 24px 12px 24px",
        "justifyContent": "flex-end",
        "alignItems": "center",
        "sizing": "H:HUG V:HUG"
      },
      "styles": {
        "overflow": "hidden"
      },
      "children": [
        {
          "layer": "Button",
          "type": "INSTANCE",
          "size": "345x44",
          "component": {
            "name": "Button",
            "file": "components/Button-738_8393.json",
            "properties": {
              "Property 1": "Read More"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "10px",
            "padding": "13px 136px 13px 136px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:FIXED V:FIXED"
          },
          "styles": {
            "backgroundColor": "rgba(30, 107, 230, 0.16)",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
          },
          "children": [
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "17x17",
              "asset": "../../assets/svg-371cef0f.svg"
            },
            {
              "layer": "Login",
              "type": "TEXT",
              "size": "205x20",
              "typography": {
                "text": "Read the full text on JACC.org",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 600 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#9FC0FF",
                    "text": "Read the full text on JACC.org"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "(M) Comments Section",
      "type": "INSTANCE",
      "size": "393x498",
      "component": {
        "name": "(M) Comments Section",
        "file": "components/-M-_Comments_Section-13390_50806.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "16px",
        "padding": "20px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "DISCUSSION",
          "type": "TEXT",
          "size": "75x17",
          "typography": {
            "text": "DISCUSSION",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "DISCUSSION"
              }
            ]
          }
        },
        {
          "layer": "·",
          "type": "TEXT",
          "size": "5x17",
          "typography": {
            "text": "·",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "·"
              }
            ]
          }
        },
        {
          "layer": "12",
          "type": "TEXT",
          "size": "200x17",
          "typography": {
            "text": "12",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "rgba(255, 255, 255, 0.6)",
                "text": "12"
              }
            ]
          }
        },
        {
          "layer": "See All",
          "type": "TEXT",
          "size": "41x17",
          "typography": {
            "text": "See All",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 13px",
                "lineHeight": "normal",
                "letterSpacing": "0px",
                "color": "#F2C94C",
                "text": "See All"
              }
            ]
          }
        },
        {
          "layer": "(M) Divider",
          "type": "INSTANCE",
          "size": "345x0",
          "component": {
            "name": "(M) Divider",
            "file": "components/-M-_Divider-934_14003.json",
            "properties": {
              "Property 1": "Normal Spacing"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "children": [
            {
              "layer": "Line 5",
              "type": "LINE",
              "size": "345x0",
              "asset": "../../assets/line-5-4800c0a4.svg"
            }
          ]
        },
        {
          "layer": "Comments",
          "type": "INSTANCE",
          "size": "345x127",
          "component": {
            "name": "Comments",
            "file": "components/Comments-10205_60694.json",
            "properties": {
              "Property 1": "White"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "NEW AVATAR",
              "type": "INSTANCE",
              "size": "38x38",
              "component": {
                "name": "NEW AVATAR",
                "file": "components/NEW_AVATAR-16131_24874.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "0px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "center",
                "alignItems": "center",
                "sizing": "H:FIXED V:FIXED"
              },
              "styles": {
                "gradient": "linear-gradient(180deg, #4C8DFF 0%, #1A4FA0 100%)",
                "borderRadius": 22.5625
              },
              "children": [
                {
                  "layer": "DP",
                  "type": "TEXT",
                  "size": "18x19",
                  "typography": {
                    "text": "DP",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 700 14px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "#FFFFFF",
                        "text": "DP"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Dr. Douglas Packer",
              "type": "TEXT",
              "size": "128x20",
              "typography": {
                "text": "Dr. Douglas Packer",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Dr. Douglas Packer"
                  }
                ]
              }
            },
            {
              "layer": "Electrophysiology · Mayo Clinic",
              "type": "TEXT",
              "size": "299x16",
              "typography": {
                "text": "Electrophysiology · Mayo Clinic",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Electrophysiology · Mayo Clinic"
                  }
                ]
              }
            },
            {
              "layer": "The pacemaker signal is what I keep coming back to when counseling younger low-risk patients.",
              "type": "TEXT",
              "size": "299x60",
              "typography": {
                "text": "The pacemaker signal is what I keep coming\nback to when counseling younger low-risk\npatients.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "The pacemaker signal is what I keep coming\nback..."
                  }
                ]
              }
            },
            {
              "layer": "Stats Icon Stack",
              "type": "INSTANCE",
              "size": "299x17",
              "component": {
                "name": "Stats Icon Stack",
                "file": "components/Stats_Icon_Stack-808_18242.json",
                "properties": {
                  "Property 1": "Small"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "16px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:FILL V:HUG"
              },
              "children": [
                {
                  "layer": "↑ 14",
                  "type": "TEXT",
                  "size": "25x17",
                  "typography": {
                    "text": "↑ 14",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "↑ 14"
                      }
                    ]
                  }
                },
                {
                  "layer": "Reply",
                  "type": "TEXT",
                  "size": "33x17",
                  "typography": {
                    "text": "Reply",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "Reply"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        },
        {
          "layer": "Comments",
          "type": "INSTANCE",
          "size": "345x127",
          "component": {
            "name": "Comments",
            "file": "components/Comments-10205_60694.json",
            "properties": {
              "Property 1": "White"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "NEW AVATAR",
              "type": "INSTANCE",
              "size": "38x38",
              "component": {
                "name": "NEW AVATAR",
                "file": "components/NEW_AVATAR-16131_24874.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "0px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "center",
                "alignItems": "center",
                "sizing": "H:FIXED V:FIXED"
              },
              "styles": {
                "gradient": "linear-gradient(180deg, #4C8DFF 0%, #1A4FA0 100%)",
                "borderRadius": 22.5625
              },
              "children": [
                {
                  "layer": "DP",
                  "type": "TEXT",
                  "size": "18x19",
                  "typography": {
                    "text": "DP",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 700 14px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "#FFFFFF",
                        "text": "DP"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Dr. Douglas Packer",
              "type": "TEXT",
              "size": "128x20",
              "typography": {
                "text": "Dr. Douglas Packer",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Dr. Douglas Packer"
                  }
                ]
              }
            },
            {
              "layer": "Electrophysiology · Mayo Clinic",
              "type": "TEXT",
              "size": "299x16",
              "typography": {
                "text": "Electrophysiology · Mayo Clinic",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Electrophysiology · Mayo Clinic"
                  }
                ]
              }
            },
            {
              "layer": "The pacemaker signal is what I keep coming back to when counseling younger low-risk patients.",
              "type": "TEXT",
              "size": "299x60",
              "typography": {
                "text": "The pacemaker signal is what I keep coming\nback to when counseling younger low-risk\npatients.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "The pacemaker signal is what I keep coming\nback..."
                  }
                ]
              }
            },
            {
              "layer": "Stats Icon Stack",
              "type": "INSTANCE",
              "size": "299x17",
              "component": {
                "name": "Stats Icon Stack",
                "file": "components/Stats_Icon_Stack-808_18242.json",
                "properties": {
                  "Property 1": "Small"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "16px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:FILL V:HUG"
              },
              "children": [
                {
                  "layer": "↑ 14",
                  "type": "TEXT",
                  "size": "25x17",
                  "typography": {
                    "text": "↑ 14",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "↑ 14"
                      }
                    ]
                  }
                },
                {
                  "layer": "Reply",
                  "type": "TEXT",
                  "size": "33x17",
                  "typography": {
                    "text": "Reply",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "Reply"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        },
        {
          "layer": "Comments",
          "type": "INSTANCE",
          "size": "345x127",
          "component": {
            "name": "Comments",
            "file": "components/Comments-10205_60694.json",
            "properties": {
              "Property 1": "White"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "NEW AVATAR",
              "type": "INSTANCE",
              "size": "38x38",
              "component": {
                "name": "NEW AVATAR",
                "file": "components/NEW_AVATAR-16131_24874.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "0px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "center",
                "alignItems": "center",
                "sizing": "H:FIXED V:FIXED"
              },
              "styles": {
                "gradient": "linear-gradient(180deg, #4C8DFF 0%, #1A4FA0 100%)",
                "borderRadius": 22.5625
              },
              "children": [
                {
                  "layer": "DP",
                  "type": "TEXT",
                  "size": "18x19",
                  "typography": {
                    "text": "DP",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 700 14px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "#FFFFFF",
                        "text": "DP"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Dr. Douglas Packer",
              "type": "TEXT",
              "size": "128x20",
              "typography": {
                "text": "Dr. Douglas Packer",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Dr. Douglas Packer"
                  }
                ]
              }
            },
            {
              "layer": "Electrophysiology · Mayo Clinic",
              "type": "TEXT",
              "size": "299x16",
              "typography": {
                "text": "Electrophysiology · Mayo Clinic",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Electrophysiology · Mayo Clinic"
                  }
                ]
              }
            },
            {
              "layer": "The pacemaker signal is what I keep coming back to when counseling younger low-risk patients.",
              "type": "TEXT",
              "size": "299x60",
              "typography": {
                "text": "The pacemaker signal is what I keep coming\nback to when counseling younger low-risk\npatients.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "The pacemaker signal is what I keep coming\nback..."
                  }
                ]
              }
            },
            {
              "layer": "Stats Icon Stack",
              "type": "INSTANCE",
              "size": "299x17",
              "component": {
                "name": "Stats Icon Stack",
                "file": "components/Stats_Icon_Stack-808_18242.json",
                "properties": {
                  "Property 1": "Small"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "16px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:FILL V:HUG"
              },
              "children": [
                {
                  "layer": "↑ 14",
                  "type": "TEXT",
                  "size": "25x17",
                  "typography": {
                    "text": "↑ 14",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "↑ 14"
                      }
                    ]
                  }
                },
                {
                  "layer": "Reply",
                  "type": "TEXT",
                  "size": "33x17",
                  "typography": {
                    "text": "Reply",
                    "textAlign": "left",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 13px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.6)",
                        "text": "Reply"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "layer": "(M) Button",
      "type": "INSTANCE",
      "size": "393x68",
      "component": {
        "name": "(M) Button",
        "file": "components/-M-_Button-899_10231.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "10px",
        "padding": "12px 24px 12px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "styles": {
        "backgroundColor": "#08142C",
        "overflow": "hidden"
      },
      "children": [
        {
          "layer": "Button",
          "type": "INSTANCE",
          "size": "345x44",
          "component": {
            "name": "Button",
            "file": "components/Button-738_8393.json",
            "properties": {
              "Property 1": "Comments"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "4px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "Add a comment...",
              "type": "TEXT",
              "size": "229x20",
              "typography": {
                "text": "Add a comment...",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Add a comment..."
                  }
                ]
              }
            },
            {
              "layer": "Button",
              "type": "INSTANCE",
              "size": "68x44",
              "component": {
                "name": "Button",
                "file": "components/Button-738_8393.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "8px",
                "padding": "10px 16px 10px 16px",
                "justifyContent": "center",
                "alignItems": "center",
                "sizing": "H:FIXED V:FIXED"
              },
              "styles": {
                "borderRadius": 100,
                "overflow": "hidden"
              },
              "children": [
                {
                  "layer": "Login",
                  "type": "TEXT",
                  "size": "30x20",
                  "typography": {
                    "text": "Post",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 600 15px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Post"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```
