# Screen: Profiles (393x852)

Build this screen using the project's existing framework and conventions.
- Use the values in this spec exactly. Don't guess spacing, fonts or colors.
- Reuse the project's existing components and tokens first (tokens: ../../tokens/). For each component
  listed below, read its file and build it only if it doesn't exist.
- Use the icon and image files at the given `asset` paths. No placeholders.
- Compare your result with [Profiles.png](Profiles.png). If they disagree, this spec wins for
  values; report the difference.

## Components
- [iPhone Status bar](../../components/iPhone_Status_bar-738_8410.json)
- [(M) input field](../../components/-M-_input_field-745_14659.json)
- [Search](../../components/Search-849_7225.json)
- [(M) Filters](../../components/-M-_Filters-745_11874.json)
- [Filter](../../components/Filter-1041_44413.json)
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
  "layer": "Profiles",
  "type": "FRAME",
  "size": "393x852",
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
      "layer": "(M) Header",
      "type": "INSTANCE",
      "size": "393x46",
      "asset": "../../assets/m-header-7181de1b.png"
    },
    {
      "layer": "(M) input field",
      "type": "INSTANCE",
      "size": "393x60",
      "component": {
        "name": "(M) input field",
        "file": "components/-M-_input_field-745_14659.json",
        "properties": {
          "Property 1": "Only Search"
        }
      },
      "layout": {
        "direction": "row",
        "gap": "16px",
        "padding": "0px 24px 16px 24px",
        "justifyContent": "flex-start",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Search",
          "type": "INSTANCE",
          "size": "281x44",
          "component": {
            "name": "Search",
            "file": "components/Search-849_7225.json",
            "properties": {
              "Property 1": "Default"
            }
          },
          "layout": {
            "direction": "column",
            "gap": "8px",
            "padding": "8px 16px 8px 16px",
            "justifyContent": "center",
            "alignItems": "flex-start",
            "sizing": "H:FILL V:FIXED"
          },
          "styles": {
            "backgroundColor": "rgba(255, 255, 255, 0.06)",
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 10
          },
          "children": [
            {
              "layer": "search",
              "type": "INSTANCE",
              "size": "20x20",
              "asset": "../../assets/search-caa4caeb.svg"
            },
            {
              "layer": "Search",
              "type": "TEXT",
              "size": "141x20",
              "typography": {
                "text": "Pulsed Field Ablation",
                "textAlign": "left",
                "segments": [
                  {
                    "font": "Hanken Grotesk 400 15px",
                    "lineHeight": "normal",
                    "letterSpacing": "0%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Pulsed Field Ablation"
                  }
                ]
              }
            },
            {
              "layer": "cross",
              "type": "INSTANCE",
              "size": "16x16",
              "asset": "../../assets/cross-ca867262.svg"
            }
          ]
        },
        {
          "layer": "Cancel",
          "type": "TEXT",
          "size": "48x20",
          "typography": {
            "text": "Cancel",
            "textAlign": "left",
            "segments": [
              {
                "font": "Hanken Grotesk 700 15px",
                "lineHeight": "normal",
                "letterSpacing": "0%",
                "color": "#F2C94C",
                "text": "Cancel"
              }
            ]
          }
        }
      ]
    },
    {
      "layer": "(M) Filters",
      "type": "INSTANCE",
      "size": "393x57",
      "component": {
        "name": "(M) Filters",
        "file": "components/-M-_Filters-745_11874.json",
        "properties": {}
      },
      "layout": {
        "direction": "row",
        "gap": "16px",
        "padding": "0px 24px 24px 24px",
        "justifyContent": "flex-start",
        "alignItems": "center",
        "sizing": "H:FIXED V:HUG"
      },
      "children": [
        {
          "layer": "Filter",
          "type": "INSTANCE",
          "size": "48x33",
          "component": {
            "name": "Filter",
            "file": "components/Filter-1041_44413.json",
            "properties": {
              "Property 1": "Filter"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "16px",
            "padding": "8px 16px 8px 16px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "styles": {
            "border": "1px solid rgba(255, 255, 255, 0.22)",
            "borderRadius": 16
          },
          "children": [
            {
              "layer": "Top Journals",
              "type": "TEXT",
              "size": "16x17",
              "typography": {
                "text": "All",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 600 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0px",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "All"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Filter",
          "type": "INSTANCE",
          "size": "70x33",
          "component": {
            "name": "Filter",
            "file": "components/Filter-1041_44413.json",
            "properties": {
              "Property 1": "Filter"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "16px",
            "padding": "8px 16px 8px 16px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "styles": {
            "border": "1px solid rgba(255, 255, 255, 0.1)",
            "borderRadius": 16
          },
          "children": [
            {
              "layer": "Top Journals",
              "type": "TEXT",
              "size": "38x17",
              "typography": {
                "text": "Topics",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 600 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0px",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Topics"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Filter",
          "type": "INSTANCE",
          "size": "76x33",
          "component": {
            "name": "Filter",
            "file": "components/Filter-1041_44413.json",
            "properties": {
              "Property 1": "Filter Selected"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "16px",
            "padding": "8px 16px 8px 16px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "styles": {
            "backgroundColor": "#1E6BE6",
            "borderRadius": 16
          },
          "children": [
            {
              "layer": "Last 14 days",
              "type": "TEXT",
              "size": "44x17",
              "typography": {
                "text": "Profiles",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 600 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0px",
                    "color": "#FFFFFF",
                    "text": "Profiles"
                  }
                ]
              }
            }
          ]
        },
        {
          "layer": "Filter",
          "type": "INSTANCE",
          "size": "58x33",
          "component": {
            "name": "Filter",
            "file": "components/Filter-1041_44413.json",
            "properties": {
              "Property 1": "Filter"
            }
          },
          "layout": {
            "direction": "row",
            "gap": "16px",
            "padding": "8px 16px 8px 16px",
            "justifyContent": "center",
            "alignItems": "center",
            "sizing": "H:HUG V:HUG"
          },
          "styles": {
            "border": "1px solid rgba(255, 255, 255, 0.22)",
            "borderRadius": 16
          },
          "children": [
            {
              "layer": "Top Journals",
              "type": "TEXT",
              "size": "26x17",
              "typography": {
                "text": "Post",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Hanken Grotesk 600 13px",
                    "lineHeight": "normal",
                    "letterSpacing": "0px",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "Post"
                  }
                ]
              }
            }
          ]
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
        "sizing": "H:FILL V:FIXED"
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
              "layer": "IllustrationProfiles",
              "type": "FRAME",
              "size": "172x172",
              "asset": "../../assets/illustrationprofiles-c47b004b.svg"
            }
          ]
        },
        {
          "layer": "Frame 1000002924",
          "type": "FRAME",
          "size": "340x90",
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
              "layer": "No profiles found",
              "type": "TEXT",
              "size": "340x22",
              "typography": {
                "text": "No profiles found",
                "textAlign": "center",
                "segments": [
                  {
                    "font": "Newsreader 600 22px",
                    "lineHeight": "normal",
                    "letterSpacing": "-1%",
                    "color": "rgba(255, 255, 255, 0.8)",
                    "text": "No profiles found"
                  }
                ]
              }
            },
            {
              "layer": "Group 1000002834",
              "type": "GROUP",
              "size": "340x60",
              "children": [
                {
                  "layer": "No physicians or institutions matched \"Pulsed Field Ablation\". Try a name, specialty, or institution.",
                  "type": "TEXT",
                  "size": "340x60",
                  "absolutePosition": {
                    "top": 0,
                    "left": 0,
                    "right": 0,
                    "bottom": 0
                  },
                  "typography": {
                    "text": "No physicians or institutions matched \"Pulsed Field Ablation\". Try a name, specialty, or institution.",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 15px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.5)",
                        "text": "No physicians or institutions matched \"Pulsed F..."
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
        "top": 774,
        "left": 0,
        "right": 0,
        "bottom": 2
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
