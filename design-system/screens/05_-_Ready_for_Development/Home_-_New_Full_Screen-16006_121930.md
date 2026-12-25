# Screen: Home - New Full Screen (393x908)

Build this screen using the project's existing framework and conventions.
- Use the values in this spec exactly. Don't guess spacing, fonts or colors.
- Reuse the project's existing components and tokens first (tokens: ../../tokens/). For each component
  listed below, read its file and build it only if it doesn't exist.
- Use the icon and image files at the given `asset` paths. No placeholders.
- Compare your result with [Home_-_New_Full_Screen-16006_121930.png](Home_-_New_Full_Screen-16006_121930.png). If they disagree, this spec wins for
  values; report the difference.

## Components
- [iPhone Status bar](../../components/iPhone_Status_bar-738_8410.json)
- [(M) Home Tab Bar](../../components/-M-_Home_Tab_Bar-794_10656.json)
- [Following List](../../components/Following_List-13334_50927.json)
- [All Selection](../../components/All_Selection-13334_50944.json)
- [User Selection](../../components/User_Selection-13334_50954.json)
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
  "size": "393x908",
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
                "color": "rgba(255, 255, 255, 0.8)",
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
                "color": "rgba(255, 255, 255, 0.6)",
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
                "color": "#FFFFFF",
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
      "layer": "Following List",
      "type": "INSTANCE",
      "size": "393x102",
      "component": {
        "name": "Following List",
        "file": "components/Following_List-13334_50927.json",
        "properties": {}
      },
      "layout": {
        "direction": "row",
        "gap": "12px",
        "padding": "0px 20px 24px 20px",
        "justifyContent": "flex-start",
        "alignItems": "center",
        "sizing": "H:FILL V:HUG"
      },
      "styles": {
        "overflow": "hidden"
      },
      "children": [
        {
          "layer": "All Selection",
          "type": "INSTANCE",
          "size": "54x78",
          "component": {
            "name": "All Selection",
            "file": "components/All_Selection-13334_50944.json",
            "properties": {
              "Property 1": "Selected"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:HUG V:FIXED"
          },
          "children": [
            {
              "layer": "▦",
              "type": "TEXT",
              "size": "10x24",
              "typography": {
                "text": "▦",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 18px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "▦"
                  }
                ]
              }
            },
            {
              "layer": "All",
              "type": "TEXT",
              "size": "12x13",
              "typography": {
                "text": "All",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 10px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "All"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "User Selection",
          "type": "INSTANCE",
          "size": "54x78",
          "component": {
            "name": "User Selection",
            "file": "components/User_Selection-13334_50954.json",
            "properties": {
              "Property 1": "Default"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:HUG V:FIXED"
          },
          "children": [
            {
              "layer": "PS",
              "type": "TEXT",
              "size": "15x17",
              "typography": {
                "text": "PS",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 700 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "#FFFFFF",
                    "text": "PS"
                  }
                ]
              }
            },
            {
              "layer": "Dr. Sorajja",
              "type": "TEXT",
              "size": "46x13",
              "typography": {
                "text": "Dr. Sorajja",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 10px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.75)",
                    "text": "Dr. Sorajja"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "PS",
          "type": "TEXT",
          "size": "15x17",
          "typography": {
            "text": "PS",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 13px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "PS"
              }
            ]
          }
        },
        {
          "layer": "Dr. Sorajja",
          "type": "TEXT",
          "size": "46x13",
          "typography": {
            "text": "Dr. Sorajja",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 400 10px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.75)",
                "text": "Dr. Sorajja"
              }
            ]
          }
        },
        {
          "layer": "PS",
          "type": "TEXT",
          "size": "15x17",
          "typography": {
            "text": "PS",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 13px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "PS"
              }
            ]
          }
        },
        {
          "layer": "Dr. Sorajja",
          "type": "TEXT",
          "size": "46x13",
          "typography": {
            "text": "Dr. Sorajja",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 400 10px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.75)",
                "text": "Dr. Sorajja"
              }
            ]
          }
        },
        {
          "layer": "PS",
          "type": "TEXT",
          "size": "15x17",
          "typography": {
            "text": "PS",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 13px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "PS"
              }
            ]
          }
        },
        {
          "layer": "Dr. Sorajja",
          "type": "TEXT",
          "size": "46x13",
          "typography": {
            "text": "Dr. Sorajja",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 400 10px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.75)",
                "text": "Dr. Sorajja"
              }
            ]
          }
        },
        {
          "layer": "PS",
          "type": "TEXT",
          "size": "15x17",
          "typography": {
            "text": "PS",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 700 13px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#FFFFFF",
                "text": "PS"
              }
            ]
          }
        },
        {
          "layer": "Dr. Sorajja",
          "type": "TEXT",
          "size": "46x13",
          "typography": {
            "text": "Dr. Sorajja",
            "textAlign": "center",
            "segments": [
              {
                "font": "Hanken Grotesk 400 10px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "rgba(255, 255, 255, 0.75)",
                "text": "Dr. Sorajja"
              }
            ]
          }
        }
      ]
    },
    {
      "layer": "(M) 0 Resuklt",
      "type": "FRAME",
      "size": "393x545",
      "layout": {
        "direction": "column",
        "gap": "0px",
        "padding": "0px 24px 0px 24px",
        "justifyContent": "center",
        "alignItems": "center",
        "sizing": "H:FIXED V:FIXED"
      },
      "children": [
        {
          "layer": "Container",
          "type": "FRAME",
          "size": "172x172",
          "layout": {
            "direction": "row",
            "gap": "0px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "children": [
            {
              "layer": "IllustrationAll",
              "type": "FRAME",
              "size": "172x172",
              "asset": "../../assets/illustrationall-0a767041.svg"
            }
          ]
        },
        {
          "layer": "Frame 1000002924",
          "type": "FRAME",
          "size": "340x70",
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "Nothing here yet",
              "type": "TEXT",
              "size": "340x22",
              "typography": {
                "text": "Nothing here yet",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "normal",
                    "letterSpacing": "-1%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Nothing here yet"
                  }
                ]
              }
            },
            {
              "layer": "Group 1000002834",
              "type": "GROUP",
              "size": "340x40",
              "children": [
                {
                  "layer": "Follow more topics or experts to personalize your feed",
                  "type": "TEXT",
                  "size": "340x40",
                  "absolutePosition": {
                    "top": 0,
                    "left": 0,
                    "right": 0,
                    "bottom": 0
                  },
                  "typography": {
                    "text": "Follow more topics or experts to personalize your feed",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 15px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.5)",
                        "text": "Follow more topics or experts to personalize yo..."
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
      "layer": "(M) Bottom Navbar",
      "type": "INSTANCE",
      "size": "393x76",
      "component": {
        "name": "(M) Bottom Navbar",
        "file": "components/-M-_Bottom_Navbar-738_8506.json",
        "properties": {}
      },
      "absolutePosition": {
        "top": 832,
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
