# Screen: Science Details (393x858)

Build this screen using the project's existing framework and conventions.
- Use the values in this spec exactly. Don't guess spacing, fonts or colors.
- Reuse the project's existing components and tokens first (tokens: ../../tokens/). For each component
  listed below, read its file and build it only if it doesn't exist.
- Use the icon and image files at the given `asset` paths. No placeholders.
- Compare your result with [Science_Details-16006_122224.png](Science_Details-16006_122224.png). If they disagree, this spec wins for
  values; report the difference.

## Components
- [iPhone Status bar](../../components/iPhone_Status_bar-738_8410.json)
- [(M) Header](../../components/-M-_Header-745_10233.json)
- [Header](../../components/Header-1037_15338.json)
- [Button](../../components/Button-738_8393.json)

## Modals opened from here
None found.

## Layout
```json
{
  "layer": "Science Details",
  "type": "FRAME",
  "size": "393x858",
  "layout": {
    "direction": "column",
    "gap": "0px",
    "padding": "0px 0px 24px 0px",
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
              "asset": "../../assets/svg-6333cb2b.svg"
            }
          ]
        }
      ]
    },
    {
      "layer": "Frame 1000002925",
      "type": "FRAME",
      "size": "393x728",
      "children": [
        {
          "layer": "Frame 1000002926",
          "type": "FRAME",
          "size": "313.2x318",
          "absolutePosition": {
            "top": 204,
            "left": 40,
            "right": 40,
            "bottom": 206
          },
          "layout": {
            "direction": "column",
            "gap": "16px",
            "padding": "0px 0px 0px 0px",
            "justifyContent": "flex-start",
            "alignItems": "center",
            "sizing": "H:FIXED V:HUG"
          },
          "children": [
            {
              "layer": "Icon",
              "type": "FRAME",
              "size": "172x172",
              "styles": {
                "overflow": "hidden"
              },
              "children": [
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "172x172",
                  "asset": "../../assets/vector-4afd62f2.svg",
                  "absolutePosition": {
                    "top": 0,
                    "left": 0,
                    "right": 0,
                    "bottom": 0
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "100x100",
                  "asset": "../../assets/vector-07238cfc.svg",
                  "absolutePosition": {
                    "top": 36,
                    "left": 36,
                    "right": 36,
                    "bottom": 36
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "4.4x4.4",
                  "asset": "../../assets/vector-45287a6b.svg",
                  "absolutePosition": {
                    "top": 60,
                    "left": 30,
                    "right": 138,
                    "bottom": 108
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "3.6x3.6",
                  "asset": "../../assets/vector-2733a38e.svg",
                  "absolutePosition": {
                    "top": 56,
                    "left": 138,
                    "right": 30,
                    "bottom": 112
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "2.8x2.8",
                  "asset": "../../assets/vector-fd3ea094.svg",
                  "absolutePosition": {
                    "top": 109,
                    "left": 147,
                    "right": 23,
                    "bottom": 61
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "3.2x3.2",
                  "asset": "../../assets/vector-2314bb04.svg",
                  "absolutePosition": {
                    "top": 116,
                    "left": 22,
                    "right": 146,
                    "bottom": 52
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "3x3",
                  "asset": "../../assets/vector-b51c2cb4.svg",
                  "absolutePosition": {
                    "top": 24,
                    "left": 84,
                    "right": 84,
                    "bottom": 144
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "2.4x2.4",
                  "asset": "../../assets/vector-7715af1f.svg",
                  "absolutePosition": {
                    "top": 145,
                    "left": 85,
                    "right": 85,
                    "bottom": 25
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "118x82",
                  "asset": "../../assets/vector-d8e6dfc3.svg",
                  "absolutePosition": {
                    "top": 55,
                    "left": 27,
                    "right": 27,
                    "bottom": 35
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "118x82",
                  "asset": "../../assets/vector-34d6164b.svg",
                  "absolutePosition": {
                    "top": 55,
                    "left": 27,
                    "right": 27,
                    "bottom": 35
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "110x76",
                  "asset": "../../assets/vector-d8e4f35c.svg",
                  "absolutePosition": {
                    "top": 52,
                    "left": 31,
                    "right": 31,
                    "bottom": 44
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "110x76",
                  "asset": "../../assets/vector-7bce0390.svg",
                  "absolutePosition": {
                    "top": 52,
                    "left": 31,
                    "right": 31,
                    "bottom": 44
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "110x20",
                  "asset": "../../assets/vector-273f56ea.svg",
                  "absolutePosition": {
                    "top": 52,
                    "left": 31,
                    "right": 31,
                    "bottom": 100
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "42x35",
                  "asset": "../../assets/vector-ac5e985b.svg",
                  "absolutePosition": {
                    "top": 68,
                    "left": 65,
                    "right": 65,
                    "bottom": 69
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "42x35",
                  "asset": "../../assets/vector-c9f8a340.svg",
                  "absolutePosition": {
                    "top": 68,
                    "left": 65,
                    "right": 65,
                    "bottom": 69
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "0x13",
                  "asset": "../../assets/vector-8481b166.svg",
                  "absolutePosition": {
                    "top": 78,
                    "left": 86,
                    "right": 86,
                    "bottom": 81
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "3x3",
                  "asset": "../../assets/vector-472b1b3c.svg",
                  "absolutePosition": {
                    "top": 95,
                    "left": 84,
                    "right": 84,
                    "bottom": 73
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "44x4",
                  "asset": "../../assets/vector-13d9f158.svg",
                  "absolutePosition": {
                    "top": 113,
                    "left": 64,
                    "right": 64,
                    "bottom": 55
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "30x4",
                  "asset": "../../assets/vector-cf84a3c0.svg",
                  "absolutePosition": {
                    "top": 121,
                    "left": 71,
                    "right": 71,
                    "bottom": 47
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "6x6",
                  "asset": "../../assets/vector-748b8c9e.svg",
                  "absolutePosition": {
                    "top": 54,
                    "left": 130,
                    "right": 36,
                    "bottom": 112
                  }
                },
                {
                  "layer": "Vector",
                  "type": "VECTOR",
                  "size": "11x11",
                  "asset": "../../assets/vector-7c55c7e3.svg",
                  "absolutePosition": {
                    "top": 51,
                    "left": 127,
                    "right": 33,
                    "bottom": 109
                  }
                }
              ]
            },
            {
              "layer": "Frame 1000002927",
              "type": "FRAME",
              "size": "314x70",
              "layout": {
                "direction": "column",
                "gap": "8px",
                "padding": "0px 0px 0px 0px",
                "justifyContent": "flex-start",
                "alignItems": "center",
                "sizing": "H:HUG V:HUG"
              },
              "children": [
                {
                  "layer": "Couldn’t load article",
                  "type": "TEXT",
                  "size": "185x22",
                  "typography": {
                    "text": "Couldn’t load article",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Newsreader 600 22px",
                        "lineHeight": "normal",
                        "letterSpacing": "-1%",
                        "color": "#FFFFFF",
                        "text": "Couldn’t load article"
                      }
                    ]
                  }
                },
                {
                  "layer": "We couldn't load your feed. Check your connection ",
                  "type": "TEXT",
                  "size": "314x40",
                  "typography": {
                    "text": "Something went wrong while loading this content. Please try again.",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 400 15px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.5)",
                        "text": "Something went wrong while loading this content..."
                      }
                    ]
                  }
                }
              ]
            },
            {
              "layer": "Button",
              "type": "INSTANCE",
              "size": "96x44",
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
                "sizing": "H:HUG V:FIXED"
              },
              "children": [
                {
                  "layer": "Login",
                  "type": "TEXT",
                  "size": "64x20",
                  "typography": {
                    "text": "Try Again",
                    "textAlign": "center",
                    "segments": [
                      {
                        "font": "Hanken Grotesk 600 15px",
                        "lineHeight": "normal",
                        "letterSpacing": "0%",
                        "color": "rgba(255, 255, 255, 0.8)",
                        "text": "Try Again"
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
