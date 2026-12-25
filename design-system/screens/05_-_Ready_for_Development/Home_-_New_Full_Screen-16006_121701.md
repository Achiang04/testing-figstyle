# Screen: Home - New Full Screen (393x1668)

Build this screen using the project's existing framework and conventions.
- Use the values in this spec exactly. Don't guess spacing, fonts or colors.
- Reuse the project's existing components and tokens first (tokens: ../../tokens/). For each component
  listed below, read its file and build it only if it doesn't exist.
- Use the icon and image files at the given `asset` paths. No placeholders.
- Compare your result with [Home_-_New_Full_Screen-16006_121701.png](Home_-_New_Full_Screen-16006_121701.png). If they disagree, this spec wins for
  values; report the difference.

## Components
- [iPhone Status bar](../../components/iPhone_Status_bar-738_8410.json)
- [(M) Home Tab Bar](../../components/-M-_Home_Tab_Bar-794_10656.json)
- [list article](../../components/list_article-5235_52027.json)
- [Card](../../components/Card-738_8592.json)
- [Media](../../components/Media-808_18195.json)
- [(M) Button](../../components/-M-_Button-899_10231.json)
- [Button](../../components/Button-738_8393.json)
- [(M) Bottom Navbar](../../components/-M-_Bottom_Navbar-738_8506.json)
- [Bottom Navbar](../../components/Bottom_Navbar-1059_28396.json)
- [Home](../../components/Home-1038_17125.json)
- [Event](../../components/Event-5202_33094.json)
- [Library](../../components/Library-1038_22468.json)
- [MoNC Air](../../components/MoNC_Air-1038_24776.json)
- [Users](../../components/Users-1038_26385.json)

## Modals opened from here
None found.

## Layout
```json
{
  "layer": "Home - New Full Screen",
  "type": "FRAME",
  "size": "393x1668",
  "layout": {
    "direction": "column",
    "gap": "0px",
    "padding": "0px 0px 0px 0px",
    "justifyContent": "flex-start",
    "alignItems": "flex-start",
    "sizing": "H:FIXED V:FIXED"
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
      "layer": "(M) Top Nav",
      "type": "INSTANCE",
      "size": "393x46",
      "asset": "../../assets/m-top-nav-7181de1b.png"
    },
    {
      "layer": "(M) Home Tab Bar",
      "type": "INSTANCE",
      "size": "393x57",
      "component": {
        "name": "(M) Home Tab Bar",
        "file": "components/-M-_Home_Tab_Bar-794_10656.json",
        "properties": {}
      },
      "layout": {
        "direction": "row",
        "gap": "16px",
        "padding": "0px 24px 24px 24px",
        "justifyContent": "flex-end",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "For You",
          "type": "TEXT",
          "size": "59x22",
          "typography": {
            "text": "For You",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 17px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "For You"
              }
            ]
          }
        },
        {
          "layer": "Featured",
          "type": "TEXT",
          "size": "69x22",
          "typography": {
            "text": "Featured",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 17px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Featured"
              }
            ]
          }
        },
        {
          "layer": "Following",
          "type": "TEXT",
          "size": "73x22",
          "typography": {
            "text": "Following",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 600 17px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.8)",
                "text": "Following"
              }
            ]
          }
        },
        {
          "layer": "SVG",
          "type": "FRAME",
          "size": "23x23",
          "asset": "../../assets/svg-e00a7a91.svg"
        }
      ]
    },
    {
      "layer": "list article",
      "type": "INSTANCE",
      "size": "393x262",
      "component": {
        "name": "list article",
        "file": "components/list_article-5235_52027.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Card",
          "type": "INSTANCE",
          "size": "345x246",
          "component": {
            "name": "Card",
            "file": "components/Card-738_8592.json",
            "properties": {
              "Property 1": "New Science"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "16px 16px 16px 16px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "styles": {
            "backgroundColor": "#12274D",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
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
              "layer": "Frame 1000002972",
              "type": "FRAME",
              "size": "26x26",
              "asset": "../../assets/frame-1000002972-86456d6f.png"
            },
            {
              "layer": "The American Journal of Medicine",
              "type": "TEXT",
              "size": "203x17",
              "typography": {
                "text": "The American Journal of Medicine",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "The American Journal of Medicine"
                  }
                ]
              }
            },
            {
              "layer": "Sorajja et al",
              "type": "TEXT",
              "size": "69x17",
              "typography": {
                "text": "Sorajja et al",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Sorajja et al"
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
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "·"
                  }
                ]
              }
            },
            {
              "layer": "Apr 7 2026",
              "type": "TEXT",
              "size": "65x17",
              "typography": {
                "text": "Apr 7 2026",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Apr 7 2026"
                  }
                ]
              }
            },
            {
              "layer": "Mortality and valve durability remained non- inferior at extended follow-up.",
              "type": "TEXT",
              "size": "313x82",
              "typography": {
                "text": "Mortality and valve durability remained non-\ninferior at extended follow-up.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "27px",
                    "letterSpacing": "-0.1px",
                    "color": "#FFFFFF",
                    "text": "Mortality and valve durability remained non-\nin..."
                  }
                ]
              }
            },
            {
              "layer": "Mortality and valve durability remained non- inferior at extended follow-up.",
              "type": "TEXT",
              "size": "313x40",
              "typography": {
                "text": "Mortality and valve durability remained non-\ninferior at extended follow-up.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Mortality and valve durability remained non-\nin..."
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-b2045abd.svg"
            },
            {
              "layer": "71",
              "type": "TEXT",
              "size": "14x16",
              "typography": {
                "text": "71",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "71"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-d983eadb.svg"
            },
            {
              "layer": "8",
              "type": "TEXT",
              "size": "7x16",
              "typography": {
                "text": "8",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "8"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "21x16",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-57f91dac.svg"
            },
            {
              "layer": "Saved",
              "type": "TEXT",
              "size": "33x16",
              "typography": {
                "text": "Saved",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#F2C94C",
                    "text": "Saved"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-cd75f366.svg"
            },
            {
              "layer": "Share",
              "type": "TEXT",
              "size": "31x16",
              "typography": {
                "text": "Share",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Share"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "list article",
      "type": "INSTANCE",
      "size": "393x211",
      "component": {
        "name": "list article",
        "file": "components/list_article-5235_52027.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Card",
          "type": "INSTANCE",
          "size": "345x195",
          "component": {
            "name": "Card",
            "file": "components/Card-738_8592.json",
            "properties": {
              "Property 1": "Regulatory"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "16px 16px 16px 16px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "styles": {
            "backgroundColor": "#12274D",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
          },
          "children": [
            {
              "layer": "REGULATORY",
              "type": "TEXT",
              "size": "74x16",
              "typography": {
                "text": "REGULATORY",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#F8A1C0",
                    "text": "REGULATORY"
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
              "layer": "image 16",
              "type": "RECTANGLE",
              "size": "26x26",
              "asset": "../../assets/image-16-5ee8c6a0.png",
              "absolutePosition": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            },
            {
              "layer": "FDA",
              "type": "TEXT",
              "size": "25x17",
              "typography": {
                "text": "FDA",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "FDA"
                  }
                ]
              }
            },
            {
              "layer": "Apr 7 2026",
              "type": "TEXT",
              "size": "65x17",
              "typography": {
                "text": "Apr 7 2026",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Apr 7 2026"
                  }
                ]
              }
            },
            {
              "layer": "Class I Recall — select embolic protection device lots",
              "type": "TEXT",
              "size": "313x55",
              "typography": {
                "text": "Class I Recall — select embolic\nprotection device lots",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "27px",
                    "letterSpacing": "-0.1px",
                    "color": "#FFFFFF",
                    "text": "Class I Recall — select embolic\nprotection devi..."
                  }
                ]
              }
            },
            {
              "layer": "Potential filter detachment during retrieval.",
              "type": "TEXT",
              "size": "313x20",
              "typography": {
                "text": "Potential filter detachment during retrieval.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Potential filter detachment during retrieval."
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-b2045abd.svg"
            },
            {
              "layer": "71",
              "type": "TEXT",
              "size": "14x16",
              "typography": {
                "text": "71",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "71"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-d983eadb.svg"
            },
            {
              "layer": "8",
              "type": "TEXT",
              "size": "7x16",
              "typography": {
                "text": "8",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "8"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "21x16",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-4ea8990e.svg"
            },
            {
              "layer": "Save",
              "type": "TEXT",
              "size": "28x16",
              "typography": {
                "text": "Save",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Save"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-cd75f366.svg"
            },
            {
              "layer": "Share",
              "type": "TEXT",
              "size": "31x16",
              "typography": {
                "text": "Share",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Share"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "list article",
      "type": "INSTANCE",
      "size": "393x399",
      "component": {
        "name": "list article",
        "file": "components/list_article-5235_52027.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Card",
          "type": "INSTANCE",
          "size": "345x383",
          "component": {
            "name": "Card",
            "file": "components/Card-738_8592.json",
            "properties": {
              "Property 1": "MONC Air"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "16px 16px 16px 16px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "styles": {
            "backgroundColor": "#12274D",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
          },
          "children": [
            {
              "layer": "PEER",
              "type": "TEXT",
              "size": "28x16",
              "typography": {
                "text": "PEER",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#F2C94C",
                    "text": "PEER"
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
              "layer": "PS",
              "type": "TEXT",
              "size": "13x14",
              "typography": {
                "text": "PS",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 11px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "PS"
                  }
                ]
              }
            },
            {
              "layer": "Dr. Paul Sorajja",
              "type": "TEXT",
              "size": "90x17",
              "typography": {
                "text": "Dr. Paul Sorajja",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Dr. Paul Sorajja"
                  }
                ]
              }
            },
            {
              "layer": "Apr 7 2026",
              "type": "TEXT",
              "size": "313x17",
              "typography": {
                "text": "Apr 7 2026",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Apr 7 2026"
                  }
                ]
              }
            },
            {
              "layer": "PFO closure — a clean CardioForm case",
              "type": "TEXT",
              "size": "313x55",
              "typography": {
                "text": "PFO closure — a clean CardioForm case",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "27px",
                    "letterSpacing": "-0.1px",
                    "color": "#FFFFFF",
                    "text": "PFO closure — a clean CardioForm case"
                  }
                ]
              }
            },
            {
              "layer": "Device sizing and the residual-shunt check on TEE. Patient did great.",
              "type": "TEXT",
              "size": "313x40",
              "typography": {
                "text": "Device sizing and the residual-shunt check on\nTEE. Patient did great.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Device sizing and the residual-shunt check on\nT..."
                  }
                ]
              }
            },
            {
              "layer": "Media",
              "type": "INSTANCE",
              "size": "313x156",
              "component": {
                "name": "Media",
                "file": "components/Media-808_18195.json",
                "properties": {
                  "Property 1": "Video"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "10px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:FILL V:HUG"
              },
              "children": [
                {
                  "layer": "Background",
                  "type": "FRAME",
                  "size": "313x156",
                  "asset": "../../assets/background-02dfa949.png",
                  "layout": {
                    "direction": "column",
                    "gap": "0px",
                    "padding": "123.01000213623047px 191.11000061035156px 10px 10px",
                    "justifyContent": "flex-end",
                    "alignItems": "flex-start",
                    "sizing": "H:FILL V:FIXED"
                  },
                  "styles": {
                    "backgroundColor": "[Image fill]",
                    "borderRadius": 12
                  },
                  "children": [
                    {
                      "layer": "Overlay",
                      "type": "FRAME",
                      "size": "110x23",
                      "layout": {
                        "direction": "column",
                        "gap": "0px",
                        "padding": "3px 8px 4px 8px",
                        "justifyContent": "flex-start",
                        "alignItems": "flex-start",
                        "sizing": "H:HUG V:HUG"
                      },
                      "styles": {
                        "backgroundColor": "rgba(0, 0, 0, 0.4)",
                        "borderRadius": 6
                      },
                      "children": [
                        {
                          "layer": "▶ Cath lab · 0:42",
                          "type": "TEXT",
                          "size": "94x16",
                          "typography": {
                            "text": "▶ Cath lab · 0:42",
                            "textAlign": "left",
                            "segments": [
                              {
                                "font": "Hanken Grotesk 400 12px",
                                "lineHeight": "normal",
                                "letterSpacing": "0%",
                                "color": "#FFFFFF",
                                "text": "▶ Cath lab · 0:42"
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
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-b2045abd.svg"
            },
            {
              "layer": "71",
              "type": "TEXT",
              "size": "14x16",
              "typography": {
                "text": "71",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "71"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-d983eadb.svg"
            },
            {
              "layer": "8",
              "type": "TEXT",
              "size": "7x16",
              "typography": {
                "text": "8",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "8"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "21x16",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-4ea8990e.svg"
            },
            {
              "layer": "Save",
              "type": "TEXT",
              "size": "28x16",
              "typography": {
                "text": "Save",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Save"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-cd75f366.svg"
            },
            {
              "layer": "Share",
              "type": "TEXT",
              "size": "31x16",
              "typography": {
                "text": "Share",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Share"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "list article",
      "type": "INSTANCE",
      "size": "393x231",
      "component": {
        "name": "list article",
        "file": "components/list_article-5235_52027.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Card",
          "type": "INSTANCE",
          "size": "345x215",
          "component": {
            "name": "Card",
            "file": "components/Card-738_8592.json",
            "properties": {
              "Property 1": "Industry"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "16px 16px 16px 16px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "styles": {
            "backgroundColor": "#12274D",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
          },
          "children": [
            {
              "layer": "INDUSTRY",
              "type": "TEXT",
              "size": "56x16",
              "typography": {
                "text": "INDUSTRY",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#B5AAFF",
                    "text": "INDUSTRY"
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
              "layer": "image 17",
              "type": "RECTANGLE",
              "size": "21x3.6",
              "asset": "../../assets/image-17-d767fae2.png",
              "absolutePosition": {
                "top": 11,
                "left": 3,
                "right": 2,
                "bottom": 11
              }
            },
            {
              "layer": "Medtronic",
              "type": "TEXT",
              "size": "61x17",
              "typography": {
                "text": "Medtronic",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Medtronic"
                  }
                ]
              }
            },
            {
              "layer": "Apr 7 2026",
              "type": "TEXT",
              "size": "65x17",
              "typography": {
                "text": "Apr 7 2026",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Apr 7 2026"
                  }
                ]
              }
            },
            {
              "layer": "Evolut FX+ TAVR system now available",
              "type": "TEXT",
              "size": "313x55",
              "typography": {
                "text": "Evolut FX+ TAVR system now\navailable",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "27px",
                    "letterSpacing": "-0.1px",
                    "color": "#FFFFFF",
                    "text": "Evolut FX+ TAVR system now\navailable"
                  }
                ]
              }
            },
            {
              "layer": "Lower delivery profile, redesigned cell geometry for coronary access.",
              "type": "TEXT",
              "size": "313x40",
              "typography": {
                "text": "Lower delivery profile, redesigned cell geometry for coronary access.",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Lower delivery profile, redesigned cell geometr..."
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-b2045abd.svg"
            },
            {
              "layer": "71",
              "type": "TEXT",
              "size": "14x16",
              "typography": {
                "text": "71",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "71"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-d983eadb.svg"
            },
            {
              "layer": "8",
              "type": "TEXT",
              "size": "7x16",
              "typography": {
                "text": "8",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "8"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "21x16",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-4ea8990e.svg"
            },
            {
              "layer": "Save",
              "type": "TEXT",
              "size": "28x16",
              "typography": {
                "text": "Save",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Save"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-cd75f366.svg"
            },
            {
              "layer": "Share",
              "type": "TEXT",
              "size": "31x16",
              "typography": {
                "text": "Share",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Share"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "list article",
      "type": "INSTANCE",
      "size": "393x315",
      "component": {
        "name": "list article",
        "file": "components/list_article-5235_52027.json",
        "properties": {
          "Property 1": "Default"
        }
      },
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "flex-start",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Card",
          "type": "INSTANCE",
          "size": "345x299",
          "component": {
            "name": "Card",
            "file": "components/Card-738_8592.json",
            "properties": {
              "Property 1": "Event"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "14px",
            "padding": "16px 16px 16px 16px",
            "justifyContent": "flex-start",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:HUG"
          },
          "styles": {
            "backgroundColor": "#12274D",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10,
            "overflow": "hidden"
          },
          "children": [
            {
              "layer": "EVENT",
              "type": "TEXT",
              "size": "38x26",
              "typography": {
                "text": "EVENT",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#BDFF80",
                    "text": "EVENT"
                  }
                ]
              }
            },
            {
              "layer": "TCT 2026 — Transcatheter Cardiovascular Therapeutics",
              "type": "TEXT",
              "size": "313x55",
              "typography": {
                "text": "TCT 2026 — Transcatheter\nCardiovascular Therapeutics",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "27px",
                    "letterSpacing": "-0.1px",
                    "color": "#FFFFFF",
                    "text": "TCT 2026 — Transcatheter\nCardiovascular Therape..."
                  }
                ]
              }
            },
            {
              "layer": "Oct",
              "type": "TEXT",
              "size": "26x16",
              "typography": {
                "text": "Oct",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0.7px",
                    "color": "#F2C94C",
                    "text": "Oct"
                  }
                ]
              }
            },
            {
              "layer": "24",
              "type": "TEXT",
              "size": "25x25",
              "typography": {
                "text": "24",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 22px",
                    "lineHeight": "24px",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "24"
                  }
                ]
              }
            },
            {
              "layer": "Oct 24–26 · 3 days",
              "type": "TEXT",
              "size": "125x20",
              "typography": {
                "text": "Oct 24–26 · 3 days",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "Oct 24–26 · 3 days"
                  }
                ]
              }
            },
            {
              "layer": "Moscone Center, San Francisco",
              "type": "TEXT",
              "size": "184x17",
              "typography": {
                "text": "Moscone Center, San Francisco",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Moscone Center, San Francisco"
                  }
                ]
              }
            },
            {
              "layer": "(M) Button",
              "type": "INSTANCE",
              "size": "313x44",
              "component": {
                "name": "(M) Button",
                "file": "components/-M-_Button-899_10231.json",
                "properties": {
                  "Property 1": "2 Button Horz"
                }
              },
              "layout": {
                "direction": "row",
                "gap": "12px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "flex-start",
                "sizing": "H:FILL V:HUG"
              },
              "styles": {
                "overflow": "hidden"
              },
              "children": [
                {
                  "layer": "Button",
                  "type": "INSTANCE",
                  "size": "313x44",
                  "component": {
                    "name": "Button",
                    "file": "components/Button-738_8393.json",
                    "properties": {
                      "Property 1": "Secondary"
                    }
                  },
                  "layout": {
                    "direction": "row",
                    "gap": "8px",
                    "padding": "10px 17px 10px 17px",
                    "justifyContent": "center",
                    "alignItems": "center",
                    "sizing": "H:FILL V:FIXED"
                  },
                  "styles": {
                    "border": "1px solid rgba(255, 255, 255, 0.2)",
                    "borderRadius": 8
                  },
                  "children": [
                    {
                      "layer": "Login",
                      "type": "TEXT",
                      "size": "109x20",
                      "typography": {
                        "text": "Add to calendar",
                        "textAlign": "center",
                        "segments": [
                          {
                            "font": "Hanken Grotesk 600 15px",
                            "lineHeight": "normal",
                            "letterSpacing": "0%",
                            "color": "rgba(255, 255, 255, 0.8)",
                            "text": "Add to calendar"
                          }
                        ]
                      }
                    }
                  ]
                }
              ]
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-22ccadf2.svg"
            },
            {
              "layer": "312",
              "type": "TEXT",
              "size": "21x16",
              "typography": {
                "text": "312",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "312"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-4ea8990e.svg"
            },
            {
              "layer": "Save",
              "type": "TEXT",
              "size": "28x16",
              "typography": {
                "text": "Save",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Save"
                  }
                ]
              }
            },
            {
              "layer": "SVG",
              "type": "FRAME",
              "size": "15x15",
              "asset": "../../assets/svg-cd75f366.svg"
            },
            {
              "layer": "Share",
              "type": "TEXT",
              "size": "31x16",
              "typography": {
                "text": "Share",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 12px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.6)",
                    "text": "Share"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "layer": "(M) Bottom Navbar",
      "type": "INSTANCE",
      "size": "393x76",
      "component": {
        "name": "(M) Bottom Navbar",
        "file": "components/-M-_Bottom_Navbar-738_8506.json",
        "properties": {}
      },
      "absolutePosition": {
        "top": 1592,
        "left": 0,
        "right": 0,
        "bottom": 0
      },
      "layout": {
        "direction": "column",
        "gap": "8px",
        "padding": "16px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "styles": {
        "backgroundColor": "#08142C"
      },
      "children": [
        {
          "layer": "Bottom Navbar",
          "type": "INSTANCE",
          "size": "338.6x44",
          "component": {
            "name": "Bottom Navbar",
            "file": "components/Bottom_Navbar-1059_28396.json",
            "properties": {
              "Property 1": "5 Tabs"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "37px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "space-between",
            "alignItems": "center",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "Home",
              "type": "INSTANCE",
              "size": "40x44",
              "component": {
                "name": "Home",
                "file": "components/Home-1038_17125.json",
                "properties": {
                  "Property 1": "Selected"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "4px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:FIXED V:HUG"
              },
              "children": [
                {
                  "layer": "SVG",
                  "type": "FRAME",
                  "size": "24x24",
                  "asset": "../../assets/svg-2e01e4f0.svg"
                },
                {
                  "layer": "Home",
                  "type": "TEXT",
                  "size": "40x16",
                  "typography": {
                    "text": "Home",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 12px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "#F2C94C",
                        "text": "Home"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Event",
              "type": "INSTANCE",
              "size": "40x44",
              "component": {
                "name": "Event",
                "file": "components/Event-5202_33094.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "4px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:FIXED V:HUG"
              },
              "children": [
                {
                  "layer": "SVG",
                  "type": "FRAME",
                  "size": "24x24",
                  "asset": "../../assets/svg-087b9860.svg"
                },
                {
                  "layer": "Browse",
                  "type": "TEXT",
                  "size": "40x16",
                  "typography": {
                    "text": "Browse",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 12px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Browse"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Library",
              "type": "INSTANCE",
              "size": "40x44",
              "component": {
                "name": "Library",
                "file": "components/Library-1038_22468.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "4px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:FIXED V:HUG"
              },
              "children": [
                {
                  "layer": "SVG",
                  "type": "FRAME",
                  "size": "24x24",
                  "asset": "../../assets/svg-e70929dc.svg"
                },
                {
                  "layer": "Events",
                  "type": "TEXT",
                  "size": "36x16",
                  "typography": {
                    "text": "Events",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 12px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Events"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "MoNC Air",
              "type": "INSTANCE",
              "size": "40x44",
              "component": {
                "name": "MoNC Air",
                "file": "components/MoNC_Air-1038_24776.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "4px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:FIXED V:HUG"
              },
              "children": [
                {
                  "layer": "SVG",
                  "type": "FRAME",
                  "size": "24x24",
                  "asset": "../../assets/svg-f2de8334.svg"
                },
                {
                  "layer": "Library",
                  "type": "TEXT",
                  "size": "60x16",
                  "typography": {
                    "text": "Library",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 12px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Library"
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Users",
              "type": "INSTANCE",
              "size": "40x44",
              "component": {
                "name": "Users",
                "file": "components/Users-1038_26385.json",
                "properties": {
                  "Property 1": "Default"
                }
              },
              "layout": {
                "direction": "column",
                "gap": "4px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:FIXED V:HUG"
              },
              "children": [
                {
                  "layer": "SVG",
                  "type": "FRAME",
                  "size": "24x24",
                  "asset": "../../assets/svg-f31b4304.svg"
                },
                {
                  "layer": "Users",
                  "type": "TEXT",
                  "size": "40x16",
                  "typography": {
                    "text": "Users",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 12px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Users"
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
