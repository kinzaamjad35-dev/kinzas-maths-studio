/*! For license information please see math.js.LICENSE.txt */
!function(e, t) {
  "object" == typeof exports && "object" == typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define([], t) : "object" == typeof exports ? exports.math = t() : e.math = t();
}(this, () => (() => {
  var e = { 144(e2) {
    "use strict";
    var t2 = Object.assign || function(e3) {
      for (var t3 = 1; t3 < arguments.length; t3++) {
        var n3 = arguments[t3];
        for (var r3 in n3) Object.prototype.hasOwnProperty.call(n3, r3) && (e3[r3] = n3[r3]);
      }
      return e3;
    }, n2 = { "{": "\\{", "}": "\\}", "\\": "\\textbackslash{}", "#": "\\#", $: "\\$", "%": "\\%", "&": "\\&", "^": "\\textasciicircum{}", _: "\\_", "~": "\\textasciitilde{}" }, r2 = { "–": "\\--", "—": "\\---", " ": "~", "	": "\\qquad{}", "\r\n": "\\newline{}", "\n": "\\newline{}" }, i = function(e3, n3) {
      return t2({}, e3, n3);
    };
    e2.exports = function(e3) {
      for (var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = o.preserveFormatting, s = void 0 !== a && a, u = o.escapeMapFn, c = void 0 === u ? i : u, l = String(e3), f = "", p = c(t2({}, n2), s ? t2({}, r2) : {}), m = Object.keys(p), d = function() {
        var e4 = false;
        m.forEach(function(t3, n3) {
          e4 || l.length >= t3.length && l.slice(0, t3.length) === t3 && (f += p[m[n3]], l = l.slice(t3.length, l.length), e4 = true);
        }), e4 || (f += l.slice(0, 1), l = l.slice(1, l.length));
      }; l; ) d();
      return f;
    };
  }, 880(e2) {
    e2.exports = function e3(t2, n2) {
      "use strict";
      var r2, i, o = /(^([+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?)?$|^0x[0-9a-f]+$|\d+)/gi, a = /(^[ ]*|[ ]*$)/g, s = /(^([\w ]+,?[\w ]+)?[\w ]+,?[\w ]+\d+:\d+(:\d+)?[\w ]?|^\d{1,4}[\/\-]\d{1,4}[\/\-]\d{1,4}|^\w+, \w+ \d+, \d{4})/, u = /^0x[0-9a-f]+$/i, c = /^0/, l = function(t3) {
        return e3.insensitive && ("" + t3).toLowerCase() || "" + t3;
      }, f = l(t2).replace(a, "") || "", p = l(n2).replace(a, "") || "", m = f.replace(o, "\0$1\0").replace(/\0$/, "").replace(/^\0/, "").split("\0"), d = p.replace(o, "\0$1\0").replace(/\0$/, "").replace(/^\0/, "").split("\0"), h = parseInt(f.match(u), 16) || 1 !== m.length && f.match(s) && Date.parse(f), g = parseInt(p.match(u), 16) || h && p.match(s) && Date.parse(p) || null;
      if (g) {
        if (h < g) return -1;
        if (h > g) return 1;
      }
      for (var y = 0, x = Math.max(m.length, d.length); y < x; y++) {
        if (r2 = !(m[y] || "").match(c) && parseFloat(m[y]) || m[y] || 0, i = !(d[y] || "").match(c) && parseFloat(d[y]) || d[y] || 0, isNaN(r2) !== isNaN(i)) return isNaN(r2) ? 1 : -1;
        if (typeof r2 != typeof i && (r2 += "", i += ""), r2 < i) return -1;
        if (r2 > i) return 1;
      }
      return 0;
    };
  }, 391(e2, t2, n2) {
    var r2 = n2(180), i = n2(181), o = n2(31), a = n2(67), s = n2(833), u = n2(717), c = n2(801);
    c.alea = r2, c.xor128 = i, c.xorwow = o, c.xorshift7 = a, c.xor4096 = s, c.tychei = u, e2.exports = c;
  }, 180(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3, n3 = this, r3 = (t3 = 4022871197, function(e5) {
          e5 = String(e5);
          for (var n4 = 0; n4 < e5.length; n4++) {
            var r4 = 0.02519603282416938 * (t3 += e5.charCodeAt(n4));
            r4 -= t3 = r4 >>> 0, t3 = (r4 *= t3) >>> 0, t3 += 4294967296 * (r4 -= t3);
          }
          return 23283064365386963e-26 * (t3 >>> 0);
        });
        n3.next = function() {
          var e5 = 2091639 * n3.s0 + 23283064365386963e-26 * n3.c;
          return n3.s0 = n3.s1, n3.s1 = n3.s2, n3.s2 = e5 - (n3.c = 0 | e5);
        }, n3.c = 1, n3.s0 = r3(" "), n3.s1 = r3(" "), n3.s2 = r3(" "), n3.s0 -= r3(e4), n3.s0 < 0 && (n3.s0 += 1), n3.s1 -= r3(e4), n3.s1 < 0 && (n3.s1 += 1), n3.s2 -= r3(e4), n3.s2 < 0 && (n3.s2 += 1), r3 = null;
      }
      function a(e4, t3) {
        return t3.c = e4.c, t3.s0 = e4.s0, t3.s1 = e4.s1, t3.s2 = e4.s2, t3;
      }
      function s(e4, t3) {
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = n3.next;
        return i2.int32 = function() {
          return 4294967296 * n3.next() | 0;
        }, i2.double = function() {
          return i2() + 11102230246251565e-32 * (2097152 * i2() | 0);
        }, i2.quick = i2, r3 && ("object" == typeof r3 && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.alea = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 717(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3 = this, n3 = "";
        t3.next = function() {
          var e5 = t3.b, n4 = t3.c, r4 = t3.d, i2 = t3.a;
          return e5 = e5 << 25 ^ e5 >>> 7 ^ n4, n4 = n4 - r4 | 0, r4 = r4 << 24 ^ r4 >>> 8 ^ i2, i2 = i2 - e5 | 0, t3.b = e5 = e5 << 20 ^ e5 >>> 12 ^ n4, t3.c = n4 = n4 - r4 | 0, t3.d = r4 << 16 ^ n4 >>> 16 ^ i2, t3.a = i2 - e5 | 0;
        }, t3.a = 0, t3.b = 0, t3.c = -1640531527, t3.d = 1367130551, e4 === Math.floor(e4) ? (t3.a = e4 / 4294967296 | 0, t3.b = 0 | e4) : n3 += e4;
        for (var r3 = 0; r3 < n3.length + 20; r3++) t3.b ^= 0 | n3.charCodeAt(r3), t3.next();
      }
      function a(e4, t3) {
        return t3.a = e4.a, t3.b = e4.b, t3.c = e4.c, t3.d = e4.d, t3;
      }
      function s(e4, t3) {
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = function() {
          return (n3.next() >>> 0) / 4294967296;
        };
        return i2.double = function() {
          do {
            var e5 = ((n3.next() >>> 11) + (n3.next() >>> 0) / 4294967296) / (1 << 21);
          } while (0 === e5);
          return e5;
        }, i2.int32 = n3.next, i2.quick = i2, r3 && ("object" == typeof r3 && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.tychei = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 181(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3 = this, n3 = "";
        t3.x = 0, t3.y = 0, t3.z = 0, t3.w = 0, t3.next = function() {
          var e5 = t3.x ^ t3.x << 11;
          return t3.x = t3.y, t3.y = t3.z, t3.z = t3.w, t3.w ^= t3.w >>> 19 ^ e5 ^ e5 >>> 8;
        }, e4 === (0 | e4) ? t3.x = e4 : n3 += e4;
        for (var r3 = 0; r3 < n3.length + 64; r3++) t3.x ^= 0 | n3.charCodeAt(r3), t3.next();
      }
      function a(e4, t3) {
        return t3.x = e4.x, t3.y = e4.y, t3.z = e4.z, t3.w = e4.w, t3;
      }
      function s(e4, t3) {
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = function() {
          return (n3.next() >>> 0) / 4294967296;
        };
        return i2.double = function() {
          do {
            var e5 = ((n3.next() >>> 11) + (n3.next() >>> 0) / 4294967296) / (1 << 21);
          } while (0 === e5);
          return e5;
        }, i2.int32 = n3.next, i2.quick = i2, r3 && ("object" == typeof r3 && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.xor128 = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 833(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3 = this;
        t3.next = function() {
          var e5, n3, r3 = t3.w, i2 = t3.X, o2 = t3.i;
          return t3.w = r3 = r3 + 1640531527 | 0, n3 = i2[o2 + 34 & 127], e5 = i2[o2 = o2 + 1 & 127], n3 ^= n3 << 13, e5 ^= e5 << 17, n3 ^= n3 >>> 15, e5 ^= e5 >>> 12, n3 = i2[o2] = n3 ^ e5, t3.i = o2, n3 + (r3 ^ r3 >>> 16) | 0;
        }, function(e5, t4) {
          var n3, r3, i2, o2, a2, s2 = [], u = 128;
          for (t4 === (0 | t4) ? (r3 = t4, t4 = null) : (t4 += "\0", r3 = 0, u = Math.max(u, t4.length)), i2 = 0, o2 = -32; o2 < u; ++o2) t4 && (r3 ^= t4.charCodeAt((o2 + 32) % t4.length)), 0 === o2 && (a2 = r3), r3 ^= r3 << 10, r3 ^= r3 >>> 15, r3 ^= r3 << 4, r3 ^= r3 >>> 13, o2 >= 0 && (a2 = a2 + 1640531527 | 0, i2 = 0 == (n3 = s2[127 & o2] ^= r3 + a2) ? i2 + 1 : 0);
          for (i2 >= 128 && (s2[127 & (t4 && t4.length || 0)] = -1), i2 = 127, o2 = 512; o2 > 0; --o2) r3 = s2[i2 + 34 & 127], n3 = s2[i2 = i2 + 1 & 127], r3 ^= r3 << 13, n3 ^= n3 << 17, r3 ^= r3 >>> 15, n3 ^= n3 >>> 12, s2[i2] = r3 ^ n3;
          e5.w = a2, e5.X = s2, e5.i = i2;
        }(t3, e4);
      }
      function a(e4, t3) {
        return t3.i = e4.i, t3.w = e4.w, t3.X = e4.X.slice(), t3;
      }
      function s(e4, t3) {
        null == e4 && (e4 = +/* @__PURE__ */ new Date());
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = function() {
          return (n3.next() >>> 0) / 4294967296;
        };
        return i2.double = function() {
          do {
            var e5 = ((n3.next() >>> 11) + (n3.next() >>> 0) / 4294967296) / (1 << 21);
          } while (0 === e5);
          return e5;
        }, i2.int32 = n3.next, i2.quick = i2, r3 && (r3.X && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.xor4096 = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 67(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3 = this;
        t3.next = function() {
          var e5, n3, r3 = t3.x, i2 = t3.i;
          return e5 = r3[i2], n3 = (e5 ^= e5 >>> 7) ^ e5 << 24, n3 ^= (e5 = r3[i2 + 1 & 7]) ^ e5 >>> 10, n3 ^= (e5 = r3[i2 + 3 & 7]) ^ e5 >>> 3, n3 ^= (e5 = r3[i2 + 4 & 7]) ^ e5 << 7, e5 = r3[i2 + 7 & 7], n3 ^= (e5 ^= e5 << 13) ^ e5 << 9, r3[i2] = n3, t3.i = i2 + 1 & 7, n3;
        }, function(e5, t4) {
          var n3, r3 = [];
          if (t4 === (0 | t4)) r3[0] = t4;
          else for (t4 = "" + t4, n3 = 0; n3 < t4.length; ++n3) r3[7 & n3] = r3[7 & n3] << 15 ^ t4.charCodeAt(n3) + r3[n3 + 1 & 7] << 13;
          for (; r3.length < 8; ) r3.push(0);
          for (n3 = 0; n3 < 8 && 0 === r3[n3]; ++n3) ;
          for (8 == n3 ? r3[7] = -1 : r3[n3], e5.x = r3, e5.i = 0, n3 = 256; n3 > 0; --n3) e5.next();
        }(t3, e4);
      }
      function a(e4, t3) {
        return t3.x = e4.x.slice(), t3.i = e4.i, t3;
      }
      function s(e4, t3) {
        null == e4 && (e4 = +/* @__PURE__ */ new Date());
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = function() {
          return (n3.next() >>> 0) / 4294967296;
        };
        return i2.double = function() {
          do {
            var e5 = ((n3.next() >>> 11) + (n3.next() >>> 0) / 4294967296) / (1 << 21);
          } while (0 === e5);
          return e5;
        }, i2.int32 = n3.next, i2.quick = i2, r3 && (r3.x && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.xorshift7 = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 31(e2, t2, n2) {
    var r2;
    !function(e3, i) {
      function o(e4) {
        var t3 = this, n3 = "";
        t3.next = function() {
          var e5 = t3.x ^ t3.x >>> 2;
          return t3.x = t3.y, t3.y = t3.z, t3.z = t3.w, t3.w = t3.v, (t3.d = t3.d + 362437 | 0) + (t3.v = t3.v ^ t3.v << 4 ^ e5 ^ e5 << 1) | 0;
        }, t3.x = 0, t3.y = 0, t3.z = 0, t3.w = 0, t3.v = 0, e4 === (0 | e4) ? t3.x = e4 : n3 += e4;
        for (var r3 = 0; r3 < n3.length + 64; r3++) t3.x ^= 0 | n3.charCodeAt(r3), r3 == n3.length && (t3.d = t3.x << 10 ^ t3.x >>> 4), t3.next();
      }
      function a(e4, t3) {
        return t3.x = e4.x, t3.y = e4.y, t3.z = e4.z, t3.w = e4.w, t3.v = e4.v, t3.d = e4.d, t3;
      }
      function s(e4, t3) {
        var n3 = new o(e4), r3 = t3 && t3.state, i2 = function() {
          return (n3.next() >>> 0) / 4294967296;
        };
        return i2.double = function() {
          do {
            var e5 = ((n3.next() >>> 11) + (n3.next() >>> 0) / 4294967296) / (1 << 21);
          } while (0 === e5);
          return e5;
        }, i2.int32 = n3.next, i2.quick = i2, r3 && ("object" == typeof r3 && a(r3, n3), i2.state = function() {
          return a(n3, {});
        }), i2;
      }
      i && i.exports ? i.exports = s : n2.amdD && n2.amdO ? void 0 === (r2 = (function() {
        return s;
      }).call(t2, n2, t2, i)) || (i.exports = r2) : this.xorwow = s;
    }(0, e2 = n2.nmd(e2), n2.amdD);
  }, 801(e2, t2, n2) {
    var r2;
    !function(i, o, a) {
      var s, u = 256, c = a.pow(u, 6), l = a.pow(2, 52), f = 2 * l, p = 255;
      function m(e3, t3, n3) {
        var r3 = [], p2 = y(g((t3 = 1 == t3 ? { entropy: true } : t3 || {}).entropy ? [e3, x(o)] : null == e3 ? function() {
          try {
            var e4;
            return s && (e4 = s.randomBytes) ? e4 = e4(u) : (e4 = new Uint8Array(u), (i.crypto || i.msCrypto).getRandomValues(e4)), x(e4);
          } catch (e5) {
            var t4 = i.navigator, n4 = t4 && t4.plugins;
            return [+/* @__PURE__ */ new Date(), i, n4, i.screen, x(o)];
          }
        }() : e3, 3), r3), m2 = new d(r3), b = function() {
          for (var e4 = m2.g(6), t4 = c, n4 = 0; e4 < l; ) e4 = (e4 + n4) * u, t4 *= u, n4 = m2.g(1);
          for (; e4 >= f; ) e4 /= 2, t4 /= 2, n4 >>>= 1;
          return (e4 + n4) / t4;
        };
        return b.int32 = function() {
          return 0 | m2.g(4);
        }, b.quick = function() {
          return m2.g(4) / 4294967296;
        }, b.double = b, y(x(m2.S), o), (t3.pass || n3 || function(e4, t4, n4, r4) {
          return r4 && (r4.S && h(r4, m2), e4.state = function() {
            return h(m2, {});
          }), n4 ? (a.random = e4, t4) : e4;
        })(b, p2, "global" in t3 ? t3.global : this == a, t3.state);
      }
      function d(e3) {
        var t3, n3 = e3.length, r3 = this, i2 = 0, o2 = r3.i = r3.j = 0, a2 = r3.S = [];
        for (n3 || (e3 = [n3++]); i2 < u; ) a2[i2] = i2++;
        for (i2 = 0; i2 < u; i2++) a2[i2] = a2[o2 = p & o2 + e3[i2 % n3] + (t3 = a2[i2])], a2[o2] = t3;
        (r3.g = function(e4) {
          for (var t4, n4 = 0, i3 = r3.i, o3 = r3.j, a3 = r3.S; e4--; ) t4 = a3[i3 = p & i3 + 1], n4 = n4 * u + a3[p & (a3[i3] = a3[o3 = p & o3 + t4]) + (a3[o3] = t4)];
          return r3.i = i3, r3.j = o3, n4;
        })(u);
      }
      function h(e3, t3) {
        return t3.i = e3.i, t3.j = e3.j, t3.S = e3.S.slice(), t3;
      }
      function g(e3, t3) {
        var n3, r3 = [], i2 = typeof e3;
        if (t3 && "object" == i2) for (n3 in e3) try {
          r3.push(g(e3[n3], t3 - 1));
        } catch (e4) {
        }
        return r3.length ? r3 : "string" == i2 ? e3 : e3 + "\0";
      }
      function y(e3, t3) {
        for (var n3, r3 = e3 + "", i2 = 0; i2 < r3.length; ) t3[p & i2] = p & (n3 ^= 19 * t3[p & i2]) + r3.charCodeAt(i2++);
        return x(t3);
      }
      function x(e3) {
        return String.fromCharCode.apply(0, e3);
      }
      if (y(a.random(), o), e2.exports) {
        e2.exports = m;
        try {
          s = n2(234);
        } catch (e3) {
        }
      } else void 0 === (r2 = (function() {
        return m;
      }).call(t2, n2, t2, e2)) || (e2.exports = r2);
    }("undefined" != typeof self ? self : this, [], Math);
  }, 504(e2) {
    function t2() {
    }
    t2.prototype = { on: function(e3, t3, n2) {
      var r2 = this.e || (this.e = {});
      return (r2[e3] || (r2[e3] = [])).push({ fn: t3, ctx: n2 }), this;
    }, once: function(e3, t3, n2) {
      var r2 = this;
      function i() {
        r2.off(e3, i), t3.apply(n2, arguments);
      }
      return i._ = t3, this.on(e3, i, n2);
    }, emit: function(e3) {
      for (var t3 = [].slice.call(arguments, 1), n2 = ((this.e || (this.e = {}))[e3] || []).slice(), r2 = 0, i = n2.length; r2 < i; r2++) n2[r2].fn.apply(n2[r2].ctx, t3);
      return this;
    }, off: function(e3, t3) {
      var n2 = this.e || (this.e = {}), r2 = n2[e3], i = [];
      if (r2 && t3) for (var o = 0, a = r2.length; o < a; o++) r2[o].fn !== t3 && r2[o].fn._ !== t3 && i.push(r2[o]);
      return i.length ? n2[e3] = i : delete n2[e3], this;
    } }, e2.exports = t2, e2.exports.TinyEmitter = t2;
  }, 234() {
  }, 369(e2) {
    e2.exports = function() {
      "use strict";
      function e3() {
        return true;
      }
      function t2() {
        return false;
      }
      function n2() {
      }
      const r2 = "Argument is not a typed-function.";
      return function i() {
        function o(e4) {
          return "object" == typeof e4 && null !== e4 && e4.constructor === Object;
        }
        const a = [{ name: "number", test: function(e4) {
          return "number" == typeof e4;
        } }, { name: "string", test: function(e4) {
          return "string" == typeof e4;
        } }, { name: "boolean", test: function(e4) {
          return "boolean" == typeof e4;
        } }, { name: "Function", test: function(e4) {
          return "function" == typeof e4;
        } }, { name: "Array", test: Array.isArray }, { name: "Date", test: function(e4) {
          return e4 instanceof Date;
        } }, { name: "RegExp", test: function(e4) {
          return e4 instanceof RegExp;
        } }, { name: "Object", test: o }, { name: "null", test: function(e4) {
          return null === e4;
        } }, { name: "undefined", test: function(e4) {
          return void 0 === e4;
        } }], s = { name: "any", test: e3, isAny: true };
        let u, c, l = 0, f = { createCount: 0 };
        function p(e4) {
          const t3 = u.get(e4);
          if (t3) return t3;
          let n3 = 'Unknown type "' + e4 + '"';
          const r3 = e4.toLowerCase();
          let i2;
          for (i2 of c) if (i2.toLowerCase() === r3) {
            n3 += '. Did you mean "' + i2 + '" ?';
            break;
          }
          throw new TypeError(n3);
        }
        function m(e4) {
          let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "any";
          const n3 = t3 ? p(t3).index : c.length, r3 = [];
          for (let t4 = 0; t4 < e4.length; ++t4) {
            if (!e4[t4] || "string" != typeof e4[t4].name || "function" != typeof e4[t4].test) throw new TypeError("Object with properties {name: string, test: function} expected");
            const i3 = e4[t4].name;
            if (u.has(i3)) throw new TypeError('Duplicate type name "' + i3 + '"');
            r3.push(i3), u.set(i3, { name: i3, test: e4[t4].test, isAny: e4[t4].isAny, index: n3 + t4, conversionsTo: [] });
          }
          const i2 = c.slice(n3);
          c = c.slice(0, n3).concat(r3).concat(i2);
          for (let e5 = n3 + r3.length; e5 < c.length; ++e5) u.get(c[e5]).index = e5;
        }
        function d() {
          u = /* @__PURE__ */ new Map(), c = [], l = 0, m([s], false);
        }
        function h(e4) {
          const t3 = c.filter((t4) => {
            const n3 = u.get(t4);
            return !n3.isAny && n3.test(e4);
          });
          return t3.length ? t3 : ["any"];
        }
        function g(e4) {
          return e4 && "function" == typeof e4 && "_typedFunctionData" in e4;
        }
        function y(e4, t3, n3) {
          if (!g(e4)) throw new TypeError(r2);
          const i2 = n3 && n3.exact, o2 = N(Array.isArray(t3) ? t3.join(",") : t3), a2 = x(o2);
          if (!i2 || a2 in e4.signatures) {
            const t4 = e4._typedFunctionData.signatureMap.get(a2);
            if (t4) return t4;
          }
          const s2 = o2.length;
          let u2, c2;
          if (i2) {
            let t4;
            for (t4 in u2 = [], e4.signatures) u2.push(e4._typedFunctionData.signatureMap.get(t4));
          } else u2 = e4._typedFunctionData.signatures;
          for (let e5 = 0; e5 < s2; ++e5) {
            const t4 = o2[e5], n4 = [];
            let r3;
            for (r3 of u2) {
              const i3 = M(r3.params, e5);
              if (i3 && (!t4.restParam || i3.restParam)) {
                if (!i3.hasAny) {
                  const e6 = v(i3);
                  if (t4.types.some((t5) => !e6.has(t5.name))) continue;
                }
                n4.push(r3);
              }
            }
            if (u2 = n4, 0 === u2.length) break;
          }
          for (c2 of u2) if (c2.params.length <= s2) return c2;
          throw new TypeError("Signature not found (signature: " + (e4.name || "unnamed") + "(" + x(o2, ", ") + "))");
        }
        function x(e4) {
          let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ",";
          return e4.map((e5) => e5.name).join(t3);
        }
        function b(e4) {
          const t3 = 0 === e4.indexOf("..."), n3 = (t3 ? e4.length > 3 ? e4.slice(3) : "any" : e4).split("|").map((e5) => p(e5.trim()));
          let r3 = false, i2 = t3 ? "..." : "";
          return { types: n3.map(function(e5) {
            return r3 = e5.isAny || r3, i2 += e5.name + "|", { name: e5.name, typeIndex: e5.index, test: e5.test, isAny: e5.isAny, conversion: null, conversionIndex: -1 };
          }), name: i2.slice(0, -1), hasAny: r3, hasConversion: false, restParam: t3 };
        }
        function w(e4) {
          const t3 = function(e5) {
            if (0 === e5.length) return [];
            const t4 = e5.map(p);
            e5.length > 1 && t4.sort((e6, t5) => e6.index - t5.index);
            let n4 = t4[0].conversionsTo;
            if (1 === e5.length) return n4;
            n4 = n4.concat([]);
            const r4 = new Set(e5);
            for (let e6 = 1; e6 < t4.length; ++e6) {
              let i3;
              for (i3 of t4[e6].conversionsTo) r4.has(i3.from) || (n4.push(i3), r4.add(i3.from));
            }
            return n4;
          }(e4.types.map((e5) => e5.name));
          let n3 = e4.hasAny, r3 = e4.name;
          const i2 = t3.map(function(e5) {
            const t4 = p(e5.from);
            return n3 = t4.isAny || n3, r3 += "|" + e5.from, { name: e5.from, typeIndex: t4.index, test: t4.test, isAny: t4.isAny, conversion: e5, conversionIndex: e5.index };
          });
          return { types: e4.types.concat(i2), name: r3, hasAny: n3, hasConversion: i2.length > 0, restParam: e4.restParam };
        }
        function v(e4) {
          return e4.typeSet || (e4.typeSet = /* @__PURE__ */ new Set(), e4.types.forEach((t3) => e4.typeSet.add(t3.name))), e4.typeSet;
        }
        function N(e4) {
          const t3 = [];
          if ("string" != typeof e4) throw new TypeError("Signatures must be strings");
          const n3 = e4.trim();
          if ("" === n3) return t3;
          const r3 = n3.split(",");
          for (let e5 = 0; e5 < r3.length; ++e5) {
            const n4 = b(r3[e5].trim());
            if (n4.restParam && e5 !== r3.length - 1) throw new SyntaxError('Unexpected rest parameter "' + r3[e5] + '": only allowed for the last parameter');
            if (0 === n4.types.length) return null;
            t3.push(n4);
          }
          return t3;
        }
        function E(e4) {
          const t3 = H(e4);
          return !!t3 && t3.restParam;
        }
        function A(t3) {
          if (t3 && 0 !== t3.types.length) {
            if (1 === t3.types.length) return p(t3.types[0].name).test;
            if (2 === t3.types.length) {
              const e4 = p(t3.types[0].name).test, n3 = p(t3.types[1].name).test;
              return function(t4) {
                return e4(t4) || n3(t4);
              };
            }
            {
              const e4 = t3.types.map(function(e5) {
                return p(e5.name).test;
              });
              return function(t4) {
                for (let n3 = 0; n3 < e4.length; n3++) if (e4[n3](t4)) return true;
                return false;
              };
            }
          }
          return e3;
        }
        function S(e4) {
          let t3, n3, r3;
          if (E(e4)) {
            t3 = $(e4).map(A);
            const n4 = t3.length, r4 = A(H(e4)), i2 = function(e5) {
              for (let t4 = n4; t4 < e5.length; t4++) if (!r4(e5[t4])) return false;
              return true;
            };
            return function(e5) {
              for (let n5 = 0; n5 < t3.length; n5++) if (!t3[n5](e5[n5])) return false;
              return i2(e5) && e5.length >= n4 + 1;
            };
          }
          return 0 === e4.length ? function(e5) {
            return 0 === e5.length;
          } : 1 === e4.length ? (n3 = A(e4[0]), function(e5) {
            return n3(e5[0]) && 1 === e5.length;
          }) : 2 === e4.length ? (n3 = A(e4[0]), r3 = A(e4[1]), function(e5) {
            return n3(e5[0]) && r3(e5[1]) && 2 === e5.length;
          }) : (t3 = e4.map(A), function(e5) {
            for (let n4 = 0; n4 < t3.length; n4++) if (!t3[n4](e5[n4])) return false;
            return e5.length === t3.length;
          });
        }
        function M(e4, t3) {
          return t3 < e4.length ? e4[t3] : E(e4) ? H(e4) : null;
        }
        function C(e4, t3) {
          const n3 = M(e4, t3);
          return n3 ? v(n3) : /* @__PURE__ */ new Set();
        }
        function T(e4) {
          return null === e4.conversion || void 0 === e4.conversion;
        }
        function B(e4, t3) {
          const n3 = /* @__PURE__ */ new Set();
          return e4.forEach((e5) => {
            const r3 = C(e5.params, t3);
            let i2;
            for (i2 of r3) n3.add(i2);
          }), n3.has("any") ? ["any"] : Array.from(n3);
        }
        function F(e4, t3, n3) {
          let r3, i2;
          const o2 = e4 || "unnamed";
          let a2, s2 = n3;
          for (a2 = 0; a2 < t3.length; a2++) {
            const e5 = [];
            if (s2.forEach((n4) => {
              const r4 = A(M(n4.params, a2));
              (a2 < n4.params.length || E(n4.params)) && r4(t3[a2]) && e5.push(n4);
            }), 0 === e5.length) {
              if (i2 = B(s2, a2), i2.length > 0) {
                const e6 = h(t3[a2]);
                return r3 = new TypeError("Unexpected type of argument in function " + o2 + " (expected: " + i2.join(" or ") + ", actual: " + e6.join(" | ") + ", index: " + a2 + ")"), r3.data = { category: "wrongType", fn: o2, index: a2, actual: e6, expected: i2 }, r3;
              }
            } else s2 = e5;
          }
          const u2 = s2.map(function(e5) {
            return E(e5.params) ? 1 / 0 : e5.params.length;
          });
          if (t3.length < Math.min.apply(null, u2)) return i2 = B(s2, a2), r3 = new TypeError("Too few arguments in function " + o2 + " (expected: " + i2.join(" or ") + ", index: " + t3.length + ")"), r3.data = { category: "tooFewArgs", fn: o2, index: t3.length, expected: i2 }, r3;
          const c2 = Math.max.apply(null, u2);
          if (t3.length > c2) return r3 = new TypeError("Too many arguments in function " + o2 + " (expected: " + c2 + ", actual: " + t3.length + ")"), r3.data = { category: "tooManyArgs", fn: o2, index: t3.length, expectedLength: c2 }, r3;
          const l2 = [];
          for (let e5 = 0; e5 < t3.length; ++e5) l2.push(h(t3[e5]).join("|"));
          return r3 = new TypeError('Arguments of type "' + l2.join(", ") + '" do not match any of the defined signatures of function ' + o2 + "."), r3.data = { category: "mismatch", actual: l2 }, r3;
        }
        function D(e4) {
          let t3 = c.length + 1;
          for (let n3 = 0; n3 < e4.types.length; n3++) T(e4.types[n3]) && (t3 = Math.min(t3, e4.types[n3].typeIndex));
          return t3;
        }
        function O(e4) {
          let t3 = l + 1;
          for (let n3 = 0; n3 < e4.types.length; n3++) T(e4.types[n3]) || (t3 = Math.min(t3, e4.types[n3].conversionIndex));
          return t3;
        }
        function _(e4, t3) {
          if (e4.hasAny) {
            if (!t3.hasAny) return 1;
          } else if (t3.hasAny) return -1;
          if (e4.restParam) {
            if (!t3.restParam) return 1;
          } else if (t3.restParam) return -1;
          if (e4.hasConversion) {
            if (!t3.hasConversion) return 1;
          } else if (t3.hasConversion) return -1;
          const n3 = D(e4) - D(t3);
          if (n3 < 0) return -1;
          if (n3 > 0) return 1;
          const r3 = O(e4) - O(t3);
          return r3 < 0 ? -1 : r3 > 0 ? 1 : 0;
        }
        function z(e4, t3) {
          const n3 = e4.params, r3 = t3.params, i2 = H(n3), o2 = H(r3), a2 = E(n3), s2 = E(r3);
          if (a2 && i2.hasAny) {
            if (!s2 || !o2.hasAny) return 1;
          } else if (s2 && o2.hasAny) return -1;
          let u2, c2 = 0, l2 = 0;
          for (u2 of n3) u2.hasAny && ++c2, u2.hasConversion && ++l2;
          let f2 = 0, p2 = 0;
          for (u2 of r3) u2.hasAny && ++f2, u2.hasConversion && ++p2;
          if (c2 !== f2) return c2 - f2;
          if (a2 && i2.hasConversion) {
            if (!s2 || !o2.hasConversion) return 1;
          } else if (s2 && o2.hasConversion) return -1;
          if (l2 !== p2) return l2 - p2;
          if (a2) {
            if (!s2) return 1;
          } else if (s2) return -1;
          const m2 = (n3.length - r3.length) * (a2 ? -1 : 1);
          if (0 !== m2) return m2;
          const d2 = [];
          let h2, g2 = 0;
          for (let e5 = 0; e5 < n3.length; ++e5) {
            const t4 = _(n3[e5], r3[e5]);
            d2.push(t4), g2 += t4;
          }
          if (0 !== g2) return g2;
          for (h2 of d2) if (0 !== h2) return h2;
          return 0;
        }
        function I(e4, t3) {
          let n3 = t3;
          if (e4.some((e5) => e5.hasConversion)) {
            const r4 = E(e4), i2 = e4.map(q);
            n3 = function() {
              const e5 = [], n4 = r4 ? arguments.length - 1 : arguments.length;
              for (let t4 = 0; t4 < n4; t4++) e5[t4] = i2[t4](arguments[t4]);
              return r4 && (e5[n4] = arguments[n4].map(i2[n4])), t3.apply(this, e5);
            };
          }
          let r3 = n3;
          if (E(e4)) {
            const t4 = e4.length - 1;
            r3 = function() {
              return n3.apply(this, G(arguments, 0, t4).concat([G(arguments, t4)]));
            };
          }
          return r3;
        }
        function q(e4) {
          let t3, n3, r3, i2;
          const o2 = [], a2 = [];
          switch (e4.types.forEach(function(e5) {
            e5.conversion && (o2.push(p(e5.conversion.from).test), a2.push(e5.conversion.convert));
          }), a2.length) {
            case 0:
              return function(e5) {
                return e5;
              };
            case 1:
              return t3 = o2[0], r3 = a2[0], function(e5) {
                return t3(e5) ? r3(e5) : e5;
              };
            case 2:
              return t3 = o2[0], n3 = o2[1], r3 = a2[0], i2 = a2[1], function(e5) {
                return t3(e5) ? r3(e5) : n3(e5) ? i2(e5) : e5;
              };
            default:
              return function(e5) {
                for (let t4 = 0; t4 < a2.length; t4++) if (o2[t4](e5)) return a2[t4](e5);
                return e5;
              };
          }
        }
        function k(e4) {
          return function e5(t3, n3, r3) {
            if (n3 < t3.length) {
              const a2 = t3[n3];
              let s2 = [];
              if (a2.restParam) {
                const e6 = a2.types.filter(T);
                e6.length < a2.types.length && s2.push({ types: e6, name: "..." + e6.map((e7) => e7.name).join("|"), hasAny: e6.some((e7) => e7.isAny), hasConversion: false, restParam: true }), s2.push(a2);
              } else s2 = a2.types.map(function(e6) {
                return { types: [e6], name: e6.name, hasAny: e6.isAny, hasConversion: e6.conversion, restParam: false };
              });
              return i2 = s2, o2 = function(i3) {
                return e5(t3, n3 + 1, r3.concat([i3]));
              }, Array.prototype.concat.apply([], i2.map(o2));
            }
            var i2, o2;
            return [r3];
          }(e4, 0, []);
        }
        function R(e4, t3) {
          const n3 = Math.max(e4.length, t3.length);
          for (let r4 = 0; r4 < n3; r4++) {
            const n4 = C(e4, r4), i3 = C(t3, r4);
            let o3, a3 = false;
            for (o3 of i3) if (n4.has(o3)) {
              a3 = true;
              break;
            }
            if (!a3) return false;
          }
          const r3 = e4.length, i2 = t3.length, o2 = E(e4), a2 = E(t3);
          return o2 ? a2 ? r3 === i2 : i2 >= r3 : a2 ? r3 >= i2 : r3 === i2;
        }
        function P(e4, t3, n3) {
          const r3 = [];
          let i2;
          for (i2 of e4) {
            let e5 = n3[i2];
            if ("number" != typeof e5) throw new TypeError('No definition for referenced signature "' + i2 + '"');
            if (e5 = t3[e5], "function" != typeof e5) return false;
            r3.push(e5);
          }
          return r3;
        }
        function U(e4, t3, n3) {
          const r3 = function(e5) {
            return e5.map((e6) => Y(e6) ? V(e6.referToSelf.callback) : W(e6) ? Z(e6.referTo.references, e6.referTo.callback) : e6);
          }(e4), i2 = new Array(r3.length).fill(false);
          let o2 = true;
          for (; o2; ) {
            o2 = false;
            let e5 = true;
            for (let a2 = 0; a2 < r3.length; ++a2) {
              if (i2[a2]) continue;
              const s2 = r3[a2];
              if (Y(s2)) r3[a2] = s2.referToSelf.callback(n3), r3[a2].referToSelf = s2.referToSelf, i2[a2] = true, e5 = false;
              else if (W(s2)) {
                const n4 = P(s2.referTo.references, r3, t3);
                n4 ? (r3[a2] = s2.referTo.callback.apply(this, n4), r3[a2].referTo = s2.referTo, i2[a2] = true, e5 = false) : o2 = true;
              }
            }
            if (e5 && o2) throw new SyntaxError("Circular reference detected in resolving typed.referTo");
          }
          return r3;
        }
        function j(e4, r3) {
          if (f.createCount++, 0 === Object.keys(r3).length) throw new SyntaxError("No signatures provided");
          f.warnAgainstDeprecatedThis && function(e5) {
            const t3 = /\bthis(\(|\.signatures\b)/;
            Object.keys(e5).forEach((n3) => {
              const r4 = e5[n3];
              if (t3.test(r4.toString())) throw new SyntaxError("Using `this` to self-reference a function is deprecated since typed-function@3. Use typed.referTo and typed.referToSelf instead.");
            });
          }(r3);
          const i2 = [], o2 = [], a2 = {}, s2 = [];
          let u2;
          for (u2 in r3) {
            if (!Object.prototype.hasOwnProperty.call(r3, u2)) continue;
            const e5 = N(u2);
            if (!e5) continue;
            i2.forEach(function(t4) {
              if (R(t4, e5)) throw new TypeError('Conflicting signatures "' + x(t4) + '" and "' + x(e5) + '".');
            }), i2.push(e5);
            const t3 = o2.length;
            o2.push(r3[u2]);
            const n3 = e5.map(w);
            let c3;
            for (c3 of k(n3)) {
              const e6 = x(c3);
              s2.push({ params: c3, name: e6, fn: t3 }), c3.every((e7) => !e7.hasConversion) && (a2[e6] = t3);
            }
          }
          s2.sort(z);
          const c2 = U(o2, a2, se);
          let l2;
          for (l2 in a2) Object.prototype.hasOwnProperty.call(a2, l2) && (a2[l2] = c2[a2[l2]]);
          const p2 = [], m2 = /* @__PURE__ */ new Map();
          for (l2 of s2) m2.has(l2.name) || (l2.fn = c2[l2.fn], p2.push(l2), m2.set(l2.name, l2));
          const d2 = p2[0] && p2[0].params.length <= 2 && !E(p2[0].params), h2 = p2[1] && p2[1].params.length <= 2 && !E(p2[1].params), g2 = p2[2] && p2[2].params.length <= 2 && !E(p2[2].params), y2 = p2[3] && p2[3].params.length <= 2 && !E(p2[3].params), b2 = p2[4] && p2[4].params.length <= 2 && !E(p2[4].params), v2 = p2[5] && p2[5].params.length <= 2 && !E(p2[5].params), M2 = d2 && h2 && g2 && y2 && b2 && v2;
          for (let e5 = 0; e5 < p2.length; ++e5) p2[e5].test = S(p2[e5].params);
          const C2 = d2 ? A(p2[0].params[0]) : t2, T2 = h2 ? A(p2[1].params[0]) : t2, B2 = g2 ? A(p2[2].params[0]) : t2, F2 = y2 ? A(p2[3].params[0]) : t2, D2 = b2 ? A(p2[4].params[0]) : t2, O2 = v2 ? A(p2[5].params[0]) : t2, _2 = d2 ? A(p2[0].params[1]) : t2, q2 = h2 ? A(p2[1].params[1]) : t2, P2 = g2 ? A(p2[2].params[1]) : t2, j2 = y2 ? A(p2[3].params[1]) : t2, L2 = b2 ? A(p2[4].params[1]) : t2, $2 = v2 ? A(p2[5].params[1]) : t2;
          for (let e5 = 0; e5 < p2.length; ++e5) p2[e5].implementation = I(p2[e5].params, p2[e5].fn);
          const H2 = d2 ? p2[0].implementation : n2, G2 = h2 ? p2[1].implementation : n2, Z2 = g2 ? p2[2].implementation : n2, V2 = y2 ? p2[3].implementation : n2, W2 = b2 ? p2[4].implementation : n2, Y2 = v2 ? p2[5].implementation : n2, J2 = d2 ? p2[0].params.length : -1, X2 = h2 ? p2[1].params.length : -1, Q2 = g2 ? p2[2].params.length : -1, K2 = y2 ? p2[3].params.length : -1, ee2 = b2 ? p2[4].params.length : -1, te = v2 ? p2[5].params.length : -1, ne = M2 ? 6 : 0, re = p2.length, ie = p2.map((e5) => e5.test), oe = p2.map((e5) => e5.implementation), ae = function() {
            for (let e5 = ne; e5 < re; e5++) if (ie[e5](arguments)) return oe[e5].apply(this, arguments);
            return f.onMismatch(e4, arguments, p2);
          };
          function se(e5, t3) {
            return arguments.length === J2 && C2(e5) && _2(t3) ? H2.apply(this, arguments) : arguments.length === X2 && T2(e5) && q2(t3) ? G2.apply(this, arguments) : arguments.length === Q2 && B2(e5) && P2(t3) ? Z2.apply(this, arguments) : arguments.length === K2 && F2(e5) && j2(t3) ? V2.apply(this, arguments) : arguments.length === ee2 && D2(e5) && L2(t3) ? W2.apply(this, arguments) : arguments.length === te && O2(e5) && $2(t3) ? Y2.apply(this, arguments) : ae.apply(this, arguments);
          }
          try {
            Object.defineProperty(se, "name", { value: e4 });
          } catch (e5) {
          }
          return se.signatures = a2, se._typedFunctionData = { signatures: p2, signatureMap: m2 }, se;
        }
        function L(e4, t3, n3) {
          throw F(e4, t3, n3);
        }
        function $(e4) {
          return G(e4, 0, e4.length - 1);
        }
        function H(e4) {
          return e4[e4.length - 1];
        }
        function G(e4, t3, n3) {
          return Array.prototype.slice.call(e4, t3, n3);
        }
        function Z(e4, t3) {
          return { referTo: { references: e4, callback: t3 } };
        }
        function V(e4) {
          if ("function" != typeof e4) throw new TypeError("Callback function expected as first argument");
          return { referToSelf: { callback: e4 } };
        }
        function W(e4) {
          return e4 && "object" == typeof e4.referTo && Array.isArray(e4.referTo.references) && "function" == typeof e4.referTo.callback;
        }
        function Y(e4) {
          return e4 && "object" == typeof e4.referToSelf && "function" == typeof e4.referToSelf.callback;
        }
        function J(e4, t3) {
          if (!e4) return t3;
          if (t3 && t3 !== e4) {
            const n3 = new Error("Function names do not match (expected: " + e4 + ", actual: " + t3 + ")");
            throw n3.data = { actual: t3, expected: e4 }, n3;
          }
          return e4;
        }
        function X(e4) {
          let t3;
          for (const n3 in e4) Object.prototype.hasOwnProperty.call(e4, n3) && (g(e4[n3]) || "string" == typeof e4[n3].signature) && (t3 = J(t3, e4[n3].name));
          return t3;
        }
        function Q(e4, t3) {
          let n3;
          for (n3 in t3) if (Object.prototype.hasOwnProperty.call(t3, n3)) {
            if (n3 in e4 && t3[n3] !== e4[n3]) {
              const r3 = new Error('Signature "' + n3 + '" is defined twice');
              throw r3.data = { signature: n3, sourceFunction: t3[n3], destFunction: e4[n3] }, r3;
            }
            e4[n3] = t3[n3];
          }
        }
        d(), m(a);
        const K = f;
        function ee(e4) {
          if (!e4 || "string" != typeof e4.from || "string" != typeof e4.to || "function" != typeof e4.convert) throw new TypeError("Object with properties {from: string, to: string, convert: function} expected");
          if (e4.to === e4.from) throw new SyntaxError('Illegal to define conversion from "' + e4.from + '" to itself.');
        }
        return f = function(e4) {
          const t3 = "string" == typeof e4;
          let n3 = t3 ? e4 : "";
          const r3 = {};
          for (let e5 = t3 ? 1 : 0; e5 < arguments.length; ++e5) {
            const i2 = arguments[e5];
            let a2, s2 = {};
            if ("function" == typeof i2 ? (a2 = i2.name, "string" == typeof i2.signature ? s2[i2.signature] = i2 : g(i2) && (s2 = i2.signatures)) : o(i2) && (s2 = i2, t3 || (a2 = X(i2))), 0 === Object.keys(s2).length) {
              const t4 = new TypeError("Argument to 'typed' at index " + e5 + " is not a (typed) function, nor an object with signatures as keys and functions as values.");
              throw t4.data = { index: e5, argument: i2 }, t4;
            }
            t3 || (n3 = J(n3, a2)), Q(r3, s2);
          }
          return j(n3 || "", r3);
        }, f.create = i, f.createCount = K.createCount, f.onMismatch = L, f.throwMismatchError = L, f.createError = F, f.clear = d, f.clearConversions = function() {
          let e4;
          for (e4 of c) u.get(e4).conversionsTo = [];
          l = 0;
        }, f.addTypes = m, f._findType = p, f.referTo = function() {
          const e4 = $(arguments).map((e5) => x(N(e5))), t3 = H(arguments);
          if ("function" != typeof t3) throw new TypeError("Callback function expected as last argument");
          return Z(e4, t3);
        }, f.referToSelf = V, f.convert = function(e4, t3) {
          const n3 = p(t3);
          if (n3.test(e4)) return e4;
          const r3 = n3.conversionsTo;
          if (0 === r3.length) throw new Error("There are no conversions to " + t3 + " defined.");
          for (let t4 = 0; t4 < r3.length; t4++) if (p(r3[t4].from).test(e4)) return r3[t4].convert(e4);
          throw new Error("Cannot convert " + e4 + " to " + t3);
        }, f.findSignature = y, f.find = function(e4, t3, n3) {
          return y(e4, t3, n3).implementation;
        }, f.isTypedFunction = g, f.warnAgainstDeprecatedThis = true, f.addType = function(e4, t3) {
          let n3 = "any";
          false !== t3 && u.has("Object") && (n3 = "Object"), f.addTypes([e4], n3);
        }, f.addConversion = function(e4) {
          let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { override: false };
          ee(e4);
          const n3 = p(e4.to), r3 = n3.conversionsTo.find((t4) => t4.from === e4.from);
          if (r3) {
            if (!t3 || !t3.override) throw new Error('There is already a conversion from "' + e4.from + '" to "' + n3.name + '"');
            f.removeConversion({ from: r3.from, to: e4.to, convert: r3.convert });
          }
          n3.conversionsTo.push({ from: e4.from, convert: e4.convert, index: l++ });
        }, f.addConversions = function(e4, t3) {
          e4.forEach((e5) => f.addConversion(e5, t3));
        }, f.removeConversion = function(e4) {
          ee(e4);
          const t3 = p(e4.to), n3 = function(e5, t4) {
            for (let n4 = 0; n4 < e5.length; n4++) if (t4(e5[n4])) return e5[n4];
          }(t3.conversionsTo, (t4) => t4.from === e4.from);
          if (!n3) throw new Error("Attempt to remove nonexistent conversion from " + e4.from + " to " + e4.to);
          if (n3.convert !== e4.convert) throw new Error("Conversion to remove does not match existing conversion");
          const r3 = t3.conversionsTo.indexOf(n3);
          t3.conversionsTo.splice(r3, 1);
        }, f.resolve = function(e4, t3) {
          if (!g(e4)) throw new TypeError(r2);
          const n3 = e4._typedFunctionData.signatures;
          for (let e5 = 0; e5 < n3.length; ++e5) if (n3[e5].test(t3)) return n3[e5];
          return null;
        }, f;
      }();
    }();
  } }, t = {};
  function n(r2) {
    var i = t[r2];
    if (void 0 !== i) return i.exports;
    var o = t[r2] = { id: r2, loaded: false, exports: {} };
    return e[r2].call(o.exports, o, o.exports, n), o.loaded = true, o.exports;
  }
  n.amdD = function() {
    throw new Error("define cannot be used indirect");
  }, n.amdO = {}, n.d = (e2, t2) => {
    for (var r2 in t2) n.o(t2, r2) && !n.o(e2, r2) && Object.defineProperty(e2, r2, { enumerable: true, get: t2[r2] });
  }, n.o = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2), n.r = (e2) => {
    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
  }, n.nmd = (e2) => (e2.paths = [], e2.children || (e2.children = []), e2);
  var r = {};
  return (() => {
    "use strict";
    n.d(r, { default: () => Ax });
    var e2 = {};
    n.r(e2), n.d(e2, { createAbs: () => _o, createAccessorNode: () => Gp, createAcos: () => of, createAcosh: () => Af, createAcot: () => Mf, createAcoth: () => Tf, createAcsc: () => Ff, createAcsch: () => Of, createAdd: () => Bp, createAddScalar: () => Ro, createAnd: () => el, createAndTransform: () => fx, createArg: () => Ss, createArrayNode: () => Vp, createAsec: () => zf, createAsech: () => qf, createAsin: () => Rf, createAsinh: () => Pf, createAssignmentNode: () => em, createAtan: () => Uf, createAtan2: () => Lf, createAtanh: () => Hf, createAtomicMass: () => my, createAvogadro: () => dy, createBellNumbers: () => jh, createBernoulli: () => Kd, createBigNumberClass: () => On, createBigint: () => Li, createBignumber: () => Vi, createBin: () => sc, createBitAnd: () => ys, createBitAndTransform: () => dx, createBitNot: () => bs, createBitOr: () => vs, createBitOrTransform: () => hx, createBitXor: () => As, createBlockNode: () => nm, createBohrMagneton: () => Vg, createBohrRadius: () => Kg, createBoltzmann: () => hy, createBoolean: () => Zi, createCatalan: () => $h, createCbrt: () => Lo, createCeil: () => Jo, createChain: () => gd, createChainClass: () => cd, createClassicalElectronRadius: () => ey, createClone: () => ii, createColumn: () => $s, createColumnTransform: () => ky, createCombinations: () => ih, createCombinationsWithRep: () => sh, createCompare: () => nl, createCompareNatural: () => al, createCompareText: () => cl, createCompile: () => Im, createComplex: () => Wi, createComplexClass: () => jn, createComposition: () => Gh, createConcat: () => js, createConcatTransform: () => Ky, createConditionalNode: () => im, createConductanceQuantum: () => Wg, createConj: () => Cs, createConstantNode: () => mm, createCorr: () => Xd, createCos: () => Zf, createCosh: () => Wf, createCot: () => Yf, createCoth: () => Xf, createCoulomb: () => Hg, createCoulombConstant: () => Gg, createCount: () => Gs, createCreateUnit: () => nf, createCross: () => Vs, createCsc: () => Qf, createCsch: () => ep, createCtranspose: () => Pu, createCube: () => Qo, createCumSum: () => Rd, createCumSumTransform: () => ax, createDeepEqual: () => Tl, createDen: () => yx, createDenseMatrixClass: () => ni, createDerivative: () => og, createDet: () => yd, createDeuteronMass: () => ay, createDiag: () => Ys, createDiff: () => pu, createDiffTransform: () => tx, createDistance: () => zd, createDivide: () => Od, createDivideScalar: () => vc, createDot: () => zp, createDotDivide: () => qc, createDotMultiply: () => Ka, createDotPow: () => zc, createE: () => Ag, createEfimovFactor: () => py, createEigs: () => vd, createElectricConstant: () => Lg, createElectronMass: () => ty, createElementaryCharge: () => Zg, createEqual: () => fl, createEqualScalar: () => Pi, createEqualText: () => dl, createErf: () => Zu, createEvaluate: () => km, createExp: () => Ko, createExpm: () => Ed, createExpm1: () => ta, createFactorial: () => wh, createFalse: () => xg, createFaraday: () => gy, createFermiCoupling: () => ny, createFft: () => Lu, createFibonacciHeapClass: () => jl, createFilter: () => Js, createFilterTransform: () => Ly, createFineStructure: () => ry, createFirstRadiation: () => yy, createFix: () => oa, createFlatten: () => Ks, createFloor: () => la, createForEach: () => tu, createForEachTransform: () => $y, createFormat: () => ac, createFraction: () => Yi, createFractionClass: () => ir, createFreqz: () => fg, createFunctionAssignmentNode: () => hm, createFunctionNode: () => Dm, createGamma: () => gh, createGasConstant: () => by, createGcd: () => Sa, createGetMatrixDataType: () => iu, createGravitationConstant: () => Rg, createGravity: () => Ty, createHartreeEnergy: () => iy, createHasNumericValue: () => Ai, createHelp: () => dd, createHelpClass: () => ud, createHex: () => cc, createHypot: () => Dp, createI: () => Og, createIdentity: () => au, createIfft: () => Hu, createIm: () => Ts, createImmutableDenseMatrixClass: () => Rl, createIndex: () => kp, createIndexClass: () => Pl, createIndexNode: () => ym, createIndexTransform: () => Hy, createInfinity: () => wg, createIntersect: () => Id, createInv: () => xd, createInverseConductanceQuantum: () => Yg, createInvmod: () => Ja, createIsBounded: () => Oi, createIsFinite: () => zi, createIsInteger: () => mi, createIsNaN: () => Fi, createIsNegative: () => wi, createIsNumeric: () => Ni, createIsPositive: () => Mi, createIsPrime: () => xc, createIsZero: () => Ti, createKldivergence: () => Nh, createKlitzing: () => Qg, createKron: () => uu, createLN10: () => Cg, createLN2: () => Mg, createLOG10E: () => Bg, createLOG2E: () => Tg, createLarger: () => Nl, createLargerEq: () => Sl, createLcm: () => Ca, createLeafCount: () => Vh, createLeftShift: () => Yc, createLgamma: () => xh, createLog: () => Tc, createLog10: () => Oa, createLog1p: () => Fc, createLog2: () => za, createLoschmidt: () => xy, createLsolve: () => Pc, createLsolveAll: () => $c, createLup: () => Lm, createLusolve: () => od, createLyap: () => Dd, createMad: () => $d, createMagneticConstant: () => jg, createMagneticFluxQuantum: () => Jg, createMap: () => lu, createMapSlices: () => Io, createMapSlicesTransform: () => qy, createMapTransform: () => Gy, createMatrix: () => Xi, createMatrixClass: () => ar, createMatrixFromColumns: () => ro, createMatrixFromFunction: () => Ki, createMatrixFromRows: () => to, createMax: () => ql, createMaxTransform: () => Vy, createMean: () => Ud, createMeanTransform: () => Wy, createMedian: () => Ld, createMin: () => kl, createMinTransform: () => Yy, createMod: () => ya, createMode: () => tc, createMolarMass: () => My, createMolarMassC12: () => Cy, createMolarPlanckConstant: () => wy, createMolarVolume: () => vy, createMultinomial: () => Ah, createMultiply: () => ka, createMultiplyScalar: () => Ia, createNaN: () => vg, createNeutronMass: () => sy, createNode: () => Pp, createNorm: () => _p, createNot: () => Is, createNthRoot: () => Pa, createNthRoots: () => Oc, createNuclearMagneton: () => Xg, createNull: () => bg, createNullish: () => ks, createNullishTransform: () => mx, createNum: () => gx, createNumber: () => ji, createNumeric: () => bc, createObjectNode: () => bm, createOct: () => uc, createOnes: () => mu, createOperatorNode: () => Nm, createOr: () => Rs, createOrTransform: () => px, createParenthesisNode: () => Am, createParse: () => _m, createParser: () => jm, createParserClass: () => Rm, createPartitionSelect: () => _l, createPermutations: () => Mh, createPhi: () => Sg, createPi: () => Ng, createPickRandom: () => Oh, createPinv: () => wd, createPlanckCharge: () => Oy, createPlanckConstant: () => Pg, createPlanckLength: () => By, createPlanckMass: () => Fy, createPlanckTemperature: () => _y, createPlanckTime: () => Dy, createPolynomialRoot: () => sd, createPow: () => Nc, createPrint: () => pc, createPrintTransform: () => lx, createProd: () => ic, createProtonMass: () => oy, createQr: () => $m, createQuantileSeq: () => Wd, createQuantileSeqTransform: () => ix, createQuantumOfCirculation: () => uy, createRandom: () => Ih, createRandomInt: () => kh, createRange: () => yu, createRangeClass: () => or, createRangeNode: () => Mm, createRangeTransform: () => Jy, createRationalize: () => sg, createRe: () => Bs, createReducedPlanckConstant: () => Ug, createRelationalNode: () => Tm, createReplacer: () => mg, createReshape: () => bu, createResize: () => wu, createResolve: () => tg, createResultSet: () => Ve, createReviver: () => pg, createRightArithShift: () => Xc, createRightLogShift: () => Kc, createRotate: () => Nu, createRotationMatrix: () => Au, createRound: () => Sc, createRow: () => Su, createRowTransform: () => Xy, createRydberg: () => cy, createSQRT1_2: () => Fg, createSQRT2: () => Dg, createSackurTetrode: () => Ny, createSchur: () => Bd, createSec: () => tp, createSech: () => rp, createSecondRadiation: () => Ey, createSetCartesian: () => lp, createSetDifference: () => pp, createSetDistinct: () => dp, createSetIntersect: () => gp, createSetIsSubset: () => xp, createSetMultiplicity: () => wp, createSetPowerset: () => Np, createSetSize: () => Ap, createSetSymDifference: () => Mp, createSetUnion: () => Tp, createSign: () => ja, createSimplify: () => Xh, createSimplifyConstant: () => Qh, createSimplifyCore: () => eg, createSin: () => ip, createSinh: () => ap, createSize: () => Cu, createSlu: () => nd, createSmaller: () => gl, createSmallerEq: () => bl, createSolveODE: () => Gu, createSort: () => Il, createSpaClass: () => Ll, createSparse: () => ef, createSparseMatrixClass: () => Ui, createSpeedOfLight: () => kg, createSplitUnit: () => oo, createSqrt: () => La, createSqrtm: () => Sd, createSquare: () => Ha, createSqueeze: () => Bu, createStd: () => Yd, createStdTransform: () => nx, createStefanBoltzmann: () => Ay, createStirlingS2: () => Ph, createString: () => Hi, createSubset: () => Du, createSubsetTransform: () => Qy, createSubtract: () => Za, createSubtractScalar: () => Uo, createSum: () => qd, createSumTransform: () => rx, createSylvester: () => Cd, createSymbolNode: () => Bm, createSymbolicEqual: () => rg, createTan: () => sp, createTanh: () => up, createTau: () => Eg, createThomsonCrossSection: () => ly, createTo: () => dc, createToBest: () => gc, createTrace: () => Ip, createTranspose: () => ku, createTrue: () => yg, createTypeOf: () => qi, createTyped: () => $e, createUnaryMinus: () => Fo, createUnaryPlus: () => Oo, createUnequal: () => Fl, createUnitClass: () => Jl, createUnitFunction: () => Ql, createUppercaseE: () => zg, createUppercasePi: () => _g, createUsolve: () => jc, createUsolveAll: () => Gc, createVacuumImpedance: () => $g, createVariance: () => Zd, createVarianceTransform: () => ux, createVersion: () => Ig, createWeakMixingAngle: () => fy, createWienDisplacement: () => Sy, createXgcd: () => Wa, createXor: () => Ps, createZeros: () => ju, createZeta: () => Ku, createZpk2tf: () => cg });
    var t2 = n(369);
    function i(e3, t3) {
      if (a(e3, t3) || s(e3, t3)) return e3[t3];
      if (u(e3, t3)) throw new Error(`Cannot access method "${t3}" as a property`);
      if (null == e3) throw new TypeError(`Cannot access property "${t3}": object is ${e3}`);
      throw new Error('No access to property "' + t3 + '"');
    }
    function o(e3, t3, n2) {
      if (a(e3, t3) || s(e3, t3)) return e3[t3] = n2, n2;
      throw new Error(`No access to property "${t3}"`);
    }
    function a(e3, t3) {
      return !!function(e4) {
        return "object" == typeof e4 && e4 && e4.constructor === Object;
      }(e3) && !(t3 in Object.prototype);
    }
    function s(e3, t3) {
      return !!Array.isArray(e3) && ("number" == typeof t3 || "string" == typeof t3 && function(e4) {
        return /^\d+$/.test(e4);
      }(t3) || "length" === t3);
    }
    function u(e3, t3) {
      return !(null == e3 || "function" != typeof e3[t3] || me(e3, t3) && Object.getPrototypeOf && t3 in Object.getPrototypeOf(e3) || !c.has(t3) && (t3 in Object.prototype || t3 in Function.prototype));
    }
    const c = /* @__PURE__ */ new Set(["toString", "valueOf", "toLocaleString"]);
    class l {
      constructor(e3) {
        this.wrappedObject = e3, this[Symbol.iterator] = this.entries;
      }
      keys() {
        return Object.keys(this.wrappedObject).filter((e3) => this.has(e3)).values();
      }
      get(e3) {
        return i(this.wrappedObject, e3);
      }
      set(e3, t3) {
        return o(this.wrappedObject, e3, t3), this;
      }
      has(e3) {
        return a(this.wrappedObject, e3) && e3 in this.wrappedObject;
      }
      entries() {
        return p(this.keys(), (e3) => [e3, this.get(e3)]);
      }
      forEach(e3) {
        for (const t3 of this.keys()) e3(this.get(t3), t3, this);
      }
      delete(e3) {
        a(this.wrappedObject, e3) && delete this.wrappedObject[e3];
      }
      clear() {
        for (const e3 of this.keys()) this.delete(e3);
      }
      get size() {
        return Object.keys(this.wrappedObject).length;
      }
    }
    class f {
      constructor(e3, t3, n2) {
        this.a = e3, this.b = t3, this.bKeys = n2, this[Symbol.iterator] = this.entries;
      }
      get(e3) {
        return this.bKeys.has(e3) ? this.b.get(e3) : this.a.get(e3);
      }
      set(e3, t3) {
        return this.bKeys.has(e3) ? this.b.set(e3, t3) : this.a.set(e3, t3), this;
      }
      has(e3) {
        return this.b.has(e3) || this.a.has(e3);
      }
      keys() {
        return (/* @__PURE__ */ new Set([...this.a.keys(), ...this.b.keys()]))[Symbol.iterator]();
      }
      entries() {
        return p(this.keys(), (e3) => [e3, this.get(e3)]);
      }
      forEach(e3) {
        for (const t3 of this.keys()) e3(this.get(t3), t3, this);
      }
      delete(e3) {
        return this.bKeys.has(e3) ? this.b.delete(e3) : this.a.delete(e3);
      }
      clear() {
        this.a.clear(), this.b.clear();
      }
      get size() {
        return [...this.keys()].length;
      }
    }
    function p(e3, t3) {
      return { next: () => {
        const n2 = e3.next();
        return n2.done ? n2 : { value: t3(n2.value), done: false };
      } };
    }
    function m() {
      return /* @__PURE__ */ new Map();
    }
    function d(e3) {
      if (!e3) return m();
      if (q(e3)) return e3;
      if (I(e3)) return new l(e3);
      throw new Error("createMap can create maps from objects or Maps");
    }
    function h(e3) {
      return "number" == typeof e3;
    }
    function g(e3) {
      return !(!e3 || "object" != typeof e3 || "function" != typeof e3.constructor) && (true === e3.isBigNumber && "object" == typeof e3.constructor.prototype && true === e3.constructor.prototype.isBigNumber || "function" == typeof e3.constructor.isDecimal && true === e3.constructor.isDecimal(e3));
    }
    function y(e3) {
      return "bigint" == typeof e3;
    }
    function x(e3) {
      return e3 && "object" == typeof e3 && true === Object.getPrototypeOf(e3).isComplex || false;
    }
    function b(e3) {
      return e3 && "object" == typeof e3 && true === Object.getPrototypeOf(e3).isFraction || false;
    }
    function w(e3) {
      return e3 && true === e3.constructor.prototype.isUnit || false;
    }
    function v(e3) {
      return "string" == typeof e3;
    }
    const N = Array.isArray;
    function E(e3) {
      return e3 && true === e3.constructor.prototype.isMatrix || false;
    }
    function A(e3) {
      return Array.isArray(e3) || E(e3);
    }
    function S(e3) {
      return e3 && e3.isDenseMatrix && true === e3.constructor.prototype.isMatrix || false;
    }
    function M(e3) {
      return e3 && e3.isSparseMatrix && true === e3.constructor.prototype.isMatrix || false;
    }
    function C(e3) {
      return e3 && true === e3.constructor.prototype.isRange || false;
    }
    function T(e3) {
      return e3 && true === e3.constructor.prototype.isIndex || false;
    }
    function B(e3) {
      return "boolean" == typeof e3;
    }
    function F(e3) {
      return e3 && true === e3.constructor.prototype.isResultSet || false;
    }
    function D(e3) {
      return e3 && true === e3.constructor.prototype.isHelp || false;
    }
    function O(e3) {
      return "function" == typeof e3;
    }
    function _(e3) {
      return e3 instanceof Date;
    }
    function z(e3) {
      return e3 instanceof RegExp;
    }
    function I(e3) {
      return !(!e3 || "object" != typeof e3 || e3.constructor !== Object || x(e3) || b(e3));
    }
    function q(e3) {
      return !!e3 && (e3 instanceof Map || e3 instanceof l || "function" == typeof e3.set && "function" == typeof e3.get && "function" == typeof e3.keys && "function" == typeof e3.has);
    }
    function k(e3) {
      return q(e3) && q(e3.a) && q(e3.b);
    }
    function R(e3) {
      return q(e3) && I(e3.wrappedObject);
    }
    function P(e3) {
      return null === e3;
    }
    function U(e3) {
      return void 0 === e3;
    }
    function j(e3) {
      return e3 && true === e3.isAccessorNode && true === e3.constructor.prototype.isNode || false;
    }
    function L(e3) {
      return e3 && true === e3.isArrayNode && true === e3.constructor.prototype.isNode || false;
    }
    function $(e3) {
      return e3 && true === e3.isAssignmentNode && true === e3.constructor.prototype.isNode || false;
    }
    function H(e3) {
      return e3 && true === e3.isBlockNode && true === e3.constructor.prototype.isNode || false;
    }
    function G(e3) {
      return e3 && true === e3.isConditionalNode && true === e3.constructor.prototype.isNode || false;
    }
    function Z(e3) {
      return e3 && true === e3.isConstantNode && true === e3.constructor.prototype.isNode || false;
    }
    function V(e3) {
      return Z(e3) || K(e3) && 1 === e3.args.length && Z(e3.args[0]) && "-+~".includes(e3.op);
    }
    function W(e3) {
      return e3 && true === e3.isFunctionAssignmentNode && true === e3.constructor.prototype.isNode || false;
    }
    function Y(e3) {
      return e3 && true === e3.isFunctionNode && true === e3.constructor.prototype.isNode || false;
    }
    function J(e3) {
      return e3 && true === e3.isIndexNode && true === e3.constructor.prototype.isNode || false;
    }
    function X(e3) {
      return e3 && true === e3.isNode && true === e3.constructor.prototype.isNode || false;
    }
    function Q(e3) {
      return e3 && true === e3.isObjectNode && true === e3.constructor.prototype.isNode || false;
    }
    function K(e3) {
      return e3 && true === e3.isOperatorNode && true === e3.constructor.prototype.isNode || false;
    }
    function ee(e3) {
      return e3 && true === e3.isParenthesisNode && true === e3.constructor.prototype.isNode || false;
    }
    function te(e3) {
      return e3 && true === e3.isRangeNode && true === e3.constructor.prototype.isNode || false;
    }
    function ne(e3) {
      return e3 && true === e3.isRelationalNode && true === e3.constructor.prototype.isNode || false;
    }
    function re(e3) {
      return e3 && true === e3.isSymbolNode && true === e3.constructor.prototype.isNode || false;
    }
    function ie(e3) {
      return e3 && true === e3.constructor.prototype.isChain || false;
    }
    function oe(e3) {
      const t3 = typeof e3;
      return "object" === t3 ? null === e3 ? "null" : g(e3) ? "BigNumber" : e3.constructor && e3.constructor.name ? e3.constructor.name : "Object" : t3;
    }
    function ae(e3) {
      const t3 = typeof e3;
      if ("number" === t3 || "bigint" === t3 || "string" === t3 || "boolean" === t3 || null == e3) return e3;
      if ("function" == typeof e3.clone) return e3.clone();
      if (Array.isArray(e3)) return e3.map(function(e4) {
        return ae(e4);
      });
      if (e3 instanceof Date) return new Date(e3.valueOf());
      if (g(e3)) return e3;
      if (I(e3)) return function(e4, t4) {
        const n2 = {};
        for (const r2 in e4) me(e4, r2) && (n2[r2] = t4(e4[r2]));
        return n2;
      }(e3, ae);
      if ("function" === t3) return e3;
      throw new TypeError(`Cannot clone: unknown type of value (value: ${e3})`);
    }
    function se(e3, t3) {
      for (const n2 in t3) me(t3, n2) && (e3[n2] = t3[n2]);
      return e3;
    }
    function ue(e3, t3) {
      if (Array.isArray(t3)) throw new TypeError("Arrays are not supported by deepExtend");
      for (const n2 in t3) if (me(t3, n2) && !(n2 in Object.prototype) && !(n2 in Function.prototype)) if (t3[n2] && t3[n2].constructor === Object) void 0 === e3[n2] && (e3[n2] = {}), e3[n2] && e3[n2].constructor === Object ? ue(e3[n2], t3[n2]) : e3[n2] = t3[n2];
      else {
        if (Array.isArray(t3[n2])) throw new TypeError("Arrays are not supported by deepExtend");
        e3[n2] = t3[n2];
      }
      return e3;
    }
    function ce(e3, t3) {
      let n2, r2, i2;
      if (Array.isArray(e3)) {
        if (!Array.isArray(t3)) return false;
        if (e3.length !== t3.length) return false;
        for (r2 = 0, i2 = e3.length; r2 < i2; r2++) if (!ce(e3[r2], t3[r2])) return false;
        return true;
      }
      if ("function" == typeof e3) return e3 === t3;
      if (e3 instanceof Object) {
        if (Array.isArray(t3) || !(t3 instanceof Object)) return false;
        for (n2 in e3) if (!(n2 in t3) || !ce(e3[n2], t3[n2])) return false;
        for (n2 in t3) if (!(n2 in e3)) return false;
        return true;
      }
      return e3 === t3;
    }
    function le(e3) {
      const t3 = {};
      return fe(e3, t3), t3;
    }
    function fe(e3, t3) {
      for (const n2 in e3) if (me(e3, n2)) {
        const r2 = e3[n2];
        "object" == typeof r2 && null !== r2 ? fe(r2, t3) : t3[n2] = r2;
      }
    }
    function pe(e3, t3, n2) {
      let r2, i2 = true;
      Object.defineProperty(e3, t3, { get: function() {
        return i2 && (r2 = n2(), i2 = false), r2;
      }, set: function(e4) {
        r2 = e4, i2 = false;
      }, configurable: true, enumerable: true });
    }
    function me(e3, t3) {
      return e3 && Object.hasOwnProperty.call(e3, t3);
    }
    function de(e3, t3, n2, r2) {
      function i2(r3) {
        const i3 = function(e4, t4) {
          const n3 = {};
          for (let r4 = 0; r4 < t4.length; r4++) {
            const i4 = t4[r4], o2 = e4[i4];
            void 0 !== o2 && (n3[i4] = o2);
          }
          return n3;
        }(r3, t3.map(ge));
        return function(e4, t4, n3) {
          if (!t4.filter((e5) => !function(e6) {
            return e6 && "?" === e6[0];
          }(e5)).every((e5) => void 0 !== n3[e5])) {
            const r4 = t4.filter((e5) => void 0 === n3[e5]);
            throw new Error(`Cannot create function "${e4}", some dependencies are missing: ${r4.map((e5) => `"${e5}"`).join(", ")}.`);
          }
        }(e3, t3, r3), n2(i3);
      }
      return i2.isFactory = true, i2.fn = e3, i2.dependencies = t3.slice().sort(), r2 && (i2.meta = r2), i2;
    }
    function he(e3) {
      return "function" == typeof e3 && "string" == typeof e3.fn && Array.isArray(e3.dependencies);
    }
    function ge(e3) {
      return e3 && "?" === e3[0] ? e3.slice(1) : e3;
    }
    function ye(e3) {
      return "boolean" == typeof e3 || !!Number.isFinite(e3) && e3 === Math.round(e3);
    }
    function xe(e3, t3) {
      if ("bigint" === t3.number) try {
        BigInt(e3);
      } catch (e4) {
        return t3.numberFallback;
      }
      return t3.number;
    }
    const be = Math.sign || function(e3) {
      return e3 > 0 ? 1 : e3 < 0 ? -1 : 0;
    }, we = Math.log2 || function(e3) {
      return Math.log(e3) / Math.LN2;
    }, ve = Math.log10 || function(e3) {
      return Math.log(e3) / Math.LN10;
    }, Ne = Math.log1p || function(e3) {
      return Math.log(e3 + 1);
    }, Ee = Math.cbrt || function(e3) {
      if (0 === e3) return e3;
      const t3 = e3 < 0;
      let n2;
      return t3 && (e3 = -e3), Number.isFinite(e3) ? (n2 = Math.exp(Math.log(e3) / 3), n2 = (e3 / (n2 * n2) + 2 * n2) / 3) : n2 = e3, t3 ? -n2 : n2;
    }, Ae = Math.expm1 || function(e3) {
      return e3 >= 2e-4 || e3 <= -2e-4 ? Math.exp(e3) - 1 : e3 + e3 * e3 / 2 + e3 * e3 * e3 / 6;
    };
    function Se(e3, t3, n2) {
      const r2 = { 2: "0b", 8: "0o", 16: "0x" }[t3];
      let i2 = "";
      if (n2) {
        if (n2 < 1) throw new Error("size must be in greater than 0");
        if (!ye(n2)) throw new Error("size must be an integer");
        if (e3 > 2 ** (n2 - 1) - 1 || e3 < -(2 ** (n2 - 1))) throw new Error(`Value must be in range [-2^${n2 - 1}, 2^${n2 - 1}-1]`);
        if (!ye(e3)) throw new Error("Value must be an integer");
        e3 < 0 && (e3 += 2 ** n2), i2 = `i${n2}`;
      }
      let o2 = "";
      return e3 < 0 && (e3 = -e3, o2 = "-"), `${o2}${r2}${e3.toString(t3)}${i2}`;
    }
    function Me(e3, t3) {
      if ("function" == typeof t3) return t3(e3);
      if (e3 === 1 / 0) return "Infinity";
      if (e3 === -1 / 0) return "-Infinity";
      if (isNaN(e3)) return "NaN";
      const { notation: n2, precision: r2, wordSize: i2 } = Ce(t3);
      switch (n2) {
        case "fixed":
          return Be(e3, r2);
        case "exponential":
          return Fe(e3, r2);
        case "engineering":
          return function(e4, t4) {
            if (isNaN(e4) || !Number.isFinite(e4)) return String(e4);
            const n3 = De(Te(e4), t4), r3 = n3.exponent, i3 = n3.coefficients, o2 = r3 % 3 == 0 ? r3 : r3 < 0 ? r3 - 3 - r3 % 3 : r3 - r3 % 3;
            if (h(t4)) for (; t4 > i3.length || r3 - o2 + 1 > i3.length; ) i3.push(0);
            else {
              const e5 = Math.abs(r3 - o2) - (i3.length - 1);
              for (let t5 = 0; t5 < e5; t5++) i3.push(0);
            }
            let a2 = Math.abs(r3 - o2), s2 = 1;
            for (; a2 > 0; ) s2++, a2--;
            const u2 = i3.slice(s2).join(""), c2 = h(t4) && u2.length || u2.match(/[1-9]/) ? "." + u2 : "", l2 = i3.slice(0, s2).join("") + c2 + "e" + (r3 >= 0 ? "+" : "") + o2.toString();
            return n3.sign + l2;
          }(e3, r2);
        case "bin":
          return Se(e3, 2, i2);
        case "oct":
          return Se(e3, 8, i2);
        case "hex":
          return Se(e3, 16, i2);
        case "auto":
          return function(e4, t4, n3) {
            if (isNaN(e4) || !Number.isFinite(e4)) return String(e4);
            const r3 = je(null == n3 ? void 0 : n3.lowerExp, -3), i3 = je(null == n3 ? void 0 : n3.upperExp, 5), o2 = Te(e4), a2 = t4 ? De(o2, t4) : o2;
            if (a2.exponent < r3 || a2.exponent >= i3) return Fe(e4, t4);
            {
              let e5 = a2.coefficients;
              const n4 = a2.exponent;
              e5.length < t4 && (e5 = e5.concat(Oe(t4 - e5.length))), e5 = e5.concat(Oe(n4 - e5.length + 1 + (e5.length < t4 ? t4 - e5.length : 0))), e5 = Oe(-n4).concat(e5);
              const r4 = n4 > 0 ? n4 : 0;
              return r4 < e5.length - 1 && e5.splice(r4 + 1, 0, "."), a2.sign + e5.join("");
            }
          }(e3, r2, t3).replace(/((\.\d*?)(0+))($|e)/, function() {
            const e4 = arguments[2], t4 = arguments[4];
            return "." !== e4 ? e4 + t4 : t4;
          });
        default:
          throw new Error('Unknown notation "' + n2 + '". Choose "auto", "exponential", "fixed", "bin", "oct", or "hex.');
      }
    }
    function Ce(e3) {
      let t3, n2, r2 = "auto";
      if (void 0 !== e3) if (h(e3)) t3 = e3;
      else if (g(e3)) t3 = e3.toNumber();
      else {
        if (!I(e3)) throw new Error("Unsupported type of options, number, BigNumber, or object expected");
        void 0 !== e3.precision && (t3 = Ue(e3.precision, () => {
          throw new Error('Option "precision" must be a number or BigNumber');
        })), void 0 !== e3.wordSize && (n2 = Ue(e3.wordSize, () => {
          throw new Error('Option "wordSize" must be a number or BigNumber');
        })), e3.notation && (r2 = e3.notation);
      }
      return { notation: r2, precision: t3, wordSize: n2 };
    }
    function Te(e3) {
      const t3 = String(e3).toLowerCase().match(/^(-?)(\d+\.?\d*)(e([+-]?\d+))?$/);
      if (!t3) throw new SyntaxError("Invalid number " + e3);
      const n2 = t3[1], r2 = t3[2];
      let i2 = parseFloat(t3[4] || "0");
      const o2 = r2.indexOf(".");
      i2 += -1 !== o2 ? o2 - 1 : r2.length - 1;
      const a2 = r2.replace(".", "").replace(/^0*/, function(e4) {
        return i2 -= e4.length, "";
      }).replace(/0*$/, "").split("").map(function(e4) {
        return parseInt(e4);
      });
      return 0 === a2.length && (a2.push(0), i2++), { sign: n2, coefficients: a2, exponent: i2 };
    }
    function Be(e3, t3) {
      if (isNaN(e3) || !Number.isFinite(e3)) return String(e3);
      const n2 = Te(e3), r2 = "number" == typeof t3 ? De(n2, n2.exponent + 1 + t3) : n2;
      let i2 = r2.coefficients, o2 = r2.exponent + 1;
      const a2 = o2 + (t3 || 0);
      return i2.length < a2 && (i2 = i2.concat(Oe(a2 - i2.length))), o2 < 0 && (i2 = Oe(1 - o2).concat(i2), o2 = 1), o2 < i2.length && i2.splice(o2, 0, 0 === o2 ? "0." : "."), r2.sign + i2.join("");
    }
    function Fe(e3, t3) {
      if (isNaN(e3) || !Number.isFinite(Number(e3))) return String(e3);
      const n2 = Te(e3), r2 = t3 ? De(n2, t3) : n2;
      let i2 = r2.coefficients;
      const o2 = r2.exponent;
      i2.length < t3 && (i2 = i2.concat(Oe(t3 - i2.length)));
      const a2 = i2.shift();
      return r2.sign + a2 + (i2.length > 0 ? "." + i2.join("") : "") + "e" + (o2 >= 0 ? "+" : "") + o2;
    }
    function De(e3, t3) {
      const n2 = { sign: e3.sign, coefficients: e3.coefficients, exponent: e3.exponent }, r2 = n2.coefficients;
      for (; t3 <= 0; ) r2.unshift(0), n2.exponent++, t3++;
      if (r2.length > t3 && r2.splice(t3, r2.length - t3)[0] >= 5) {
        let e4 = t3 - 1;
        for (r2[e4]++; 10 === r2[e4]; ) r2.pop(), 0 === e4 && (r2.unshift(0), n2.exponent++, e4++), e4--, r2[e4]++;
      }
      return n2;
    }
    function Oe(e3) {
      const t3 = [];
      for (let n2 = 0; n2 < e3; n2++) t3.push(0);
      return t3;
    }
    function _e(e3, t3) {
      let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e-8, r2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (n2 <= 0) throw new Error("Relative tolerance must be greater than 0");
      if (r2 < 0) throw new Error("Absolute tolerance must be at least 0");
      return !isNaN(e3) && !isNaN(t3) && (Number.isFinite(e3) && Number.isFinite(t3) ? e3 === t3 || Math.abs(e3 - t3) <= Math.max(n2 * Math.max(Math.abs(e3), Math.abs(t3)), r2) : e3 === t3);
    }
    const ze = Math.acosh || function(e3) {
      return Math.log(Math.sqrt(e3 * e3 - 1) + e3);
    }, Ie = Math.asinh || function(e3) {
      return Math.log(Math.sqrt(e3 * e3 + 1) + e3);
    }, qe = Math.atanh || function(e3) {
      return Math.log((1 + e3) / (1 - e3)) / 2;
    }, ke = Math.cosh || function(e3) {
      return (Math.exp(e3) + Math.exp(-e3)) / 2;
    }, Re = Math.sinh || function(e3) {
      return (Math.exp(e3) - Math.exp(-e3)) / 2;
    }, Pe = Math.tanh || function(e3) {
      const t3 = Math.exp(2 * e3);
      return (t3 - 1) / (t3 + 1);
    };
    function Ue(e3, t3) {
      return h(e3) ? e3 : g(e3) ? e3.toNumber() : void t3();
    }
    function je(e3, t3) {
      return h(e3) ? e3 : g(e3) ? e3.toNumber() : t3;
    }
    let Le = function() {
      return Le = t2.create, t2;
    };
    const $e = de("typed", ["?BigNumber", "?Complex", "?DenseMatrix", "?Fraction"], function(e3) {
      let { BigNumber: t3, Complex: n2, DenseMatrix: r2, Fraction: i2 } = e3;
      const o2 = Le();
      return o2.clear(), o2.addTypes([{ name: "number", test: h }, { name: "Complex", test: x }, { name: "BigNumber", test: g }, { name: "bigint", test: y }, { name: "Fraction", test: b }, { name: "Unit", test: w }, { name: "identifier", test: (e4) => v && /^[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{10300}-\u{1031F}\u{1032D}-\u{10340}\u{10342}-\u{10349}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{10400}-\u{1049D}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10860}-\u{10876}\u{10880}-\u{1089E}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{10900}-\u{10915}\u{10920}-\u{10939}\u{10940}-\u{10959}\u{10980}-\u{109B7}\u{109BE}\u{109BF}\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A60}-\u{10A7C}\u{10A80}-\u{10A9C}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B60}-\u{10B72}\u{10B80}-\u{10B91}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10D00}-\u{10D23}\u{10D4A}-\u{10D65}\u{10D6F}-\u{10D85}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC7}\u{10F00}-\u{10F1C}\u{10F27}\u{10F30}-\u{10F45}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FC4}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{11103}-\u{11126}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111DA}\u{111DC}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}\u{113D1}\u{113D3}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11680}-\u{116AA}\u{116B8}\u{11700}-\u{1171A}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118DF}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11BC0}-\u{11BE0}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11DB0}-\u{11DDB}\u{11EE0}-\u{11EF2}\u{11F02}\u{11F04}-\u{11F10}\u{11F12}-\u{11F33}\u{11FB0}\u{12000}-\u{12399}\u{12480}-\u{12543}\u{12F90}-\u{12FF0}\u{13000}-\u{1342F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A70}-\u{16ABE}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D6C}\u{16E40}-\u{16E7F}\u{16EA0}-\u{16EB8}\u{16EBB}-\u{16ED3}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF2}\u{16FF3}\u{17000}-\u{18CD5}\u{18CFF}-\u{18D1E}\u{18D80}-\u{18DF2}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1DF00}-\u{1DF1E}\u{1DF25}-\u{1DF2A}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E4D0}-\u{1E4EB}\u{1E5D0}-\u{1E5ED}\u{1E5F0}\u{1E6C0}-\u{1E6DE}\u{1E6E0}-\u{1E6E2}\u{1E6E4}\u{1E6E5}\u{1E6E7}-\u{1E6ED}\u{1E6F0}-\u{1E6F4}\u{1E6FE}\u{1E6FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E900}-\u{1E943}\u{1E94B}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B81D}\u{2B820}-\u{2CEAD}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{33479}][0-9A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{10300}-\u{1031F}\u{1032D}-\u{10340}\u{10342}-\u{10349}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{10400}-\u{1049D}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10860}-\u{10876}\u{10880}-\u{1089E}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{10900}-\u{10915}\u{10920}-\u{10939}\u{10940}-\u{10959}\u{10980}-\u{109B7}\u{109BE}\u{109BF}\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A60}-\u{10A7C}\u{10A80}-\u{10A9C}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B60}-\u{10B72}\u{10B80}-\u{10B91}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10D00}-\u{10D23}\u{10D4A}-\u{10D65}\u{10D6F}-\u{10D85}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC7}\u{10F00}-\u{10F1C}\u{10F27}\u{10F30}-\u{10F45}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FC4}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{11103}-\u{11126}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111DA}\u{111DC}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}\u{113D1}\u{113D3}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11680}-\u{116AA}\u{116B8}\u{11700}-\u{1171A}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118DF}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11BC0}-\u{11BE0}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11DB0}-\u{11DDB}\u{11EE0}-\u{11EF2}\u{11F02}\u{11F04}-\u{11F10}\u{11F12}-\u{11F33}\u{11FB0}\u{12000}-\u{12399}\u{12480}-\u{12543}\u{12F90}-\u{12FF0}\u{13000}-\u{1342F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A70}-\u{16ABE}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D6C}\u{16E40}-\u{16E7F}\u{16EA0}-\u{16EB8}\u{16EBB}-\u{16ED3}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF2}\u{16FF3}\u{17000}-\u{18CD5}\u{18CFF}-\u{18D1E}\u{18D80}-\u{18DF2}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1DF00}-\u{1DF1E}\u{1DF25}-\u{1DF2A}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E4D0}-\u{1E4EB}\u{1E5D0}-\u{1E5ED}\u{1E5F0}\u{1E6C0}-\u{1E6DE}\u{1E6E0}-\u{1E6E2}\u{1E6E4}\u{1E6E5}\u{1E6E7}-\u{1E6ED}\u{1E6F0}-\u{1E6F4}\u{1E6FE}\u{1E6FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E900}-\u{1E943}\u{1E94B}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B81D}\u{2B820}-\u{2CEAD}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{33479}]*$/u.test(e4) }, { name: "string", test: v }, { name: "Chain", test: ie }, { name: "Array", test: N }, { name: "Matrix", test: E }, { name: "DenseMatrix", test: S }, { name: "SparseMatrix", test: M }, { name: "Range", test: C }, { name: "Index", test: T }, { name: "boolean", test: B }, { name: "ResultSet", test: F }, { name: "Help", test: D }, { name: "function", test: O }, { name: "Date", test: _ }, { name: "RegExp", test: z }, { name: "null", test: P }, { name: "undefined", test: U }, { name: "AccessorNode", test: j }, { name: "ArrayNode", test: L }, { name: "AssignmentNode", test: $ }, { name: "BlockNode", test: H }, { name: "ConditionalNode", test: G }, { name: "ConstantNode", test: Z }, { name: "FunctionNode", test: Y }, { name: "FunctionAssignmentNode", test: W }, { name: "IndexNode", test: J }, { name: "Node", test: X }, { name: "ObjectNode", test: Q }, { name: "OperatorNode", test: K }, { name: "ParenthesisNode", test: ee }, { name: "RangeNode", test: te }, { name: "RelationalNode", test: ne }, { name: "SymbolNode", test: re }, { name: "Map", test: q }, { name: "Object", test: I }]), o2.addConversions([{ from: "number", to: "BigNumber", convert: function(e4) {
        if (t3 || He(e4), e4.toExponential().replace(/e.*$/, "").replace(/^0\.?0*|\./, "").length > 15) throw new TypeError("Cannot implicitly convert a number with >15 significant digits to BigNumber (value: " + e4 + "). Use function bignumber(x) to convert to BigNumber.");
        return new t3(e4);
      } }, { from: "number", to: "Complex", convert: function(e4) {
        return n2 || Ge(e4), new n2(e4, 0);
      } }, { from: "BigNumber", to: "Complex", convert: function(e4) {
        return n2 || Ge(e4), new n2(e4.toNumber(), 0);
      } }, { from: "bigint", to: "number", convert: function(e4) {
        if (e4 > Number.MAX_SAFE_INTEGER) throw new TypeError("Cannot implicitly convert bigint to number: value exceeds the max safe integer value (value: " + e4 + ")");
        return Number(e4);
      } }, { from: "bigint", to: "BigNumber", convert: function(e4) {
        return t3 || He(e4), new t3(e4.toString());
      } }, { from: "bigint", to: "Fraction", convert: function(e4) {
        return i2 || Ze(e4), new i2(e4);
      } }, { from: "Fraction", to: "BigNumber", convert: function(e4) {
        throw new TypeError("Cannot implicitly convert a Fraction to BigNumber or vice versa. Use function bignumber(x) to convert to BigNumber or fraction(x) to convert to Fraction.");
      } }, { from: "Fraction", to: "Complex", convert: function(e4) {
        return n2 || Ge(e4), new n2(e4.valueOf(), 0);
      } }, { from: "number", to: "Fraction", convert: function(e4) {
        i2 || Ze(e4);
        const t4 = new i2(e4);
        if (t4.valueOf() !== e4) throw new TypeError("Cannot implicitly convert a number to a Fraction when there will be a loss of precision (value: " + e4 + "). Use function fraction(x) to convert to Fraction.");
        return t4;
      } }, { from: "string", to: "number", convert: function(e4) {
        const t4 = Number(e4);
        if (isNaN(t4)) throw new Error('Cannot convert "' + e4 + '" to a number');
        return t4;
      } }, { from: "string", to: "BigNumber", convert: function(e4) {
        t3 || He(e4);
        try {
          return new t3(e4);
        } catch (t4) {
          throw new Error('Cannot convert "' + e4 + '" to BigNumber');
        }
      } }, { from: "string", to: "bigint", convert: function(e4) {
        try {
          return BigInt(e4);
        } catch (t4) {
          throw new Error('Cannot convert "' + e4 + '" to BigInt');
        }
      } }, { from: "string", to: "Fraction", convert: function(e4) {
        i2 || Ze(e4);
        try {
          return new i2(e4);
        } catch (t4) {
          throw new Error('Cannot convert "' + e4 + '" to Fraction');
        }
      } }, { from: "string", to: "Complex", convert: function(e4) {
        n2 || Ge(e4);
        try {
          return new n2(e4);
        } catch (t4) {
          throw new Error('Cannot convert "' + e4 + '" to Complex');
        }
      } }, { from: "boolean", to: "number", convert: function(e4) {
        return +e4;
      } }, { from: "boolean", to: "BigNumber", convert: function(e4) {
        return t3 || He(e4), new t3(+e4);
      } }, { from: "boolean", to: "bigint", convert: function(e4) {
        return BigInt(+e4);
      } }, { from: "boolean", to: "Fraction", convert: function(e4) {
        return i2 || Ze(e4), new i2(+e4);
      } }, { from: "boolean", to: "string", convert: function(e4) {
        return String(e4);
      } }, { from: "Array", to: "Matrix", convert: function(e4) {
        return r2 || function() {
          throw new Error("Cannot convert array into a Matrix: no class 'DenseMatrix' provided");
        }(), new r2(e4);
      } }, { from: "Matrix", to: "Array", convert: function(e4) {
        return e4.valueOf();
      } }]), o2.onMismatch = (e4, t4, n3) => {
        const r3 = o2.createError(e4, t4, n3);
        if (["wrongType", "mismatch"].includes(r3.data.category) && 1 === t4.length && A(t4[0]) && n3.some((e5) => !e5.params.includes(","))) {
          const t5 = new TypeError(`Function '${e4}' doesn't apply to matrices. To call it elementwise on a matrix 'M', try 'map(M, ${e4})'.`);
          throw t5.data = r3.data, t5;
        }
        throw r3;
      }, o2.onMismatch = (e4, t4, n3) => {
        const r3 = o2.createError(e4, t4, n3);
        if (["wrongType", "mismatch"].includes(r3.data.category) && 1 === t4.length && A(t4[0]) && n3.some((e5) => !e5.params.includes(","))) {
          const t5 = new TypeError(`Function '${e4}' doesn't apply to matrices. To call it elementwise on a matrix 'M', try 'map(M, ${e4})'.`);
          throw t5.data = r3.data, t5;
        }
        throw r3;
      }, o2;
    });
    function He(e3) {
      throw new Error(`Cannot convert value ${e3} into a BigNumber: no class 'BigNumber' provided`);
    }
    function Ge(e3) {
      throw new Error(`Cannot convert value ${e3} into a Complex number: no class 'Complex' provided`);
    }
    function Ze(e3) {
      throw new Error(`Cannot convert value ${e3} into a Fraction, no class 'Fraction' provided.`);
    }
    const Ve = de("ResultSet", [], () => {
      function e3(t3) {
        if (!(this instanceof e3)) throw new SyntaxError("Constructor must be called with the new operator");
        this.entries = t3 || [];
      }
      return e3.prototype.type = "ResultSet", e3.prototype.isResultSet = true, e3.prototype.valueOf = function() {
        return this.entries;
      }, e3.prototype.toString = function() {
        return "[" + this.entries.map(String).join(", ") + "]";
      }, e3.prototype.toJSON = function() {
        return { mathjs: "ResultSet", entries: this.entries };
      }, e3.fromJSON = function(t3) {
        return new e3(t3.entries);
      }, e3;
    }, { isClass: true });
    var We, Ye, Je = 9e15, Xe = 1e9, Qe = "0123456789abcdef", Ke = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", et = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", tt = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -Je, maxE: Je, crypto: false }, nt = true, rt = "[DecimalError] ", it = rt + "Invalid argument: ", ot = rt + "Precision limit exceeded", at = rt + "crypto unavailable", st = "[object Decimal]", ut = Math.floor, ct = Math.pow, lt = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ft = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, pt = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, mt = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, dt = 1e7, ht = Ke.length - 1, gt = et.length - 1, yt = { toStringTag: st };
    function xt(e3) {
      var t3, n2, r2, i2 = e3.length - 1, o2 = "", a2 = e3[0];
      if (i2 > 0) {
        for (o2 += a2, t3 = 1; t3 < i2; t3++) (n2 = 7 - (r2 = e3[t3] + "").length) && (o2 += Bt(n2)), o2 += r2;
        (n2 = 7 - (r2 = (a2 = e3[t3]) + "").length) && (o2 += Bt(n2));
      } else if (0 === a2) return "0";
      for (; a2 % 10 == 0; ) a2 /= 10;
      return o2 + a2;
    }
    function bt(e3, t3, n2) {
      if (e3 !== ~~e3 || e3 < t3 || e3 > n2) throw Error(it + e3);
    }
    function wt(e3, t3, n2, r2) {
      var i2, o2, a2, s2;
      for (o2 = e3[0]; o2 >= 10; o2 /= 10) --t3;
      return --t3 < 0 ? (t3 += 7, i2 = 0) : (i2 = Math.ceil((t3 + 1) / 7), t3 %= 7), o2 = ct(10, 7 - t3), s2 = e3[i2] % o2 | 0, null == r2 ? t3 < 3 ? (0 == t3 ? s2 = s2 / 100 | 0 : 1 == t3 && (s2 = s2 / 10 | 0), a2 = n2 < 4 && 99999 == s2 || n2 > 3 && 49999 == s2 || 5e4 == s2 || 0 == s2) : a2 = (n2 < 4 && s2 + 1 == o2 || n2 > 3 && s2 + 1 == o2 / 2) && (e3[i2 + 1] / o2 / 100 | 0) == ct(10, t3 - 2) - 1 || (s2 == o2 / 2 || 0 == s2) && !(e3[i2 + 1] / o2 / 100 | 0) : t3 < 4 ? (0 == t3 ? s2 = s2 / 1e3 | 0 : 1 == t3 ? s2 = s2 / 100 | 0 : 2 == t3 && (s2 = s2 / 10 | 0), a2 = (r2 || n2 < 4) && 9999 == s2 || !r2 && n2 > 3 && 4999 == s2) : a2 = ((r2 || n2 < 4) && s2 + 1 == o2 || !r2 && n2 > 3 && s2 + 1 == o2 / 2) && (e3[i2 + 1] / o2 / 1e3 | 0) == ct(10, t3 - 3) - 1, a2;
    }
    function vt(e3, t3, n2) {
      for (var r2, i2, o2 = [0], a2 = 0, s2 = e3.length; a2 < s2; ) {
        for (i2 = o2.length; i2--; ) o2[i2] *= t3;
        for (o2[0] += Qe.indexOf(e3.charAt(a2++)), r2 = 0; r2 < o2.length; r2++) o2[r2] > n2 - 1 && (void 0 === o2[r2 + 1] && (o2[r2 + 1] = 0), o2[r2 + 1] += o2[r2] / n2 | 0, o2[r2] %= n2);
      }
      return o2.reverse();
    }
    yt.absoluteValue = yt.abs = function() {
      var e3 = new this.constructor(this);
      return e3.s < 0 && (e3.s = 1), Et(e3);
    }, yt.ceil = function() {
      return Et(new this.constructor(this), this.e + 1, 2);
    }, yt.clampedTo = yt.clamp = function(e3, t3) {
      var n2 = this, r2 = n2.constructor;
      if (e3 = new r2(e3), t3 = new r2(t3), !e3.s || !t3.s) return new r2(NaN);
      if (e3.gt(t3)) throw Error(it + t3);
      return n2.cmp(e3) < 0 ? e3 : n2.cmp(t3) > 0 ? t3 : new r2(n2);
    }, yt.comparedTo = yt.cmp = function(e3) {
      var t3, n2, r2, i2, o2 = this, a2 = o2.d, s2 = (e3 = new o2.constructor(e3)).d, u2 = o2.s, c2 = e3.s;
      if (!a2 || !s2) return u2 && c2 ? u2 !== c2 ? u2 : a2 === s2 ? 0 : !a2 ^ u2 < 0 ? 1 : -1 : NaN;
      if (!a2[0] || !s2[0]) return a2[0] ? u2 : s2[0] ? -c2 : 0;
      if (u2 !== c2) return u2;
      if (o2.e !== e3.e) return o2.e > e3.e ^ u2 < 0 ? 1 : -1;
      for (t3 = 0, n2 = (r2 = a2.length) < (i2 = s2.length) ? r2 : i2; t3 < n2; ++t3) if (a2[t3] !== s2[t3]) return a2[t3] > s2[t3] ^ u2 < 0 ? 1 : -1;
      return r2 === i2 ? 0 : r2 > i2 ^ u2 < 0 ? 1 : -1;
    }, yt.cosine = yt.cos = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return n2.d ? n2.d[0] ? (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + Math.max(n2.e, n2.sd()) + 7, r2.rounding = 1, n2 = function(e4, t4) {
        var n3, r3, i2;
        if (t4.isZero()) return t4;
        (r3 = t4.d.length) < 32 ? i2 = (1 / Pt(4, n3 = Math.ceil(r3 / 3))).toString() : (n3 = 16, i2 = "2.3283064365386962890625e-10"), e4.precision += n3, t4 = Rt(e4, 1, t4.times(i2), new e4(1));
        for (var o2 = n3; o2--; ) {
          var a2 = t4.times(t4);
          t4 = a2.times(a2).minus(a2).times(8).plus(1);
        }
        return e4.precision -= n3, t4;
      }(r2, Ut(r2, n2)), r2.precision = e3, r2.rounding = t3, Et(2 == Ye || 3 == Ye ? n2.neg() : n2, e3, t3, true)) : new r2(1) : new r2(NaN);
    }, yt.cubeRoot = yt.cbrt = function() {
      var e3, t3, n2, r2, i2, o2, a2, s2, u2, c2, l2 = this, f2 = l2.constructor;
      if (!l2.isFinite() || l2.isZero()) return new f2(l2);
      for (nt = false, (o2 = l2.s * ct(l2.s * l2, 1 / 3)) && Math.abs(o2) != 1 / 0 ? r2 = new f2(o2.toString()) : (n2 = xt(l2.d), (o2 = ((e3 = l2.e) - n2.length + 1) % 3) && (n2 += 1 == o2 || -2 == o2 ? "0" : "00"), o2 = ct(n2, 1 / 3), e3 = ut((e3 + 1) / 3) - (e3 % 3 == (e3 < 0 ? -1 : 2)), (r2 = new f2(n2 = o2 == 1 / 0 ? "5e" + e3 : (n2 = o2.toExponential()).slice(0, n2.indexOf("e") + 1) + e3)).s = l2.s), a2 = (e3 = f2.precision) + 3; ; ) if (c2 = (u2 = (s2 = r2).times(s2).times(s2)).plus(l2), r2 = Nt(c2.plus(l2).times(s2), c2.plus(u2), a2 + 2, 1), xt(s2.d).slice(0, a2) === (n2 = xt(r2.d)).slice(0, a2)) {
        if ("9999" != (n2 = n2.slice(a2 - 3, a2 + 1)) && (i2 || "4999" != n2)) {
          +n2 && (+n2.slice(1) || "5" != n2.charAt(0)) || (Et(r2, e3 + 1, 1), t3 = !r2.times(r2).times(r2).eq(l2));
          break;
        }
        if (!i2 && (Et(s2, e3 + 1, 0), s2.times(s2).times(s2).eq(l2))) {
          r2 = s2;
          break;
        }
        a2 += 4, i2 = 1;
      }
      return nt = true, Et(r2, e3, f2.rounding, t3);
    }, yt.decimalPlaces = yt.dp = function() {
      var e3, t3 = this.d, n2 = NaN;
      if (t3) {
        if (n2 = 7 * ((e3 = t3.length - 1) - ut(this.e / 7)), e3 = t3[e3]) for (; e3 % 10 == 0; e3 /= 10) n2--;
        n2 < 0 && (n2 = 0);
      }
      return n2;
    }, yt.dividedBy = yt.div = function(e3) {
      return Nt(this, new this.constructor(e3));
    }, yt.dividedToIntegerBy = yt.divToInt = function(e3) {
      var t3 = this.constructor;
      return Et(Nt(this, new t3(e3), 0, 1, 1), t3.precision, t3.rounding);
    }, yt.equals = yt.eq = function(e3) {
      return 0 === this.cmp(e3);
    }, yt.floor = function() {
      return Et(new this.constructor(this), this.e + 1, 3);
    }, yt.greaterThan = yt.gt = function(e3) {
      return this.cmp(e3) > 0;
    }, yt.greaterThanOrEqualTo = yt.gte = function(e3) {
      var t3 = this.cmp(e3);
      return 1 == t3 || 0 === t3;
    }, yt.hyperbolicCosine = yt.cosh = function() {
      var e3, t3, n2, r2, i2, o2 = this, a2 = o2.constructor, s2 = new a2(1);
      if (!o2.isFinite()) return new a2(o2.s ? 1 / 0 : NaN);
      if (o2.isZero()) return s2;
      n2 = a2.precision, r2 = a2.rounding, a2.precision = n2 + Math.max(o2.e, o2.sd()) + 4, a2.rounding = 1, (i2 = o2.d.length) < 32 ? t3 = (1 / Pt(4, e3 = Math.ceil(i2 / 3))).toString() : (e3 = 16, t3 = "2.3283064365386962890625e-10"), o2 = Rt(a2, 1, o2.times(t3), new a2(1), true);
      for (var u2, c2 = e3, l2 = new a2(8); c2--; ) u2 = o2.times(o2), o2 = s2.minus(u2.times(l2.minus(u2.times(l2))));
      return Et(o2, a2.precision = n2, a2.rounding = r2, true);
    }, yt.hyperbolicSine = yt.sinh = function() {
      var e3, t3, n2, r2, i2 = this, o2 = i2.constructor;
      if (!i2.isFinite() || i2.isZero()) return new o2(i2);
      if (t3 = o2.precision, n2 = o2.rounding, o2.precision = t3 + Math.max(i2.e, i2.sd()) + 4, o2.rounding = 1, (r2 = i2.d.length) < 3) i2 = Rt(o2, 2, i2, i2, true);
      else {
        e3 = (e3 = 1.4 * Math.sqrt(r2)) > 16 ? 16 : 0 | e3, i2 = Rt(o2, 2, i2 = i2.times(1 / Pt(5, e3)), i2, true);
        for (var a2, s2 = new o2(5), u2 = new o2(16), c2 = new o2(20); e3--; ) a2 = i2.times(i2), i2 = i2.times(s2.plus(a2.times(u2.times(a2).plus(c2))));
      }
      return o2.precision = t3, o2.rounding = n2, Et(i2, t3, n2, true);
    }, yt.hyperbolicTangent = yt.tanh = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return n2.isFinite() ? n2.isZero() ? new r2(n2) : (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + 7, r2.rounding = 1, Nt(n2.sinh(), n2.cosh(), r2.precision = e3, r2.rounding = t3)) : new r2(n2.s);
    }, yt.inverseCosine = yt.acos = function() {
      var e3 = this, t3 = e3.constructor, n2 = e3.abs().cmp(1), r2 = t3.precision, i2 = t3.rounding;
      return -1 !== n2 ? 0 === n2 ? e3.isNeg() ? Ct(t3, r2, i2) : new t3(0) : new t3(NaN) : e3.isZero() ? Ct(t3, r2 + 4, i2).times(0.5) : (t3.precision = r2 + 6, t3.rounding = 1, e3 = new t3(1).minus(e3).div(e3.plus(1)).sqrt().atan(), t3.precision = r2, t3.rounding = i2, e3.times(2));
    }, yt.inverseHyperbolicCosine = yt.acosh = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return n2.lte(1) ? new r2(n2.eq(1) ? 0 : NaN) : n2.isFinite() ? (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + Math.max(Math.abs(n2.e), n2.sd()) + 4, r2.rounding = 1, nt = false, n2 = n2.times(n2).minus(1).sqrt().plus(n2), nt = true, r2.precision = e3, r2.rounding = t3, n2.ln()) : new r2(n2);
    }, yt.inverseHyperbolicSine = yt.asinh = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return !n2.isFinite() || n2.isZero() ? new r2(n2) : (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + 2 * Math.max(Math.abs(n2.e), n2.sd()) + 6, r2.rounding = 1, nt = false, n2 = n2.times(n2).plus(1).sqrt().plus(n2), nt = true, r2.precision = e3, r2.rounding = t3, n2.ln());
    }, yt.inverseHyperbolicTangent = yt.atanh = function() {
      var e3, t3, n2, r2, i2 = this, o2 = i2.constructor;
      return i2.isFinite() ? i2.e >= 0 ? new o2(i2.abs().eq(1) ? i2.s / 0 : i2.isZero() ? i2 : NaN) : (e3 = o2.precision, t3 = o2.rounding, r2 = i2.sd(), Math.max(r2, e3) < 2 * -i2.e - 1 ? Et(new o2(i2), e3, t3, true) : (o2.precision = n2 = r2 - i2.e, i2 = Nt(i2.plus(1), new o2(1).minus(i2), n2 + e3, 1), o2.precision = e3 + 4, o2.rounding = 1, i2 = i2.ln(), o2.precision = e3, o2.rounding = t3, i2.times(0.5))) : new o2(NaN);
    }, yt.inverseSine = yt.asin = function() {
      var e3, t3, n2, r2, i2 = this, o2 = i2.constructor;
      return i2.isZero() ? new o2(i2) : (t3 = i2.abs().cmp(1), n2 = o2.precision, r2 = o2.rounding, -1 !== t3 ? 0 === t3 ? ((e3 = Ct(o2, n2 + 4, r2).times(0.5)).s = i2.s, e3) : new o2(NaN) : (o2.precision = n2 + 6, o2.rounding = 1, i2 = i2.div(new o2(1).minus(i2.times(i2)).sqrt().plus(1)).atan(), o2.precision = n2, o2.rounding = r2, i2.times(2)));
    }, yt.inverseTangent = yt.atan = function() {
      var e3, t3, n2, r2, i2, o2, a2, s2, u2, c2 = this, l2 = c2.constructor, f2 = l2.precision, p2 = l2.rounding;
      if (c2.isFinite()) {
        if (c2.isZero()) return new l2(c2);
        if (c2.abs().eq(1) && f2 + 4 <= gt) return (a2 = Ct(l2, f2 + 4, p2).times(0.25)).s = c2.s, a2;
      } else {
        if (!c2.s) return new l2(NaN);
        if (f2 + 4 <= gt) return (a2 = Ct(l2, f2 + 4, p2).times(0.5)).s = c2.s, a2;
      }
      for (l2.precision = s2 = f2 + 10, l2.rounding = 1, e3 = n2 = Math.min(28, s2 / 7 + 2 | 0); e3; --e3) c2 = c2.div(c2.times(c2).plus(1).sqrt().plus(1));
      for (nt = false, t3 = Math.ceil(s2 / 7), r2 = 1, u2 = c2.times(c2), a2 = new l2(c2), i2 = c2; -1 !== e3; ) if (i2 = i2.times(u2), o2 = a2.minus(i2.div(r2 += 2)), i2 = i2.times(u2), void 0 !== (a2 = o2.plus(i2.div(r2 += 2))).d[t3]) for (e3 = t3; a2.d[e3] === o2.d[e3] && e3--; ) ;
      return n2 && (a2 = a2.times(2 << n2 - 1)), nt = true, Et(a2, l2.precision = f2, l2.rounding = p2, true);
    }, yt.isFinite = function() {
      return !!this.d;
    }, yt.isInteger = yt.isInt = function() {
      return !!this.d && ut(this.e / 7) > this.d.length - 2;
    }, yt.isNaN = function() {
      return !this.s;
    }, yt.isNegative = yt.isNeg = function() {
      return this.s < 0;
    }, yt.isPositive = yt.isPos = function() {
      return this.s > 0;
    }, yt.isZero = function() {
      return !!this.d && 0 === this.d[0];
    }, yt.lessThan = yt.lt = function(e3) {
      return this.cmp(e3) < 0;
    }, yt.lessThanOrEqualTo = yt.lte = function(e3) {
      return this.cmp(e3) < 1;
    }, yt.logarithm = yt.log = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2, u2, c2 = this, l2 = c2.constructor, f2 = l2.precision, p2 = l2.rounding;
      if (null == e3) e3 = new l2(10), t3 = true;
      else {
        if (n2 = (e3 = new l2(e3)).d, e3.s < 0 || !n2 || !n2[0] || e3.eq(1)) return new l2(NaN);
        t3 = e3.eq(10);
      }
      if (n2 = c2.d, c2.s < 0 || !n2 || !n2[0] || c2.eq(1)) return new l2(n2 && !n2[0] ? -1 / 0 : 1 != c2.s ? NaN : n2 ? 0 : 1 / 0);
      if (t3) if (n2.length > 1) o2 = true;
      else {
        for (i2 = n2[0]; i2 % 10 == 0; ) i2 /= 10;
        o2 = 1 !== i2;
      }
      if (nt = false, a2 = zt(c2, s2 = f2 + 5), r2 = t3 ? Mt(l2, s2 + 10) : zt(e3, s2), wt((u2 = Nt(a2, r2, s2, 1)).d, i2 = f2, p2)) do {
        if (a2 = zt(c2, s2 += 10), r2 = t3 ? Mt(l2, s2 + 10) : zt(e3, s2), u2 = Nt(a2, r2, s2, 1), !o2) {
          +xt(u2.d).slice(i2 + 1, i2 + 15) + 1 == 1e14 && (u2 = Et(u2, f2 + 1, 0));
          break;
        }
      } while (wt(u2.d, i2 += 10, p2));
      return nt = true, Et(u2, f2, p2);
    }, yt.minus = yt.sub = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2, u2, c2, l2, f2, p2, m2 = this, d2 = m2.constructor;
      if (e3 = new d2(e3), !m2.d || !e3.d) return m2.s && e3.s ? m2.d ? e3.s = -e3.s : e3 = new d2(e3.d || m2.s !== e3.s ? m2 : NaN) : e3 = new d2(NaN), e3;
      if (m2.s != e3.s) return e3.s = -e3.s, m2.plus(e3);
      if (c2 = m2.d, p2 = e3.d, s2 = d2.precision, u2 = d2.rounding, !c2[0] || !p2[0]) {
        if (p2[0]) e3.s = -e3.s;
        else {
          if (!c2[0]) return new d2(3 === u2 ? -0 : 0);
          e3 = new d2(m2);
        }
        return nt ? Et(e3, s2, u2) : e3;
      }
      if (n2 = ut(e3.e / 7), l2 = ut(m2.e / 7), c2 = c2.slice(), o2 = l2 - n2) {
        for ((f2 = o2 < 0) ? (t3 = c2, o2 = -o2, a2 = p2.length) : (t3 = p2, n2 = l2, a2 = c2.length), o2 > (r2 = Math.max(Math.ceil(s2 / 7), a2) + 2) && (o2 = r2, t3.length = 1), t3.reverse(), r2 = o2; r2--; ) t3.push(0);
        t3.reverse();
      } else {
        for ((f2 = (r2 = c2.length) < (a2 = p2.length)) && (a2 = r2), r2 = 0; r2 < a2; r2++) if (c2[r2] != p2[r2]) {
          f2 = c2[r2] < p2[r2];
          break;
        }
        o2 = 0;
      }
      for (f2 && (t3 = c2, c2 = p2, p2 = t3, e3.s = -e3.s), a2 = c2.length, r2 = p2.length - a2; r2 > 0; --r2) c2[a2++] = 0;
      for (r2 = p2.length; r2 > o2; ) {
        if (c2[--r2] < p2[r2]) {
          for (i2 = r2; i2 && 0 === c2[--i2]; ) c2[i2] = dt - 1;
          --c2[i2], c2[r2] += dt;
        }
        c2[r2] -= p2[r2];
      }
      for (; 0 === c2[--a2]; ) c2.pop();
      for (; 0 === c2[0]; c2.shift()) --n2;
      return c2[0] ? (e3.d = c2, e3.e = St(c2, n2), nt ? Et(e3, s2, u2) : e3) : new d2(3 === u2 ? -0 : 0);
    }, yt.modulo = yt.mod = function(e3) {
      var t3, n2 = this, r2 = n2.constructor;
      return e3 = new r2(e3), !n2.d || !e3.s || e3.d && !e3.d[0] ? new r2(NaN) : !e3.d || n2.d && !n2.d[0] ? Et(new r2(n2), r2.precision, r2.rounding) : (nt = false, 9 == r2.modulo ? (t3 = Nt(n2, e3.abs(), 0, 3, 1)).s *= e3.s : t3 = Nt(n2, e3, 0, r2.modulo, 1), t3 = t3.times(e3), nt = true, n2.minus(t3));
    }, yt.naturalExponential = yt.exp = function() {
      return _t(this);
    }, yt.naturalLogarithm = yt.ln = function() {
      return zt(this);
    }, yt.negated = yt.neg = function() {
      var e3 = new this.constructor(this);
      return e3.s = -e3.s, Et(e3);
    }, yt.plus = yt.add = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2, u2, c2, l2, f2 = this, p2 = f2.constructor;
      if (e3 = new p2(e3), !f2.d || !e3.d) return f2.s && e3.s ? f2.d || (e3 = new p2(e3.d || f2.s === e3.s ? f2 : NaN)) : e3 = new p2(NaN), e3;
      if (f2.s != e3.s) return e3.s = -e3.s, f2.minus(e3);
      if (c2 = f2.d, l2 = e3.d, s2 = p2.precision, u2 = p2.rounding, !c2[0] || !l2[0]) return l2[0] || (e3 = new p2(f2)), nt ? Et(e3, s2, u2) : e3;
      if (o2 = ut(f2.e / 7), r2 = ut(e3.e / 7), c2 = c2.slice(), i2 = o2 - r2) {
        for (i2 < 0 ? (n2 = c2, i2 = -i2, a2 = l2.length) : (n2 = l2, r2 = o2, a2 = c2.length), i2 > (a2 = (o2 = Math.ceil(s2 / 7)) > a2 ? o2 + 1 : a2 + 1) && (i2 = a2, n2.length = 1), n2.reverse(); i2--; ) n2.push(0);
        n2.reverse();
      }
      for ((a2 = c2.length) - (i2 = l2.length) < 0 && (i2 = a2, n2 = l2, l2 = c2, c2 = n2), t3 = 0; i2; ) t3 = (c2[--i2] = c2[i2] + l2[i2] + t3) / dt | 0, c2[i2] %= dt;
      for (t3 && (c2.unshift(t3), ++r2), a2 = c2.length; 0 == c2[--a2]; ) c2.pop();
      return e3.d = c2, e3.e = St(c2, r2), nt ? Et(e3, s2, u2) : e3;
    }, yt.precision = yt.sd = function(e3) {
      var t3, n2 = this;
      if (void 0 !== e3 && e3 !== !!e3 && 1 !== e3 && 0 !== e3) throw Error(it + e3);
      return n2.d ? (t3 = Tt(n2.d), e3 && n2.e + 1 > t3 && (t3 = n2.e + 1)) : t3 = NaN, t3;
    }, yt.round = function() {
      var e3 = this, t3 = e3.constructor;
      return Et(new t3(e3), e3.e + 1, t3.rounding);
    }, yt.sine = yt.sin = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return n2.isFinite() ? n2.isZero() ? new r2(n2) : (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + Math.max(n2.e, n2.sd()) + 7, r2.rounding = 1, n2 = function(e4, t4) {
        var n3, r3 = t4.d.length;
        if (r3 < 3) return t4.isZero() ? t4 : Rt(e4, 2, t4, t4);
        n3 = (n3 = 1.4 * Math.sqrt(r3)) > 16 ? 16 : 0 | n3, t4 = Rt(e4, 2, t4 = t4.times(1 / Pt(5, n3)), t4);
        for (var i2, o2 = new e4(5), a2 = new e4(16), s2 = new e4(20); n3--; ) i2 = t4.times(t4), t4 = t4.times(o2.plus(i2.times(a2.times(i2).minus(s2))));
        return t4;
      }(r2, Ut(r2, n2)), r2.precision = e3, r2.rounding = t3, Et(Ye > 2 ? n2.neg() : n2, e3, t3, true)) : new r2(NaN);
    }, yt.squareRoot = yt.sqrt = function() {
      var e3, t3, n2, r2, i2, o2, a2 = this, s2 = a2.d, u2 = a2.e, c2 = a2.s, l2 = a2.constructor;
      if (1 !== c2 || !s2 || !s2[0]) return new l2(!c2 || c2 < 0 && (!s2 || s2[0]) ? NaN : s2 ? a2 : 1 / 0);
      for (nt = false, 0 == (c2 = Math.sqrt(+a2)) || c2 == 1 / 0 ? (((t3 = xt(s2)).length + u2) % 2 == 0 && (t3 += "0"), c2 = Math.sqrt(t3), u2 = ut((u2 + 1) / 2) - (u2 < 0 || u2 % 2), r2 = new l2(t3 = c2 == 1 / 0 ? "5e" + u2 : (t3 = c2.toExponential()).slice(0, t3.indexOf("e") + 1) + u2)) : r2 = new l2(c2.toString()), n2 = (u2 = l2.precision) + 3; ; ) if (r2 = (o2 = r2).plus(Nt(a2, o2, n2 + 2, 1)).times(0.5), xt(o2.d).slice(0, n2) === (t3 = xt(r2.d)).slice(0, n2)) {
        if ("9999" != (t3 = t3.slice(n2 - 3, n2 + 1)) && (i2 || "4999" != t3)) {
          +t3 && (+t3.slice(1) || "5" != t3.charAt(0)) || (Et(r2, u2 + 1, 1), e3 = !r2.times(r2).eq(a2));
          break;
        }
        if (!i2 && (Et(o2, u2 + 1, 0), o2.times(o2).eq(a2))) {
          r2 = o2;
          break;
        }
        n2 += 4, i2 = 1;
      }
      return nt = true, Et(r2, u2, l2.rounding, e3);
    }, yt.tangent = yt.tan = function() {
      var e3, t3, n2 = this, r2 = n2.constructor;
      return n2.isFinite() ? n2.isZero() ? new r2(n2) : (e3 = r2.precision, t3 = r2.rounding, r2.precision = e3 + 10, r2.rounding = 1, (n2 = n2.sin()).s = 1, n2 = Nt(n2, new r2(1).minus(n2.times(n2)).sqrt(), e3 + 10, 0), r2.precision = e3, r2.rounding = t3, Et(2 == Ye || 4 == Ye ? n2.neg() : n2, e3, t3, true)) : new r2(NaN);
    }, yt.times = yt.mul = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2, u2, c2, l2 = this, f2 = l2.constructor, p2 = l2.d, m2 = (e3 = new f2(e3)).d;
      if (e3.s *= l2.s, !(p2 && p2[0] && m2 && m2[0])) return new f2(!e3.s || p2 && !p2[0] && !m2 || m2 && !m2[0] && !p2 ? NaN : p2 && m2 ? 0 * e3.s : e3.s / 0);
      for (n2 = ut(l2.e / 7) + ut(e3.e / 7), (u2 = p2.length) < (c2 = m2.length) && (o2 = p2, p2 = m2, m2 = o2, a2 = u2, u2 = c2, c2 = a2), o2 = [], r2 = a2 = u2 + c2; r2--; ) o2.push(0);
      for (r2 = c2; --r2 >= 0; ) {
        for (t3 = 0, i2 = u2 + r2; i2 > r2; ) s2 = o2[i2] + m2[r2] * p2[i2 - r2 - 1] + t3, o2[i2--] = s2 % dt | 0, t3 = s2 / dt | 0;
        o2[i2] = (o2[i2] + t3) % dt | 0;
      }
      for (; !o2[--a2]; ) o2.pop();
      return t3 ? ++n2 : o2.shift(), e3.d = o2, e3.e = St(o2, n2), nt ? Et(e3, f2.precision, f2.rounding) : e3;
    }, yt.toBinary = function(e3, t3) {
      return jt(this, 2, e3, t3);
    }, yt.toDecimalPlaces = yt.toDP = function(e3, t3) {
      var n2 = this, r2 = n2.constructor;
      return n2 = new r2(n2), void 0 === e3 ? n2 : (bt(e3, 0, Xe), void 0 === t3 ? t3 = r2.rounding : bt(t3, 0, 8), Et(n2, e3 + n2.e + 1, t3));
    }, yt.toExponential = function(e3, t3) {
      var n2, r2 = this, i2 = r2.constructor;
      return void 0 === e3 ? n2 = At(r2, true) : (bt(e3, 0, Xe), void 0 === t3 ? t3 = i2.rounding : bt(t3, 0, 8), n2 = At(r2 = Et(new i2(r2), e3 + 1, t3), true, e3 + 1)), r2.isNeg() && !r2.isZero() ? "-" + n2 : n2;
    }, yt.toFixed = function(e3, t3) {
      var n2, r2, i2 = this, o2 = i2.constructor;
      return void 0 === e3 ? n2 = At(i2) : (bt(e3, 0, Xe), void 0 === t3 ? t3 = o2.rounding : bt(t3, 0, 8), n2 = At(r2 = Et(new o2(i2), e3 + i2.e + 1, t3), false, e3 + r2.e + 1)), i2.isNeg() && !i2.isZero() ? "-" + n2 : n2;
    }, yt.toFraction = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2, u2, c2, l2, f2, p2, m2 = this, d2 = m2.d, h2 = m2.constructor;
      if (!d2) return new h2(m2);
      if (c2 = n2 = new h2(1), r2 = u2 = new h2(0), a2 = (o2 = (t3 = new h2(r2)).e = Tt(d2) - m2.e - 1) % 7, t3.d[0] = ct(10, a2 < 0 ? 7 + a2 : a2), null == e3) e3 = o2 > 0 ? t3 : c2;
      else {
        if (!(s2 = new h2(e3)).isInt() || s2.lt(c2)) throw Error(it + s2);
        e3 = s2.gt(t3) ? o2 > 0 ? t3 : c2 : s2;
      }
      for (nt = false, s2 = new h2(xt(d2)), l2 = h2.precision, h2.precision = o2 = 7 * d2.length * 2; f2 = Nt(s2, t3, 0, 1, 1), 1 != (i2 = n2.plus(f2.times(r2))).cmp(e3); ) n2 = r2, r2 = i2, i2 = c2, c2 = u2.plus(f2.times(i2)), u2 = i2, i2 = t3, t3 = s2.minus(f2.times(i2)), s2 = i2;
      return i2 = Nt(e3.minus(n2), r2, 0, 1, 1), u2 = u2.plus(i2.times(c2)), n2 = n2.plus(i2.times(r2)), u2.s = c2.s = m2.s, p2 = Nt(c2, r2, o2, 1).minus(m2).abs().cmp(Nt(u2, n2, o2, 1).minus(m2).abs()) < 1 ? [c2, r2] : [u2, n2], h2.precision = l2, nt = true, p2;
    }, yt.toHexadecimal = yt.toHex = function(e3, t3) {
      return jt(this, 16, e3, t3);
    }, yt.toNearest = function(e3, t3) {
      var n2 = this, r2 = n2.constructor;
      if (n2 = new r2(n2), null == e3) {
        if (!n2.d) return n2;
        e3 = new r2(1), t3 = r2.rounding;
      } else {
        if (e3 = new r2(e3), void 0 === t3 ? t3 = r2.rounding : bt(t3, 0, 8), !n2.d) return e3.s ? n2 : e3;
        if (!e3.d) return e3.s && (e3.s = n2.s), e3;
      }
      return e3.d[0] ? (nt = false, n2 = Nt(n2, e3, 0, t3, 1).times(e3), nt = true, Et(n2)) : (e3.s = n2.s, n2 = e3), n2;
    }, yt.toNumber = function() {
      return +this;
    }, yt.toOctal = function(e3, t3) {
      return jt(this, 8, e3, t3);
    }, yt.toPower = yt.pow = function(e3) {
      var t3, n2, r2, i2, o2, a2, s2 = this, u2 = s2.constructor, c2 = +(e3 = new u2(e3));
      if (!(s2.d && e3.d && s2.d[0] && e3.d[0])) return new u2(ct(+s2, c2));
      if ((s2 = new u2(s2)).eq(1)) return s2;
      if (r2 = u2.precision, o2 = u2.rounding, e3.eq(1)) return Et(s2, r2, o2);
      if ((t3 = ut(e3.e / 7)) >= e3.d.length - 1 && (n2 = c2 < 0 ? -c2 : c2) <= 9007199254740991) return i2 = Ft(u2, s2, n2, r2), e3.s < 0 ? new u2(1).div(i2) : Et(i2, r2, o2);
      if ((a2 = s2.s) < 0) {
        if (t3 < e3.d.length - 1) return new u2(NaN);
        if (1 & e3.d[t3] || (a2 = 1), 0 == s2.e && 1 == s2.d[0] && 1 == s2.d.length) return s2.s = a2, s2;
      }
      return (t3 = 0 != (n2 = ct(+s2, c2)) && isFinite(n2) ? new u2(n2 + "").e : ut(c2 * (Math.log("0." + xt(s2.d)) / Math.LN10 + s2.e + 1))) > u2.maxE + 1 || t3 < u2.minE - 1 ? new u2(t3 > 0 ? a2 / 0 : 0) : (nt = false, u2.rounding = s2.s = 1, n2 = Math.min(12, (t3 + "").length), (i2 = _t(e3.times(zt(s2, r2 + n2)), r2)).d && wt((i2 = Et(i2, r2 + 5, 1)).d, r2, o2) && (t3 = r2 + 10, +xt((i2 = Et(_t(e3.times(zt(s2, t3 + n2)), t3), t3 + 5, 1)).d).slice(r2 + 1, r2 + 15) + 1 == 1e14 && (i2 = Et(i2, r2 + 1, 0))), i2.s = a2, nt = true, u2.rounding = o2, Et(i2, r2, o2));
    }, yt.toPrecision = function(e3, t3) {
      var n2, r2 = this, i2 = r2.constructor;
      return void 0 === e3 ? n2 = At(r2, r2.e <= i2.toExpNeg || r2.e >= i2.toExpPos) : (bt(e3, 1, Xe), void 0 === t3 ? t3 = i2.rounding : bt(t3, 0, 8), n2 = At(r2 = Et(new i2(r2), e3, t3), e3 <= r2.e || r2.e <= i2.toExpNeg, e3)), r2.isNeg() && !r2.isZero() ? "-" + n2 : n2;
    }, yt.toSignificantDigits = yt.toSD = function(e3, t3) {
      var n2 = this.constructor;
      return void 0 === e3 ? (e3 = n2.precision, t3 = n2.rounding) : (bt(e3, 1, Xe), void 0 === t3 ? t3 = n2.rounding : bt(t3, 0, 8)), Et(new n2(this), e3, t3);
    }, yt.toString = function() {
      var e3 = this, t3 = e3.constructor, n2 = At(e3, e3.e <= t3.toExpNeg || e3.e >= t3.toExpPos);
      return e3.isNeg() && !e3.isZero() ? "-" + n2 : n2;
    }, yt.truncated = yt.trunc = function() {
      return Et(new this.constructor(this), this.e + 1, 1);
    }, yt.valueOf = yt.toJSON = function() {
      var e3 = this, t3 = e3.constructor, n2 = At(e3, e3.e <= t3.toExpNeg || e3.e >= t3.toExpPos);
      return e3.isNeg() ? "-" + n2 : n2;
    };
    var Nt = /* @__PURE__ */ function() {
      function e3(e4, t4, n3) {
        var r2, i2 = 0, o2 = e4.length;
        for (e4 = e4.slice(); o2--; ) r2 = e4[o2] * t4 + i2, e4[o2] = r2 % n3 | 0, i2 = r2 / n3 | 0;
        return i2 && e4.unshift(i2), e4;
      }
      function t3(e4, t4, n3, r2) {
        var i2, o2;
        if (n3 != r2) o2 = n3 > r2 ? 1 : -1;
        else for (i2 = o2 = 0; i2 < n3; i2++) if (e4[i2] != t4[i2]) {
          o2 = e4[i2] > t4[i2] ? 1 : -1;
          break;
        }
        return o2;
      }
      function n2(e4, t4, n3, r2) {
        for (var i2 = 0; n3--; ) e4[n3] -= i2, i2 = e4[n3] < t4[n3] ? 1 : 0, e4[n3] = i2 * r2 + e4[n3] - t4[n3];
        for (; !e4[0] && e4.length > 1; ) e4.shift();
      }
      return function(r2, i2, o2, a2, s2, u2) {
        var c2, l2, f2, p2, m2, d2, h2, g2, y2, x2, b2, w2, v2, N2, E2, A2, S2, M2, C2, T2, B2 = r2.constructor, F2 = r2.s == i2.s ? 1 : -1, D2 = r2.d, O2 = i2.d;
        if (!(D2 && D2[0] && O2 && O2[0])) return new B2(r2.s && i2.s && (D2 ? !O2 || D2[0] != O2[0] : O2) ? D2 && 0 == D2[0] || !O2 ? 0 * F2 : F2 / 0 : NaN);
        for (u2 ? (m2 = 1, l2 = r2.e - i2.e) : (u2 = dt, m2 = 7, l2 = ut(r2.e / m2) - ut(i2.e / m2)), C2 = O2.length, S2 = D2.length, x2 = (y2 = new B2(F2)).d = [], f2 = 0; O2[f2] == (D2[f2] || 0); f2++) ;
        if (O2[f2] > (D2[f2] || 0) && l2--, null == o2 ? (N2 = o2 = B2.precision, a2 = B2.rounding) : N2 = s2 ? o2 + (r2.e - i2.e) + 1 : o2, N2 < 0) x2.push(1), d2 = true;
        else {
          if (N2 = N2 / m2 + 2 | 0, f2 = 0, 1 == C2) {
            for (p2 = 0, O2 = O2[0], N2++; (f2 < S2 || p2) && N2--; f2++) E2 = p2 * u2 + (D2[f2] || 0), x2[f2] = E2 / O2 | 0, p2 = E2 % O2 | 0;
            d2 = p2 || f2 < S2;
          } else {
            for ((p2 = u2 / (O2[0] + 1) | 0) > 1 && (O2 = e3(O2, p2, u2), D2 = e3(D2, p2, u2), C2 = O2.length, S2 = D2.length), A2 = C2, w2 = (b2 = D2.slice(0, C2)).length; w2 < C2; ) b2[w2++] = 0;
            (T2 = O2.slice()).unshift(0), M2 = O2[0], O2[1] >= u2 / 2 && ++M2;
            do {
              p2 = 0, (c2 = t3(O2, b2, C2, w2)) < 0 ? (v2 = b2[0], C2 != w2 && (v2 = v2 * u2 + (b2[1] || 0)), (p2 = v2 / M2 | 0) > 1 ? (p2 >= u2 && (p2 = u2 - 1), 1 == (c2 = t3(h2 = e3(O2, p2, u2), b2, g2 = h2.length, w2 = b2.length)) && (p2--, n2(h2, C2 < g2 ? T2 : O2, g2, u2))) : (0 == p2 && (c2 = p2 = 1), h2 = O2.slice()), (g2 = h2.length) < w2 && h2.unshift(0), n2(b2, h2, w2, u2), -1 == c2 && (c2 = t3(O2, b2, C2, w2 = b2.length)) < 1 && (p2++, n2(b2, C2 < w2 ? T2 : O2, w2, u2)), w2 = b2.length) : 0 === c2 && (p2++, b2 = [0]), x2[f2++] = p2, c2 && b2[0] ? b2[w2++] = D2[A2] || 0 : (b2 = [D2[A2]], w2 = 1);
            } while ((A2++ < S2 || void 0 !== b2[0]) && N2--);
            d2 = void 0 !== b2[0];
          }
          x2[0] || x2.shift();
        }
        if (1 == m2) y2.e = l2, We = d2;
        else {
          for (f2 = 1, p2 = x2[0]; p2 >= 10; p2 /= 10) f2++;
          y2.e = f2 + l2 * m2 - 1, Et(y2, s2 ? o2 + y2.e + 1 : o2, a2, d2);
        }
        return y2;
      };
    }();
    function Et(e3, t3, n2, r2) {
      var i2, o2, a2, s2, u2, c2, l2, f2, p2, m2 = e3.constructor;
      e: if (null != t3) {
        if (!(f2 = e3.d)) return e3;
        for (i2 = 1, s2 = f2[0]; s2 >= 10; s2 /= 10) i2++;
        if ((o2 = t3 - i2) < 0) o2 += 7, a2 = t3, u2 = (l2 = f2[p2 = 0]) / ct(10, i2 - a2 - 1) % 10 | 0;
        else if ((p2 = Math.ceil((o2 + 1) / 7)) >= (s2 = f2.length)) {
          if (!r2) break e;
          for (; s2++ <= p2; ) f2.push(0);
          l2 = u2 = 0, i2 = 1, a2 = (o2 %= 7) - 7 + 1;
        } else {
          for (l2 = s2 = f2[p2], i2 = 1; s2 >= 10; s2 /= 10) i2++;
          u2 = (a2 = (o2 %= 7) - 7 + i2) < 0 ? 0 : l2 / ct(10, i2 - a2 - 1) % 10 | 0;
        }
        if (r2 = r2 || t3 < 0 || void 0 !== f2[p2 + 1] || (a2 < 0 ? l2 : l2 % ct(10, i2 - a2 - 1)), c2 = n2 < 4 ? (u2 || r2) && (0 == n2 || n2 == (e3.s < 0 ? 3 : 2)) : u2 > 5 || 5 == u2 && (4 == n2 || r2 || 6 == n2 && (o2 > 0 ? a2 > 0 ? l2 / ct(10, i2 - a2) : 0 : f2[p2 - 1]) % 10 & 1 || n2 == (e3.s < 0 ? 8 : 7)), t3 < 1 || !f2[0]) return f2.length = 0, c2 ? (t3 -= e3.e + 1, f2[0] = ct(10, (7 - t3 % 7) % 7), e3.e = -t3 || 0) : f2[0] = e3.e = 0, e3;
        if (0 == o2 ? (f2.length = p2, s2 = 1, p2--) : (f2.length = p2 + 1, s2 = ct(10, 7 - o2), f2[p2] = a2 > 0 ? (l2 / ct(10, i2 - a2) % ct(10, a2) | 0) * s2 : 0), c2) for (; ; ) {
          if (0 == p2) {
            for (o2 = 1, a2 = f2[0]; a2 >= 10; a2 /= 10) o2++;
            for (a2 = f2[0] += s2, s2 = 1; a2 >= 10; a2 /= 10) s2++;
            o2 != s2 && (e3.e++, f2[0] == dt && (f2[0] = 1));
            break;
          }
          if (f2[p2] += s2, f2[p2] != dt) break;
          f2[p2--] = 0, s2 = 1;
        }
        for (o2 = f2.length; 0 === f2[--o2]; ) f2.pop();
      }
      return nt && (e3.e > m2.maxE ? (e3.d = null, e3.e = NaN) : e3.e < m2.minE && (e3.e = 0, e3.d = [0])), e3;
    }
    function At(e3, t3, n2) {
      if (!e3.isFinite()) return It(e3);
      var r2, i2 = e3.e, o2 = xt(e3.d), a2 = o2.length;
      return t3 ? (n2 && (r2 = n2 - a2) > 0 ? o2 = o2.charAt(0) + "." + o2.slice(1) + Bt(r2) : a2 > 1 && (o2 = o2.charAt(0) + "." + o2.slice(1)), o2 = o2 + (e3.e < 0 ? "e" : "e+") + e3.e) : i2 < 0 ? (o2 = "0." + Bt(-i2 - 1) + o2, n2 && (r2 = n2 - a2) > 0 && (o2 += Bt(r2))) : i2 >= a2 ? (o2 += Bt(i2 + 1 - a2), n2 && (r2 = n2 - i2 - 1) > 0 && (o2 = o2 + "." + Bt(r2))) : ((r2 = i2 + 1) < a2 && (o2 = o2.slice(0, r2) + "." + o2.slice(r2)), n2 && (r2 = n2 - a2) > 0 && (i2 + 1 === a2 && (o2 += "."), o2 += Bt(r2))), o2;
    }
    function St(e3, t3) {
      var n2 = e3[0];
      for (t3 *= 7; n2 >= 10; n2 /= 10) t3++;
      return t3;
    }
    function Mt(e3, t3, n2) {
      if (t3 > ht) throw nt = true, n2 && (e3.precision = n2), Error(ot);
      return Et(new e3(Ke), t3, 1, true);
    }
    function Ct(e3, t3, n2) {
      if (t3 > gt) throw Error(ot);
      return Et(new e3(et), t3, n2, true);
    }
    function Tt(e3) {
      var t3 = e3.length - 1, n2 = 7 * t3 + 1;
      if (t3 = e3[t3]) {
        for (; t3 % 10 == 0; t3 /= 10) n2--;
        for (t3 = e3[0]; t3 >= 10; t3 /= 10) n2++;
      }
      return n2;
    }
    function Bt(e3) {
      for (var t3 = ""; e3--; ) t3 += "0";
      return t3;
    }
    function Ft(e3, t3, n2, r2) {
      var i2, o2 = new e3(1), a2 = Math.ceil(r2 / 7 + 4);
      for (nt = false; ; ) {
        if (n2 % 2 && Lt((o2 = o2.times(t3)).d, a2) && (i2 = true), 0 === (n2 = ut(n2 / 2))) {
          n2 = o2.d.length - 1, i2 && 0 === o2.d[n2] && ++o2.d[n2];
          break;
        }
        Lt((t3 = t3.times(t3)).d, a2);
      }
      return nt = true, o2;
    }
    function Dt(e3) {
      return 1 & e3.d[e3.d.length - 1];
    }
    function Ot(e3, t3, n2) {
      for (var r2, i2, o2 = new e3(t3[0]), a2 = 0; ++a2 < t3.length; ) {
        if (!(i2 = new e3(t3[a2])).s) {
          o2 = i2;
          break;
        }
        ((r2 = o2.cmp(i2)) === n2 || 0 === r2 && o2.s === n2) && (o2 = i2);
      }
      return o2;
    }
    function _t(e3, t3) {
      var n2, r2, i2, o2, a2, s2, u2, c2 = 0, l2 = 0, f2 = 0, p2 = e3.constructor, m2 = p2.rounding, d2 = p2.precision;
      if (!e3.d || !e3.d[0] || e3.e > 17) return new p2(e3.d ? e3.d[0] ? e3.s < 0 ? 0 : 1 / 0 : 1 : e3.s ? e3.s < 0 ? 0 : e3 : NaN);
      for (null == t3 ? (nt = false, u2 = d2) : u2 = t3, s2 = new p2(0.03125); e3.e > -2; ) e3 = e3.times(s2), f2 += 5;
      for (u2 += r2 = Math.log(ct(2, f2)) / Math.LN10 * 2 + 5 | 0, n2 = o2 = a2 = new p2(1), p2.precision = u2; ; ) {
        if (o2 = Et(o2.times(e3), u2, 1), n2 = n2.times(++l2), xt((s2 = a2.plus(Nt(o2, n2, u2, 1))).d).slice(0, u2) === xt(a2.d).slice(0, u2)) {
          for (i2 = f2; i2--; ) a2 = Et(a2.times(a2), u2, 1);
          if (null != t3) return p2.precision = d2, a2;
          if (!(c2 < 3 && wt(a2.d, u2 - r2, m2, c2))) return Et(a2, p2.precision = d2, m2, nt = true);
          p2.precision = u2 += 10, n2 = o2 = s2 = new p2(1), l2 = 0, c2++;
        }
        a2 = s2;
      }
    }
    function zt(e3, t3) {
      var n2, r2, i2, o2, a2, s2, u2, c2, l2, f2, p2, m2 = 1, d2 = e3, h2 = d2.d, g2 = d2.constructor, y2 = g2.rounding, x2 = g2.precision;
      if (d2.s < 0 || !h2 || !h2[0] || !d2.e && 1 == h2[0] && 1 == h2.length) return new g2(h2 && !h2[0] ? -1 / 0 : 1 != d2.s ? NaN : h2 ? 0 : d2);
      if (null == t3 ? (nt = false, l2 = x2) : l2 = t3, g2.precision = l2 += 10, r2 = (n2 = xt(h2)).charAt(0), !(Math.abs(o2 = d2.e) < 15e14)) return c2 = Mt(g2, l2 + 2, x2).times(o2 + ""), d2 = zt(new g2(r2 + "." + n2.slice(1)), l2 - 10).plus(c2), g2.precision = x2, null == t3 ? Et(d2, x2, y2, nt = true) : d2;
      for (; r2 < 7 && 1 != r2 || 1 == r2 && n2.charAt(1) > 3; ) r2 = (n2 = xt((d2 = d2.times(e3)).d)).charAt(0), m2++;
      for (o2 = d2.e, r2 > 1 ? (d2 = new g2("0." + n2), o2++) : d2 = new g2(r2 + "." + n2.slice(1)), f2 = d2, u2 = a2 = d2 = Nt(d2.minus(1), d2.plus(1), l2, 1), p2 = Et(d2.times(d2), l2, 1), i2 = 3; ; ) {
        if (a2 = Et(a2.times(p2), l2, 1), xt((c2 = u2.plus(Nt(a2, new g2(i2), l2, 1))).d).slice(0, l2) === xt(u2.d).slice(0, l2)) {
          if (u2 = u2.times(2), 0 !== o2 && (u2 = u2.plus(Mt(g2, l2 + 2, x2).times(o2 + ""))), u2 = Nt(u2, new g2(m2), l2, 1), null != t3) return g2.precision = x2, u2;
          if (!wt(u2.d, l2 - 10, y2, s2)) return Et(u2, g2.precision = x2, y2, nt = true);
          g2.precision = l2 += 10, c2 = a2 = d2 = Nt(f2.minus(1), f2.plus(1), l2, 1), p2 = Et(d2.times(d2), l2, 1), i2 = s2 = 1;
        }
        u2 = c2, i2 += 2;
      }
    }
    function It(e3) {
      return String(e3.s * e3.s / 0);
    }
    function qt(e3, t3) {
      var n2, r2, i2;
      for ((n2 = t3.indexOf(".")) > -1 && (t3 = t3.replace(".", "")), (r2 = t3.search(/e/i)) > 0 ? (n2 < 0 && (n2 = r2), n2 += +t3.slice(r2 + 1), t3 = t3.substring(0, r2)) : n2 < 0 && (n2 = t3.length), r2 = 0; 48 === t3.charCodeAt(r2); r2++) ;
      for (i2 = t3.length; 48 === t3.charCodeAt(i2 - 1); --i2) ;
      if (t3 = t3.slice(r2, i2)) {
        if (i2 -= r2, e3.e = n2 = n2 - r2 - 1, e3.d = [], r2 = (n2 + 1) % 7, n2 < 0 && (r2 += 7), r2 < i2) {
          for (r2 && e3.d.push(+t3.slice(0, r2)), i2 -= 7; r2 < i2; ) e3.d.push(+t3.slice(r2, r2 += 7));
          r2 = 7 - (t3 = t3.slice(r2)).length;
        } else r2 -= i2;
        for (; r2--; ) t3 += "0";
        e3.d.push(+t3), nt && (e3.e > e3.constructor.maxE ? (e3.d = null, e3.e = NaN) : e3.e < e3.constructor.minE && (e3.e = 0, e3.d = [0]));
      } else e3.e = 0, e3.d = [0];
      return e3;
    }
    function kt(e3, t3) {
      var n2, r2, i2, o2, a2, s2, u2, c2, l2;
      if (t3.indexOf("_") > -1) {
        if (t3 = t3.replace(/(\d)_(?=\d)/g, "$1"), mt.test(t3)) return qt(e3, t3);
      } else if ("Infinity" === t3 || "NaN" === t3) return +t3 || (e3.s = NaN), e3.e = NaN, e3.d = null, e3;
      if (ft.test(t3)) n2 = 16, t3 = t3.toLowerCase();
      else if (lt.test(t3)) n2 = 2;
      else {
        if (!pt.test(t3)) throw Error(it + t3);
        n2 = 8;
      }
      for ((o2 = t3.search(/p/i)) > 0 ? (u2 = +t3.slice(o2 + 1), t3 = t3.substring(2, o2)) : t3 = t3.slice(2), a2 = (o2 = t3.indexOf(".")) >= 0, r2 = e3.constructor, a2 && (o2 = (s2 = (t3 = t3.replace(".", "")).length) - o2, i2 = Ft(r2, new r2(n2), o2, 2 * o2)), o2 = l2 = (c2 = vt(t3, n2, dt)).length - 1; 0 === c2[o2]; --o2) c2.pop();
      return o2 < 0 ? new r2(0 * e3.s) : (e3.e = St(c2, l2), e3.d = c2, nt = false, a2 && (e3 = Nt(e3, i2, 4 * s2)), u2 && (e3 = e3.times(Math.abs(u2) < 54 ? ct(2, u2) : Fn.pow(2, u2))), nt = true, e3);
    }
    function Rt(e3, t3, n2, r2, i2) {
      var o2, a2, s2, u2, c2 = e3.precision, l2 = Math.ceil(c2 / 7);
      for (nt = false, u2 = n2.times(n2), s2 = new e3(r2); ; ) {
        if (a2 = Nt(s2.times(u2), new e3(t3++ * t3++), c2, 1), s2 = i2 ? r2.plus(a2) : r2.minus(a2), r2 = Nt(a2.times(u2), new e3(t3++ * t3++), c2, 1), void 0 !== (a2 = s2.plus(r2)).d[l2]) {
          for (o2 = l2; a2.d[o2] === s2.d[o2] && o2--; ) ;
          if (-1 == o2) break;
        }
        o2 = s2, s2 = r2, r2 = a2, a2 = o2;
      }
      return nt = true, a2.d.length = l2 + 1, a2;
    }
    function Pt(e3, t3) {
      for (var n2 = e3; --t3; ) n2 *= e3;
      return n2;
    }
    function Ut(e3, t3) {
      var n2, r2 = t3.s < 0, i2 = Ct(e3, e3.precision, 1), o2 = i2.times(0.5);
      if ((t3 = t3.abs()).lte(o2)) return Ye = r2 ? 4 : 1, t3;
      if ((n2 = t3.divToInt(i2)).isZero()) Ye = r2 ? 3 : 2;
      else {
        if ((t3 = t3.minus(n2.times(i2))).lte(o2)) return Ye = Dt(n2) ? r2 ? 2 : 3 : r2 ? 4 : 1, t3;
        Ye = Dt(n2) ? r2 ? 1 : 4 : r2 ? 3 : 2;
      }
      return t3.minus(i2).abs();
    }
    function jt(e3, t3, n2, r2) {
      var i2, o2, a2, s2, u2, c2, l2, f2, p2, m2 = e3.constructor, d2 = void 0 !== n2;
      if (d2 ? (bt(n2, 1, Xe), void 0 === r2 ? r2 = m2.rounding : bt(r2, 0, 8)) : (n2 = m2.precision, r2 = m2.rounding), e3.isFinite()) {
        for (d2 ? (i2 = 2, 16 == t3 ? n2 = 4 * n2 - 3 : 8 == t3 && (n2 = 3 * n2 - 2)) : i2 = t3, (a2 = (l2 = At(e3)).indexOf(".")) >= 0 && (l2 = l2.replace(".", ""), (p2 = new m2(1)).e = l2.length - a2, p2.d = vt(At(p2), 10, i2), p2.e = p2.d.length), o2 = u2 = (f2 = vt(l2, 10, i2)).length; 0 == f2[--u2]; ) f2.pop();
        if (f2[0]) {
          if (a2 < 0 ? o2-- : ((e3 = new m2(e3)).d = f2, e3.e = o2, f2 = (e3 = Nt(e3, p2, n2, r2, 0, i2)).d, o2 = e3.e, c2 = We), a2 = f2[n2], s2 = i2 / 2, c2 = c2 || void 0 !== f2[n2 + 1], c2 = r2 < 4 ? (void 0 !== a2 || c2) && (0 === r2 || r2 === (e3.s < 0 ? 3 : 2)) : a2 > s2 || a2 === s2 && (4 === r2 || c2 || 6 === r2 && 1 & f2[n2 - 1] || r2 === (e3.s < 0 ? 8 : 7)), f2.length = n2, c2) for (; ++f2[--n2] > i2 - 1; ) f2[n2] = 0, n2 || (++o2, f2.unshift(1));
          for (u2 = f2.length; !f2[u2 - 1]; --u2) ;
          for (a2 = 0, l2 = ""; a2 < u2; a2++) l2 += Qe.charAt(f2[a2]);
          if (d2) {
            if (u2 > 1) if (16 == t3 || 8 == t3) {
              for (a2 = 16 == t3 ? 4 : 3, --u2; u2 % a2; u2++) l2 += "0";
              for (u2 = (f2 = vt(l2, i2, t3)).length; !f2[u2 - 1]; --u2) ;
              for (a2 = 1, l2 = "1."; a2 < u2; a2++) l2 += Qe.charAt(f2[a2]);
            } else l2 = l2.charAt(0) + "." + l2.slice(1);
            l2 = l2 + (o2 < 0 ? "p" : "p+") + o2;
          } else if (o2 < 0) {
            for (; ++o2; ) l2 = "0" + l2;
            l2 = "0." + l2;
          } else if (++o2 > u2) for (o2 -= u2; o2--; ) l2 += "0";
          else o2 < u2 && (l2 = l2.slice(0, o2) + "." + l2.slice(o2));
        } else l2 = d2 ? "0p+0" : "0";
        l2 = (16 == t3 ? "0x" : 2 == t3 ? "0b" : 8 == t3 ? "0o" : "") + l2;
      } else l2 = It(e3);
      return e3.s < 0 ? "-" + l2 : l2;
    }
    function Lt(e3, t3) {
      if (e3.length > t3) return e3.length = t3, true;
    }
    function $t(e3) {
      return new this(e3).abs();
    }
    function Ht(e3) {
      return new this(e3).acos();
    }
    function Gt(e3) {
      return new this(e3).acosh();
    }
    function Zt(e3, t3) {
      return new this(e3).plus(t3);
    }
    function Vt(e3) {
      return new this(e3).asin();
    }
    function Wt(e3) {
      return new this(e3).asinh();
    }
    function Yt(e3) {
      return new this(e3).atan();
    }
    function Jt(e3) {
      return new this(e3).atanh();
    }
    function Xt(e3, t3) {
      e3 = new this(e3), t3 = new this(t3);
      var n2, r2 = this.precision, i2 = this.rounding, o2 = r2 + 4;
      return e3.s && t3.s ? e3.d || t3.d ? !t3.d || e3.isZero() ? (n2 = t3.s < 0 ? Ct(this, r2, i2) : new this(0)).s = e3.s : !e3.d || t3.isZero() ? (n2 = Ct(this, o2, 1).times(0.5)).s = e3.s : t3.s < 0 ? (this.precision = o2, this.rounding = 1, n2 = this.atan(Nt(e3, t3, o2, 1)), t3 = Ct(this, o2, 1), this.precision = r2, this.rounding = i2, n2 = e3.s < 0 ? n2.minus(t3) : n2.plus(t3)) : n2 = this.atan(Nt(e3, t3, o2, 1)) : (n2 = Ct(this, o2, 1).times(t3.s > 0 ? 0.25 : 0.75)).s = e3.s : n2 = new this(NaN), n2;
    }
    function Qt(e3) {
      return new this(e3).cbrt();
    }
    function Kt(e3) {
      return Et(e3 = new this(e3), e3.e + 1, 2);
    }
    function en(e3, t3, n2) {
      return new this(e3).clamp(t3, n2);
    }
    function tn(e3) {
      if (!e3 || "object" != typeof e3) throw Error(rt + "Object expected");
      var t3, n2, r2, i2 = true === e3.defaults, o2 = ["precision", 1, Xe, "rounding", 0, 8, "toExpNeg", -Je, 0, "toExpPos", 0, Je, "maxE", 0, Je, "minE", -Je, 0, "modulo", 0, 9];
      for (t3 = 0; t3 < o2.length; t3 += 3) if (n2 = o2[t3], i2 && (this[n2] = tt[n2]), void 0 !== (r2 = e3[n2])) {
        if (!(ut(r2) === r2 && r2 >= o2[t3 + 1] && r2 <= o2[t3 + 2])) throw Error(it + n2 + ": " + r2);
        this[n2] = r2;
      }
      if (n2 = "crypto", i2 && (this[n2] = tt[n2]), void 0 !== (r2 = e3[n2])) {
        if (true !== r2 && false !== r2 && 0 !== r2 && 1 !== r2) throw Error(it + n2 + ": " + r2);
        if (r2) {
          if ("undefined" == typeof crypto || !crypto || !crypto.getRandomValues && !crypto.randomBytes) throw Error(at);
          this[n2] = true;
        } else this[n2] = false;
      }
      return this;
    }
    function nn(e3) {
      return new this(e3).cos();
    }
    function rn(e3) {
      return new this(e3).cosh();
    }
    function on(e3, t3) {
      return new this(e3).div(t3);
    }
    function an(e3) {
      return new this(e3).exp();
    }
    function sn(e3) {
      return Et(e3 = new this(e3), e3.e + 1, 3);
    }
    function un() {
      var e3, t3, n2 = new this(0);
      for (nt = false, e3 = 0; e3 < arguments.length; ) if ((t3 = new this(arguments[e3++])).d) n2.d && (n2 = n2.plus(t3.times(t3)));
      else {
        if (t3.s) return nt = true, new this(1 / 0);
        n2 = t3;
      }
      return nt = true, n2.sqrt();
    }
    function cn(e3) {
      return e3 instanceof Fn || e3 && e3.toStringTag === st || false;
    }
    function ln(e3) {
      return new this(e3).ln();
    }
    function fn(e3, t3) {
      return new this(e3).log(t3);
    }
    function pn(e3) {
      return new this(e3).log(2);
    }
    function mn(e3) {
      return new this(e3).log(10);
    }
    function dn() {
      return Ot(this, arguments, -1);
    }
    function hn() {
      return Ot(this, arguments, 1);
    }
    function gn(e3, t3) {
      return new this(e3).mod(t3);
    }
    function yn(e3, t3) {
      return new this(e3).mul(t3);
    }
    function xn(e3, t3) {
      return new this(e3).pow(t3);
    }
    function bn(e3) {
      var t3, n2, r2, i2, o2 = 0, a2 = new this(1), s2 = [];
      if (void 0 === e3 ? e3 = this.precision : bt(e3, 1, Xe), r2 = Math.ceil(e3 / 7), this.crypto) if (crypto.getRandomValues) for (t3 = crypto.getRandomValues(new Uint32Array(r2)); o2 < r2; ) (i2 = t3[o2]) >= 429e7 ? t3[o2] = crypto.getRandomValues(new Uint32Array(1))[0] : s2[o2++] = i2 % 1e7;
      else {
        if (!crypto.randomBytes) throw Error(at);
        for (t3 = crypto.randomBytes(r2 *= 4); o2 < r2; ) (i2 = t3[o2] + (t3[o2 + 1] << 8) + (t3[o2 + 2] << 16) + ((127 & t3[o2 + 3]) << 24)) >= 214e7 ? crypto.randomBytes(4).copy(t3, o2) : (s2.push(i2 % 1e7), o2 += 4);
        o2 = r2 / 4;
      }
      else for (; o2 < r2; ) s2[o2++] = 1e7 * Math.random() | 0;
      for (e3 %= 7, (r2 = s2[--o2]) && e3 && (i2 = ct(10, 7 - e3), s2[o2] = (r2 / i2 | 0) * i2); 0 === s2[o2]; o2--) s2.pop();
      if (o2 < 0) n2 = 0, s2 = [0];
      else {
        for (n2 = -1; 0 === s2[0]; n2 -= 7) s2.shift();
        for (r2 = 1, i2 = s2[0]; i2 >= 10; i2 /= 10) r2++;
        r2 < 7 && (n2 -= 7 - r2);
      }
      return a2.e = n2, a2.d = s2, a2;
    }
    function wn(e3) {
      return Et(e3 = new this(e3), e3.e + 1, this.rounding);
    }
    function vn(e3) {
      return (e3 = new this(e3)).d ? e3.d[0] ? e3.s : 0 * e3.s : e3.s || NaN;
    }
    function Nn(e3) {
      return new this(e3).sin();
    }
    function En(e3) {
      return new this(e3).sinh();
    }
    function An(e3) {
      return new this(e3).sqrt();
    }
    function Sn(e3, t3) {
      return new this(e3).sub(t3);
    }
    function Mn() {
      var e3 = 0, t3 = arguments, n2 = new this(t3[e3]);
      for (nt = false; n2.s && ++e3 < t3.length; ) n2 = n2.plus(t3[e3]);
      return nt = true, Et(n2, this.precision, this.rounding);
    }
    function Cn(e3) {
      return new this(e3).tan();
    }
    function Tn(e3) {
      return new this(e3).tanh();
    }
    function Bn(e3) {
      return Et(e3 = new this(e3), e3.e + 1, 1);
    }
    yt[Symbol.for("nodejs.util.inspect.custom")] = yt.toString, yt[Symbol.toStringTag] = "Decimal";
    var Fn = yt.constructor = function e3(t3) {
      var n2, r2, i2;
      function o2(e4) {
        var t4, n3, r3, i3 = this;
        if (!(i3 instanceof o2)) return new o2(e4);
        if (i3.constructor = o2, cn(e4)) return i3.s = e4.s, void (nt ? !e4.d || e4.e > o2.maxE ? (i3.e = NaN, i3.d = null) : e4.e < o2.minE ? (i3.e = 0, i3.d = [0]) : (i3.e = e4.e, i3.d = e4.d.slice()) : (i3.e = e4.e, i3.d = e4.d ? e4.d.slice() : e4.d));
        if ("number" == (r3 = typeof e4)) {
          if (0 === e4) return i3.s = 1 / e4 < 0 ? -1 : 1, i3.e = 0, void (i3.d = [0]);
          if (e4 < 0 ? (e4 = -e4, i3.s = -1) : i3.s = 1, e4 === ~~e4 && e4 < 1e7) {
            for (t4 = 0, n3 = e4; n3 >= 10; n3 /= 10) t4++;
            return void (nt ? t4 > o2.maxE ? (i3.e = NaN, i3.d = null) : t4 < o2.minE ? (i3.e = 0, i3.d = [0]) : (i3.e = t4, i3.d = [e4]) : (i3.e = t4, i3.d = [e4]));
          }
          return 0 * e4 != 0 ? (e4 || (i3.s = NaN), i3.e = NaN, void (i3.d = null)) : qt(i3, e4.toString());
        }
        if ("string" === r3) return 45 === (n3 = e4.charCodeAt(0)) ? (e4 = e4.slice(1), i3.s = -1) : (43 === n3 && (e4 = e4.slice(1)), i3.s = 1), mt.test(e4) ? qt(i3, e4) : kt(i3, e4);
        if ("bigint" === r3) return e4 < 0 ? (e4 = -e4, i3.s = -1) : i3.s = 1, qt(i3, e4.toString());
        throw Error(it + e4);
      }
      if (o2.prototype = yt, o2.ROUND_UP = 0, o2.ROUND_DOWN = 1, o2.ROUND_CEIL = 2, o2.ROUND_FLOOR = 3, o2.ROUND_HALF_UP = 4, o2.ROUND_HALF_DOWN = 5, o2.ROUND_HALF_EVEN = 6, o2.ROUND_HALF_CEIL = 7, o2.ROUND_HALF_FLOOR = 8, o2.EUCLID = 9, o2.config = o2.set = tn, o2.clone = e3, o2.isDecimal = cn, o2.abs = $t, o2.acos = Ht, o2.acosh = Gt, o2.add = Zt, o2.asin = Vt, o2.asinh = Wt, o2.atan = Yt, o2.atanh = Jt, o2.atan2 = Xt, o2.cbrt = Qt, o2.ceil = Kt, o2.clamp = en, o2.cos = nn, o2.cosh = rn, o2.div = on, o2.exp = an, o2.floor = sn, o2.hypot = un, o2.ln = ln, o2.log = fn, o2.log10 = mn, o2.log2 = pn, o2.max = dn, o2.min = hn, o2.mod = gn, o2.mul = yn, o2.pow = xn, o2.random = bn, o2.round = wn, o2.sign = vn, o2.sin = Nn, o2.sinh = En, o2.sqrt = An, o2.sub = Sn, o2.sum = Mn, o2.tan = Cn, o2.tanh = Tn, o2.trunc = Bn, void 0 === t3 && (t3 = {}), t3 && true !== t3.defaults) for (i2 = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], n2 = 0; n2 < i2.length; ) t3.hasOwnProperty(r2 = i2[n2++]) || (t3[r2] = this[r2]);
      return o2.config(t3), o2;
    }(tt);
    Ke = new Fn(Ke), et = new Fn(et);
    const Dn = Fn, On = de("BigNumber", ["?on", "config"], (e3) => {
      let { on: t3, config: n2 } = e3;
      const r2 = Dn.clone({ precision: n2.precision, modulo: Dn.EUCLID });
      return r2.prototype = Object.create(r2.prototype), r2.prototype.type = "BigNumber", r2.prototype.isBigNumber = true, r2.prototype.toJSON = function() {
        return { mathjs: "BigNumber", value: this.toString() };
      }, r2.fromJSON = function(e4) {
        return new r2(e4.value);
      }, t3 && t3("config", function(e4, t4) {
        e4.precision !== t4.precision && r2.config({ precision: e4.precision });
      }), r2;
    }, { isClass: true }), _n = Math.cosh || function(e3) {
      return Math.abs(e3) < 1e-9 ? 1 - e3 : 0.5 * (Math.exp(e3) + Math.exp(-e3));
    }, zn = Math.sinh || function(e3) {
      return Math.abs(e3) < 1e-9 ? e3 : 0.5 * (Math.exp(e3) - Math.exp(-e3));
    }, In = function(e3, t3) {
      return (e3 = Math.abs(e3)) < (t3 = Math.abs(t3)) && ([e3, t3] = [t3, e3]), e3 < 1e8 ? Math.sqrt(e3 * e3 + t3 * t3) : (t3 /= e3, e3 * Math.sqrt(1 + t3 * t3));
    }, qn = function() {
      throw SyntaxError("Invalid Param");
    };
    function kn(e3, t3) {
      const n2 = Math.abs(e3), r2 = Math.abs(t3);
      return 0 === e3 ? Math.log(r2) : 0 === t3 ? Math.log(n2) : n2 < 3e3 && r2 < 3e3 ? 0.5 * Math.log(e3 * e3 + t3 * t3) : (e3 *= 0.5, t3 *= 0.5, 0.5 * Math.log(e3 * e3 + t3 * t3) + Math.LN2);
    }
    const Rn = { re: 0, im: 0 }, Pn = function(e3, t3) {
      const n2 = Rn;
      if (null == e3) n2.re = n2.im = 0;
      else if (void 0 !== t3) n2.re = e3, n2.im = t3;
      else switch (typeof e3) {
        case "object":
          if ("im" in e3 && "re" in e3) n2.re = e3.re, n2.im = e3.im;
          else if ("abs" in e3 && "arg" in e3) {
            if (!isFinite(e3.abs) && isFinite(e3.arg)) return Un.INFINITY;
            n2.re = e3.abs * Math.cos(e3.arg), n2.im = e3.abs * Math.sin(e3.arg);
          } else if ("r" in e3 && "phi" in e3) {
            if (!isFinite(e3.r) && isFinite(e3.phi)) return Un.INFINITY;
            n2.re = e3.r * Math.cos(e3.phi), n2.im = e3.r * Math.sin(e3.phi);
          } else 2 === e3.length ? (n2.re = e3[0], n2.im = e3[1]) : qn();
          break;
        case "string":
          n2.im = n2.re = 0;
          const t4 = e3.replace(/_/g, "").match(/\d+\.?\d*e[+-]?\d+|\d+\.?\d*|\.\d+|./g);
          let r2 = 1, i2 = 0;
          null === t4 && qn();
          for (let e4 = 0; e4 < t4.length; e4++) {
            const o2 = t4[e4];
            " " === o2 || "	" === o2 || "\n" === o2 || ("+" === o2 ? r2++ : "-" === o2 ? i2++ : "i" === o2 || "I" === o2 ? (r2 + i2 === 0 && qn(), " " === t4[e4 + 1] || isNaN(t4[e4 + 1]) ? n2.im += parseFloat((i2 % 2 ? "-" : "") + "1") : (n2.im += parseFloat((i2 % 2 ? "-" : "") + t4[e4 + 1]), e4++), r2 = i2 = 0) : ((r2 + i2 === 0 || isNaN(o2)) && qn(), "i" === t4[e4 + 1] || "I" === t4[e4 + 1] ? (n2.im += parseFloat((i2 % 2 ? "-" : "") + o2), e4++) : n2.re += parseFloat((i2 % 2 ? "-" : "") + o2), r2 = i2 = 0));
          }
          r2 + i2 > 0 && qn();
          break;
        case "number":
          n2.im = 0, n2.re = e3;
          break;
        default:
          qn();
      }
      return isNaN(n2.re) || isNaN(n2.im), n2;
    };
    function Un(e3, t3) {
      if (!(this instanceof Un)) return new Un(e3, t3);
      const n2 = Pn(e3, t3);
      this.re = n2.re, this.im = n2.im;
    }
    Un.prototype = { re: 0, im: 0, sign: function() {
      const e3 = In(this.re, this.im);
      return new Un(this.re / e3, this.im / e3);
    }, add: function(e3, t3) {
      const n2 = Pn(e3, t3), r2 = this.isInfinite(), i2 = !(isFinite(n2.re) && isFinite(n2.im));
      return r2 || i2 ? r2 && i2 ? Un.NAN : Un.INFINITY : new Un(this.re + n2.re, this.im + n2.im);
    }, sub: function(e3, t3) {
      const n2 = Pn(e3, t3), r2 = this.isInfinite(), i2 = !(isFinite(n2.re) && isFinite(n2.im));
      return r2 || i2 ? r2 && i2 ? Un.NAN : Un.INFINITY : new Un(this.re - n2.re, this.im - n2.im);
    }, mul: function(e3, t3) {
      const n2 = Pn(e3, t3), r2 = this.isInfinite(), i2 = !(isFinite(n2.re) && isFinite(n2.im)), o2 = 0 === this.re && 0 === this.im, a2 = 0 === n2.re && 0 === n2.im;
      return r2 && a2 || i2 && o2 ? Un.NAN : r2 || i2 ? Un.INFINITY : 0 === n2.im && 0 === this.im ? new Un(this.re * n2.re, 0) : new Un(this.re * n2.re - this.im * n2.im, this.re * n2.im + this.im * n2.re);
    }, div: function(e3, t3) {
      const n2 = Pn(e3, t3), r2 = this.isInfinite(), i2 = !(isFinite(n2.re) && isFinite(n2.im)), o2 = 0 === this.re && 0 === this.im, a2 = 0 === n2.re && 0 === n2.im;
      if (o2 && a2 || r2 && i2) return Un.NAN;
      if (a2 || r2) return Un.INFINITY;
      if (o2 || i2) return Un.ZERO;
      if (0 === n2.im) return new Un(this.re / n2.re, this.im / n2.re);
      if (Math.abs(n2.re) < Math.abs(n2.im)) {
        const e4 = n2.re / n2.im, t4 = n2.re * e4 + n2.im;
        return new Un((this.re * e4 + this.im) / t4, (this.im * e4 - this.re) / t4);
      }
      {
        const e4 = n2.im / n2.re, t4 = n2.im * e4 + n2.re;
        return new Un((this.re + this.im * e4) / t4, (this.im - this.re * e4) / t4);
      }
    }, pow: function(e3, t3) {
      const n2 = Pn(e3, t3), r2 = 0 === this.re && 0 === this.im;
      if (0 === n2.re && 0 === n2.im) return Un.ONE;
      if (0 === n2.im) {
        if (0 === this.im && this.re > 0) return new Un(Math.pow(this.re, n2.re), 0);
        if (0 === this.re) switch ((n2.re % 4 + 4) % 4) {
          case 0:
            return new Un(Math.pow(this.im, n2.re), 0);
          case 1:
            return new Un(0, Math.pow(this.im, n2.re));
          case 2:
            return new Un(-Math.pow(this.im, n2.re), 0);
          case 3:
            return new Un(0, -Math.pow(this.im, n2.re));
        }
      }
      if (r2 && n2.re > 0) return Un.ZERO;
      const i2 = Math.atan2(this.im, this.re), o2 = kn(this.re, this.im);
      let a2 = Math.exp(n2.re * o2 - n2.im * i2), s2 = n2.im * o2 + n2.re * i2;
      return new Un(a2 * Math.cos(s2), a2 * Math.sin(s2));
    }, sqrt: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === t3) return e3 >= 0 ? new Un(Math.sqrt(e3), 0) : new Un(0, Math.sqrt(-e3));
      const n2 = In(e3, t3);
      let r2 = Math.sqrt(0.5 * (n2 + Math.abs(e3))), i2 = Math.abs(t3) / (2 * r2);
      return e3 >= 0 ? new Un(r2, t3 < 0 ? -i2 : i2) : new Un(i2, t3 < 0 ? -r2 : r2);
    }, exp: function() {
      const e3 = Math.exp(this.re);
      return 0 === this.im ? new Un(e3, 0) : new Un(e3 * Math.cos(this.im), e3 * Math.sin(this.im));
    }, expm1: function() {
      const e3 = this.re, t3 = this.im;
      return new Un(Math.expm1(e3) * Math.cos(t3) + function(e4) {
        const t4 = Math.PI / 4;
        if (-t4 > e4 || e4 > t4) return Math.cos(e4) - 1;
        const n2 = e4 * e4;
        return n2 * (n2 * (n2 * (n2 * (n2 * (n2 * (n2 * (n2 / 20922789888e3 - 1 / 87178291200) + 1 / 479001600) - 1 / 3628800) + 1 / 40320) - 1 / 720) + 1 / 24) - 0.5);
      }(t3), Math.exp(e3) * Math.sin(t3));
    }, log: function() {
      const e3 = this.re, t3 = this.im;
      return 0 === t3 && e3 > 0 ? new Un(Math.log(e3), 0) : new Un(kn(e3, t3), Math.atan2(t3, e3));
    }, abs: function() {
      return In(this.re, this.im);
    }, arg: function() {
      return Math.atan2(this.im, this.re);
    }, sin: function() {
      const e3 = this.re, t3 = this.im;
      return new Un(Math.sin(e3) * _n(t3), Math.cos(e3) * zn(t3));
    }, cos: function() {
      const e3 = this.re, t3 = this.im;
      return new Un(Math.cos(e3) * _n(t3), -Math.sin(e3) * zn(t3));
    }, tan: function() {
      const e3 = 2 * this.re, t3 = 2 * this.im, n2 = Math.cos(e3) + _n(t3);
      return new Un(Math.sin(e3) / n2, zn(t3) / n2);
    }, cot: function() {
      const e3 = 2 * this.re, t3 = 2 * this.im, n2 = Math.cos(e3) - _n(t3);
      return new Un(-Math.sin(e3) / n2, zn(t3) / n2);
    }, sec: function() {
      const e3 = this.re, t3 = this.im, n2 = 0.5 * _n(2 * t3) + 0.5 * Math.cos(2 * e3);
      return new Un(Math.cos(e3) * _n(t3) / n2, Math.sin(e3) * zn(t3) / n2);
    }, csc: function() {
      const e3 = this.re, t3 = this.im, n2 = 0.5 * _n(2 * t3) - 0.5 * Math.cos(2 * e3);
      return new Un(Math.sin(e3) * _n(t3) / n2, -Math.cos(e3) * zn(t3) / n2);
    }, asin: function() {
      const e3 = this.re, t3 = this.im, n2 = new Un(t3 * t3 - e3 * e3 + 1, -2 * e3 * t3).sqrt(), r2 = new Un(n2.re - t3, n2.im + e3).log();
      return new Un(r2.im, -r2.re);
    }, acos: function() {
      const e3 = this.re, t3 = this.im, n2 = new Un(t3 * t3 - e3 * e3 + 1, -2 * e3 * t3).sqrt(), r2 = new Un(n2.re - t3, n2.im + e3).log();
      return new Un(Math.PI / 2 - r2.im, r2.re);
    }, atan: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === e3) {
        if (1 === t3) return new Un(0, 1 / 0);
        if (-1 === t3) return new Un(0, -1 / 0);
      }
      const n2 = e3 * e3 + (1 - t3) * (1 - t3), r2 = new Un((1 - t3 * t3 - e3 * e3) / n2, -2 * e3 / n2).log();
      return new Un(-0.5 * r2.im, 0.5 * r2.re);
    }, acot: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === t3) return new Un(Math.atan2(1, e3), 0);
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).atan() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).atan();
    }, asec: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === e3 && 0 === t3) return new Un(0, 1 / 0);
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).acos() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).acos();
    }, acsc: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === e3 && 0 === t3) return new Un(Math.PI / 2, 1 / 0);
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).asin() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).asin();
    }, sinh: function() {
      const e3 = this.re, t3 = this.im;
      return new Un(zn(e3) * Math.cos(t3), _n(e3) * Math.sin(t3));
    }, cosh: function() {
      const e3 = this.re, t3 = this.im;
      return new Un(_n(e3) * Math.cos(t3), zn(e3) * Math.sin(t3));
    }, tanh: function() {
      const e3 = 2 * this.re, t3 = 2 * this.im, n2 = _n(e3) + Math.cos(t3);
      return new Un(zn(e3) / n2, Math.sin(t3) / n2);
    }, coth: function() {
      const e3 = 2 * this.re, t3 = 2 * this.im, n2 = _n(e3) - Math.cos(t3);
      return new Un(zn(e3) / n2, -Math.sin(t3) / n2);
    }, csch: function() {
      const e3 = this.re, t3 = this.im, n2 = Math.cos(2 * t3) - _n(2 * e3);
      return new Un(-2 * zn(e3) * Math.cos(t3) / n2, 2 * _n(e3) * Math.sin(t3) / n2);
    }, sech: function() {
      const e3 = this.re, t3 = this.im, n2 = Math.cos(2 * t3) + _n(2 * e3);
      return new Un(2 * _n(e3) * Math.cos(t3) / n2, -2 * zn(e3) * Math.sin(t3) / n2);
    }, asinh: function() {
      let e3 = this.im;
      this.im = -this.re, this.re = e3;
      const t3 = this.asin();
      return this.re = -this.im, this.im = e3, e3 = t3.re, t3.re = -t3.im, t3.im = e3, t3;
    }, acosh: function() {
      const e3 = this.acos();
      if (e3.im <= 0) {
        const t3 = e3.re;
        e3.re = -e3.im, e3.im = t3;
      } else {
        const t3 = e3.im;
        e3.im = -e3.re, e3.re = t3;
      }
      return e3;
    }, atanh: function() {
      const e3 = this.re, t3 = this.im, n2 = e3 > 1 && 0 === t3, r2 = 1 - e3, i2 = 1 + e3, o2 = r2 * r2 + t3 * t3, a2 = 0 !== o2 ? new Un((i2 * r2 - t3 * t3) / o2, (t3 * r2 + i2 * t3) / o2) : new Un(-1 !== e3 ? e3 / 0 : 0, 0 !== t3 ? t3 / 0 : 0), s2 = a2.re;
      return a2.re = kn(a2.re, a2.im) / 2, a2.im = Math.atan2(a2.im, s2) / 2, n2 && (a2.im = -a2.im), a2;
    }, acoth: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === e3 && 0 === t3) return new Un(0, Math.PI / 2);
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).atanh() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).atanh();
    }, acsch: function() {
      const e3 = this.re, t3 = this.im;
      if (0 === t3) return new Un(0 !== e3 ? Math.log(e3 + Math.sqrt(e3 * e3 + 1)) : 1 / 0, 0);
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).asinh() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).asinh();
    }, asech: function() {
      const e3 = this.re, t3 = this.im;
      if (this.isZero()) return Un.INFINITY;
      const n2 = e3 * e3 + t3 * t3;
      return 0 !== n2 ? new Un(e3 / n2, -t3 / n2).acosh() : new Un(0 !== e3 ? e3 / 0 : 0, 0 !== t3 ? -t3 / 0 : 0).acosh();
    }, inverse: function() {
      if (this.isZero()) return Un.INFINITY;
      if (this.isInfinite()) return Un.ZERO;
      const e3 = this.re, t3 = this.im, n2 = e3 * e3 + t3 * t3;
      return new Un(e3 / n2, -t3 / n2);
    }, conjugate: function() {
      return new Un(this.re, -this.im);
    }, neg: function() {
      return new Un(-this.re, -this.im);
    }, ceil: function(e3) {
      return e3 = Math.pow(10, e3 || 0), new Un(Math.ceil(this.re * e3) / e3, Math.ceil(this.im * e3) / e3);
    }, floor: function(e3) {
      return e3 = Math.pow(10, e3 || 0), new Un(Math.floor(this.re * e3) / e3, Math.floor(this.im * e3) / e3);
    }, round: function(e3) {
      return e3 = Math.pow(10, e3 || 0), new Un(Math.round(this.re * e3) / e3, Math.round(this.im * e3) / e3);
    }, equals: function(e3, t3) {
      const n2 = Pn(e3, t3);
      return Math.abs(n2.re - this.re) <= Un.EPSILON && Math.abs(n2.im - this.im) <= Un.EPSILON;
    }, clone: function() {
      return new Un(this.re, this.im);
    }, toString: function() {
      let e3 = this.re, t3 = this.im, n2 = "";
      return this.isNaN() ? "NaN" : this.isInfinite() ? "Infinity" : (Math.abs(e3) < Un.EPSILON && (e3 = 0), Math.abs(t3) < Un.EPSILON && (t3 = 0), 0 === t3 ? n2 + e3 : (0 !== e3 ? (n2 += e3, n2 += " ", t3 < 0 ? (t3 = -t3, n2 += "-") : n2 += "+", n2 += " ") : t3 < 0 && (t3 = -t3, n2 += "-"), 1 !== t3 && (n2 += t3), n2 + "i"));
    }, toVector: function() {
      return [this.re, this.im];
    }, valueOf: function() {
      return 0 === this.im ? this.re : null;
    }, isNaN: function() {
      return isNaN(this.re) || isNaN(this.im);
    }, isZero: function() {
      return 0 === this.im && 0 === this.re;
    }, isFinite: function() {
      return isFinite(this.re) && isFinite(this.im);
    }, isInfinite: function() {
      return !this.isFinite();
    } }, Un.ZERO = new Un(0, 0), Un.ONE = new Un(1, 0), Un.I = new Un(0, 1), Un.PI = new Un(Math.PI, 0), Un.E = new Un(Math.E, 0), Un.INFINITY = new Un(1 / 0, 1 / 0), Un.NAN = new Un(NaN, NaN), Un.EPSILON = 1e-15;
    const jn = de("Complex", [], () => (Object.defineProperty(Un, "name", { value: "Complex" }), Un.prototype.constructor = Un, Un.prototype.type = "Complex", Un.prototype.isComplex = true, Un.prototype.toJSON = function() {
      return { mathjs: "Complex", re: this.re, im: this.im };
    }, Un.prototype.toPolar = function() {
      return { r: this.abs(), phi: this.arg() };
    }, Un.prototype.format = function(e3) {
      let t3 = "", n2 = this.im, r2 = this.re;
      const i2 = Me(this.re, e3), o2 = Me(this.im, e3), a2 = h(e3) ? e3 : e3 ? e3.precision : null;
      if (null !== a2) {
        const e4 = Math.pow(10, -a2);
        Math.abs(r2 / n2) < e4 && (r2 = 0), Math.abs(n2 / r2) < e4 && (n2 = 0);
      }
      return t3 = 0 === n2 ? i2 : 0 === r2 ? 1 === n2 ? "i" : -1 === n2 ? "-i" : o2 + "i" : n2 < 0 ? -1 === n2 ? i2 + " - i" : i2 + " - " + o2.substring(1) + "i" : 1 === n2 ? i2 + " + i" : i2 + " + " + o2 + "i", t3;
    }, Un.fromPolar = function(e3) {
      switch (arguments.length) {
        case 1: {
          const e4 = arguments[0];
          if ("object" == typeof e4) return Un(e4);
          throw new TypeError("Input has to be an object with r and phi keys.");
        }
        case 2: {
          const e4 = arguments[0];
          let t3 = arguments[1];
          if (h(e4)) {
            if (w(t3) && t3.hasBase("ANGLE") && (t3 = t3.toNumber("rad")), h(t3)) return new Un({ r: e4, phi: t3 });
            throw new TypeError("Phi is not a number nor an angle unit.");
          }
          throw new TypeError("Radius r is not a number.");
        }
        default:
          throw new SyntaxError("Wrong number of arguments in function fromPolar");
      }
    }, Un.prototype.valueOf = Un.prototype.toString, Un.fromJSON = function(e3) {
      return new Un(e3);
    }, Un.compare = function(e3, t3) {
      return e3.re > t3.re ? 1 : e3.re < t3.re ? -1 : e3.im > t3.im ? 1 : e3.im < t3.im ? -1 : 0;
    }, Un), { isClass: true });
    "undefined" == typeof BigInt && (BigInt = function(e3) {
      if (isNaN(e3)) throw new Error("");
      return e3;
    });
    const Ln = BigInt(0), $n = BigInt(1), Hn = BigInt(2), Gn = BigInt(5), Zn = BigInt(10), Vn = { s: $n, n: Ln, d: $n };
    function Wn(e3, t3) {
      try {
        e3 = BigInt(e3);
      } catch (e4) {
        throw nr();
      }
      return e3 * t3;
    }
    function Yn(e3) {
      return "bigint" == typeof e3 ? e3 : Math.floor(e3);
    }
    function Jn(e3, t3) {
      if (t3 === Ln) throw tr();
      const n2 = Object.create(er.prototype);
      n2.s = e3 < Ln ? -$n : $n;
      const r2 = Kn(e3 = e3 < Ln ? -e3 : e3, t3);
      return n2.n = e3 / r2, n2.d = t3 / r2, n2;
    }
    function Xn(e3) {
      const t3 = {};
      let n2 = e3, r2 = Hn, i2 = Gn - $n;
      for (; i2 <= n2; ) {
        for (; n2 % r2 === Ln; ) n2 /= r2, t3[r2] = (t3[r2] || Ln) + $n;
        i2 += $n + Hn * r2++;
      }
      return n2 !== e3 ? n2 > 1 && (t3[n2] = (t3[n2] || Ln) + $n) : t3[e3] = (t3[e3] || Ln) + $n, t3;
    }
    const Qn = function(e3, t3) {
      let n2 = Ln, r2 = $n, i2 = $n;
      if (null == e3) ;
      else if (void 0 !== t3) {
        if ("bigint" == typeof e3) n2 = e3;
        else {
          if (isNaN(e3)) throw nr();
          if (e3 % 1 != 0) throw rr();
          n2 = BigInt(e3);
        }
        if ("bigint" == typeof t3) r2 = t3;
        else {
          if (isNaN(t3)) throw nr();
          if (t3 % 1 != 0) throw rr();
          r2 = BigInt(t3);
        }
        i2 = n2 * r2;
      } else if ("object" == typeof e3) {
        if ("d" in e3 && "n" in e3) n2 = BigInt(e3.n), r2 = BigInt(e3.d), "s" in e3 && (n2 *= BigInt(e3.s));
        else if (0 in e3) n2 = BigInt(e3[0]), 1 in e3 && (r2 = BigInt(e3[1]));
        else {
          if ("bigint" != typeof e3) throw nr();
          n2 = e3;
        }
        i2 = n2 * r2;
      } else if ("number" == typeof e3) {
        if (isNaN(e3)) throw nr();
        if (e3 < 0 && (i2 = -$n, e3 = -e3), e3 % 1 == 0) n2 = BigInt(e3);
        else {
          let t4 = 1, i3 = 0, o2 = 1, a2 = 1, s2 = 1, u2 = 1e7;
          for (e3 >= 1 && (t4 = 10 ** Math.floor(1 + Math.log10(e3)), e3 /= t4); o2 <= u2 && s2 <= u2; ) {
            let t5 = (i3 + a2) / (o2 + s2);
            if (e3 === t5) {
              o2 + s2 <= u2 ? (n2 = i3 + a2, r2 = o2 + s2) : s2 > o2 ? (n2 = a2, r2 = s2) : (n2 = i3, r2 = o2);
              break;
            }
            e3 > t5 ? (i3 += a2, o2 += s2) : (a2 += i3, s2 += o2), o2 > u2 ? (n2 = a2, r2 = s2) : (n2 = i3, r2 = o2);
          }
          n2 = BigInt(n2) * BigInt(t4), r2 = BigInt(r2);
        }
      } else if ("string" == typeof e3) {
        let t4 = 0, o2 = Ln, a2 = Ln, s2 = Ln, u2 = $n, c2 = $n, l2 = e3.replace(/_/g, "").match(/\d+|./g);
        if (null === l2) throw nr();
        if ("-" === l2[t4] ? (i2 = -$n, t4++) : "+" === l2[t4] && t4++, l2.length === t4 + 1 ? a2 = Wn(l2[t4++], i2) : "." === l2[t4 + 1] || "." === l2[t4] ? ("." !== l2[t4] && (o2 = Wn(l2[t4++], i2)), t4++, (t4 + 1 === l2.length || "(" === l2[t4 + 1] && ")" === l2[t4 + 3] || "'" === l2[t4 + 1] && "'" === l2[t4 + 3]) && (a2 = Wn(l2[t4], i2), u2 = Zn ** BigInt(l2[t4].length), t4++), ("(" === l2[t4] && ")" === l2[t4 + 2] || "'" === l2[t4] && "'" === l2[t4 + 2]) && (s2 = Wn(l2[t4 + 1], i2), c2 = Zn ** BigInt(l2[t4 + 1].length) - $n, t4 += 3)) : "/" === l2[t4 + 1] || ":" === l2[t4 + 1] ? (a2 = Wn(l2[t4], i2), u2 = Wn(l2[t4 + 2], $n), t4 += 3) : "/" === l2[t4 + 3] && " " === l2[t4 + 1] && (o2 = Wn(l2[t4], i2), a2 = Wn(l2[t4 + 2], i2), u2 = Wn(l2[t4 + 4], $n), t4 += 5), !(l2.length <= t4)) throw nr();
        r2 = u2 * c2, i2 = n2 = s2 + r2 * o2 + c2 * a2;
      } else {
        if ("bigint" != typeof e3) throw nr();
        n2 = e3, i2 = e3, r2 = $n;
      }
      if (r2 === Ln) throw tr();
      Vn.s = i2 < Ln ? -$n : $n, Vn.n = n2 < Ln ? -n2 : n2, Vn.d = r2 < Ln ? -r2 : r2;
    };
    function Kn(e3, t3) {
      if (!e3) return t3;
      if (!t3) return e3;
      for (; ; ) {
        if (!(e3 %= t3)) return t3;
        if (!(t3 %= e3)) return e3;
      }
    }
    function er(e3, t3) {
      if (Qn(e3, t3), !(this instanceof er)) return Jn(Vn.s * Vn.n, Vn.d);
      e3 = Kn(Vn.d, Vn.n), this.s = Vn.s, this.n = Vn.n / e3, this.d = Vn.d / e3;
    }
    var tr = function() {
      return new Error("Division by Zero");
    }, nr = function() {
      return new Error("Invalid argument");
    }, rr = function() {
      return new Error("Parameters must be integer");
    };
    er.prototype = { s: $n, n: Ln, d: $n, abs: function() {
      return Jn(this.n, this.d);
    }, neg: function() {
      return Jn(-this.s * this.n, this.d);
    }, add: function(e3, t3) {
      return Qn(e3, t3), Jn(this.s * this.n * Vn.d + Vn.s * this.d * Vn.n, this.d * Vn.d);
    }, sub: function(e3, t3) {
      return Qn(e3, t3), Jn(this.s * this.n * Vn.d - Vn.s * this.d * Vn.n, this.d * Vn.d);
    }, mul: function(e3, t3) {
      return Qn(e3, t3), Jn(this.s * Vn.s * this.n * Vn.n, this.d * Vn.d);
    }, div: function(e3, t3) {
      return Qn(e3, t3), Jn(this.s * Vn.s * this.n * Vn.d, this.d * Vn.n);
    }, clone: function() {
      return Jn(this.s * this.n, this.d);
    }, mod: function(e3, t3) {
      if (void 0 === e3) return Jn(this.s * this.n % this.d, $n);
      if (Qn(e3, t3), Ln === Vn.n * this.d) throw tr();
      return Jn(this.s * (Vn.d * this.n) % (Vn.n * this.d), Vn.d * this.d);
    }, gcd: function(e3, t3) {
      return Qn(e3, t3), Jn(Kn(Vn.n, this.n) * Kn(Vn.d, this.d), Vn.d * this.d);
    }, lcm: function(e3, t3) {
      return Qn(e3, t3), Vn.n === Ln && this.n === Ln ? Jn(Ln, $n) : Jn(Vn.n * this.n, Kn(Vn.n, this.n) * Kn(Vn.d, this.d));
    }, inverse: function() {
      return Jn(this.s * this.d, this.n);
    }, pow: function(e3, t3) {
      if (Qn(e3, t3), Vn.d === $n) return Vn.s < Ln ? Jn((this.s * this.d) ** Vn.n, this.n ** Vn.n) : Jn((this.s * this.n) ** Vn.n, this.d ** Vn.n);
      if (this.s < Ln) return null;
      let n2 = Xn(this.n), r2 = Xn(this.d), i2 = $n, o2 = $n;
      for (let e4 in n2) if ("1" !== e4) {
        if ("0" === e4) {
          i2 = Ln;
          break;
        }
        if (n2[e4] *= Vn.n, n2[e4] % Vn.d !== Ln) return null;
        n2[e4] /= Vn.d, i2 *= BigInt(e4) ** n2[e4];
      }
      for (let e4 in r2) if ("1" !== e4) {
        if (r2[e4] *= Vn.n, r2[e4] % Vn.d !== Ln) return null;
        r2[e4] /= Vn.d, o2 *= BigInt(e4) ** r2[e4];
      }
      return Vn.s < Ln ? Jn(o2, i2) : Jn(i2, o2);
    }, log: function(e3, t3) {
      if (Qn(e3, t3), this.s <= Ln || Vn.s <= Ln) return null;
      const n2 = {}, r2 = Xn(Vn.n), i2 = Xn(Vn.d), o2 = Xn(this.n), a2 = Xn(this.d);
      for (const e4 in i2) r2[e4] = (r2[e4] || Ln) - i2[e4];
      for (const e4 in a2) o2[e4] = (o2[e4] || Ln) - a2[e4];
      for (const e4 in r2) "1" !== e4 && (n2[e4] = true);
      for (const e4 in o2) "1" !== e4 && (n2[e4] = true);
      let s2 = null, u2 = null;
      for (const e4 in n2) {
        const t4 = r2[e4] || Ln, n3 = o2[e4] || Ln;
        if (t4 === Ln) {
          if (n3 !== Ln) return null;
          continue;
        }
        let i3 = n3, a3 = t4;
        const c2 = Kn(i3, a3);
        if (i3 /= c2, a3 /= c2, null === s2 && null === u2) s2 = i3, u2 = a3;
        else if (i3 * u2 !== s2 * a3) return null;
      }
      return null !== s2 && null !== u2 ? Jn(s2, u2) : null;
    }, equals: function(e3, t3) {
      return Qn(e3, t3), this.s * this.n * Vn.d === Vn.s * Vn.n * this.d;
    }, lt: function(e3, t3) {
      return Qn(e3, t3), this.s * this.n * Vn.d < Vn.s * Vn.n * this.d;
    }, lte: function(e3, t3) {
      return Qn(e3, t3), this.s * this.n * Vn.d <= Vn.s * Vn.n * this.d;
    }, gt: function(e3, t3) {
      return Qn(e3, t3), this.s * this.n * Vn.d > Vn.s * Vn.n * this.d;
    }, gte: function(e3, t3) {
      return Qn(e3, t3), this.s * this.n * Vn.d >= Vn.s * Vn.n * this.d;
    }, compare: function(e3, t3) {
      Qn(e3, t3);
      let n2 = this.s * this.n * Vn.d - Vn.s * Vn.n * this.d;
      return (Ln < n2) - (n2 < Ln);
    }, ceil: function(e3) {
      return e3 = Zn ** BigInt(e3 || 0), Jn(Yn(this.s * e3 * this.n / this.d) + (e3 * this.n % this.d > Ln && this.s >= Ln ? $n : Ln), e3);
    }, floor: function(e3) {
      return e3 = Zn ** BigInt(e3 || 0), Jn(Yn(this.s * e3 * this.n / this.d) - (e3 * this.n % this.d > Ln && this.s < Ln ? $n : Ln), e3);
    }, round: function(e3) {
      return e3 = Zn ** BigInt(e3 || 0), Jn(Yn(this.s * e3 * this.n / this.d) + this.s * ((this.s >= Ln ? $n : Ln) + Hn * (e3 * this.n % this.d) > this.d ? $n : Ln), e3);
    }, roundTo: function(e3, t3) {
      Qn(e3, t3);
      const n2 = this.n * Vn.d, r2 = this.d * Vn.n, i2 = n2 % r2;
      let o2 = Yn(n2 / r2);
      return i2 + i2 >= r2 && o2++, Jn(this.s * o2 * Vn.n, Vn.d);
    }, divisible: function(e3, t3) {
      return Qn(e3, t3), !(!(Vn.n * this.d) || this.n * Vn.d % (Vn.n * this.d));
    }, valueOf: function() {
      return Number(this.s * this.n) / Number(this.d);
    }, toString: function(e3) {
      let t3 = this.n, n2 = this.d;
      e3 = e3 || 15;
      let r2 = function(e4, t4) {
        for (; t4 % Hn === Ln; t4 /= Hn) ;
        for (; t4 % Gn === Ln; t4 /= Gn) ;
        if (t4 === $n) return Ln;
        let n3 = Zn % t4, r3 = 1;
        for (; n3 !== $n; r3++) if (n3 = n3 * Zn % t4, r3 > 2e3) return Ln;
        return BigInt(r3);
      }(0, n2), i2 = function(e4, t4, n3) {
        let r3 = $n, i3 = function(e5, t5, n4) {
          let r4 = $n;
          for (; t5 > Ln; e5 = e5 * e5 % n4, t5 >>= $n) t5 & $n && (r4 = r4 * e5 % n4);
          return r4;
        }(Zn, n3, t4);
        for (let e5 = 0; e5 < 300; e5++) {
          if (r3 === i3) return BigInt(e5);
          r3 = r3 * Zn % t4, i3 = i3 * Zn % t4;
        }
        return 0;
      }(0, n2, r2), o2 = this.s < Ln ? "-" : "";
      if (o2 += Yn(t3 / n2), t3 %= n2, t3 *= Zn, t3 && (o2 += "."), r2) {
        for (let e4 = i2; e4--; ) o2 += Yn(t3 / n2), t3 %= n2, t3 *= Zn;
        o2 += "(";
        for (let e4 = r2; e4--; ) o2 += Yn(t3 / n2), t3 %= n2, t3 *= Zn;
        o2 += ")";
      } else for (let r3 = e3; t3 && r3--; ) o2 += Yn(t3 / n2), t3 %= n2, t3 *= Zn;
      return o2;
    }, toFraction: function(e3) {
      let t3 = this.n, n2 = this.d, r2 = this.s < Ln ? "-" : "";
      if (n2 === $n) r2 += t3;
      else {
        let i2 = Yn(t3 / n2);
        e3 && i2 > Ln && (r2 += i2, r2 += " ", t3 %= n2), r2 += t3, r2 += "/", r2 += n2;
      }
      return r2;
    }, toLatex: function(e3) {
      let t3 = this.n, n2 = this.d, r2 = this.s < Ln ? "-" : "";
      if (n2 === $n) r2 += t3;
      else {
        let i2 = Yn(t3 / n2);
        e3 && i2 > Ln && (r2 += i2, t3 %= n2), r2 += "\\frac{", r2 += t3, r2 += "}{", r2 += n2, r2 += "}";
      }
      return r2;
    }, toContinued: function() {
      let e3 = this.n, t3 = this.d, n2 = [];
      do {
        n2.push(Yn(e3 / t3));
        let r2 = e3 % t3;
        e3 = t3, t3 = r2;
      } while (e3 !== $n);
      return n2;
    }, simplify: function(e3) {
      const t3 = BigInt(1 / (e3 || 1e-3) | 0), n2 = this.abs(), r2 = n2.toContinued();
      for (let e4 = 1; e4 < r2.length; e4++) {
        let i2 = Jn(r2[e4 - 1], $n);
        for (let t4 = e4 - 2; t4 >= 0; t4--) i2 = i2.inverse().add(r2[t4]);
        let o2 = i2.sub(n2);
        if (o2.n * t3 < o2.d) return i2.mul(this.s);
      }
      return this;
    } };
    const ir = de("Fraction", [], () => (Object.defineProperty(er, "name", { value: "Fraction" }), er.prototype.constructor = er, er.prototype.type = "Fraction", er.prototype.isFraction = true, er.prototype.toJSON = function() {
      return { mathjs: "Fraction", n: String(this.s * this.n), d: String(this.d) };
    }, er.fromJSON = function(e3) {
      return new er(e3);
    }, er), { isClass: true }), or = de("Range", [], () => {
      function e3(t3, n2, r2) {
        if (!(this instanceof e3)) throw new SyntaxError("Constructor must be called with the new operator");
        const i2 = null != t3, o2 = null != n2, a2 = null != r2;
        if (i2) {
          if (g(t3)) t3 = t3.toNumber();
          else if ("number" != typeof t3 && !y(t3)) throw new TypeError("Parameter start must be a number or bigint");
        }
        if (o2) {
          if (g(n2)) n2 = n2.toNumber();
          else if ("number" != typeof n2 && !y(n2)) throw new TypeError("Parameter end must be a number or bigint");
        }
        if (a2) {
          if (g(r2)) r2 = r2.toNumber();
          else if ("number" != typeof r2 && !y(r2)) throw new TypeError("Parameter step must be a number or bigint");
        }
        if (this.start = i2 ? parseFloat(t3) : 0, this.end = o2 ? parseFloat(n2) : 0, this.step = a2 ? parseFloat(r2) : 1, a2 && _e(this.step, 0)) throw new Error("Step must not be zero");
      }
      return e3.prototype.type = "Range", e3.prototype.isRange = true, e3.parse = function(t3) {
        if ("string" != typeof t3) return null;
        const n2 = t3.split(":").map(function(e4) {
          return parseFloat(e4);
        });
        if (n2.some(function(e4) {
          return isNaN(e4);
        })) return null;
        switch (n2.length) {
          case 2:
            return new e3(n2[0], n2[1]);
          case 3:
            return new e3(n2[0], n2[2], n2[1]);
          default:
            return null;
        }
      }, e3.prototype.clone = function() {
        return new e3(this.start, this.end, this.step);
      }, e3.prototype.size = function() {
        let e4 = 0;
        const t3 = this.start, n2 = this.step, r2 = this.end - t3;
        return be(n2) === be(r2) ? e4 = Math.ceil(r2 / n2) : 0 === r2 && (e4 = 0), isNaN(e4) && (e4 = 0), [e4];
      }, e3.prototype.min = function() {
        const e4 = this.size()[0];
        return e4 > 0 ? this.step > 0 ? this.start : this.start + (e4 - 1) * this.step : void 0;
      }, e3.prototype.max = function() {
        const e4 = this.size()[0];
        return e4 > 0 ? this.step > 0 ? this.start + (e4 - 1) * this.step : this.start : void 0;
      }, e3.prototype.forEach = function(e4) {
        let t3 = this.start;
        const n2 = this.step, r2 = this.end;
        let i2 = 0;
        if (n2 > 0) for (; t3 < r2; ) e4(t3, [i2], this), t3 += n2, i2++;
        else if (n2 < 0) for (; t3 > r2; ) e4(t3, [i2], this), t3 += n2, i2++;
      }, e3.prototype.map = function(e4) {
        const t3 = [];
        return this.forEach(function(n2, r2, i2) {
          t3[r2[0]] = e4(n2, r2, i2);
        }), t3;
      }, e3.prototype.toArray = function() {
        const e4 = [];
        return this.forEach(function(t3, n2) {
          e4[n2[0]] = t3;
        }), e4;
      }, e3.prototype.valueOf = function() {
        return this.toArray();
      }, e3.prototype.format = function(e4) {
        let t3 = Me(this.start, e4);
        return 1 !== this.step && (t3 += ":" + Me(this.step, e4)), t3 += ":" + Me(this.end, e4), t3;
      }, e3.prototype.toString = function() {
        return this.format();
      }, e3.prototype.toJSON = function() {
        return { mathjs: "Range", start: this.start, end: this.end, step: this.step };
      }, e3.fromJSON = function(t3) {
        return new e3(t3.start, t3.end, t3.step);
      }, e3;
    }, { isClass: true }), ar = de("Matrix", [], () => {
      function e3() {
        if (!(this instanceof e3)) throw new SyntaxError("Constructor must be called with the new operator");
      }
      return e3.prototype.type = "Matrix", e3.prototype.isMatrix = true, e3.prototype.storage = function() {
        throw new Error("Cannot invoke storage on a Matrix interface");
      }, e3.prototype.datatype = function() {
        throw new Error("Cannot invoke datatype on a Matrix interface");
      }, e3.prototype.create = function(e4, t3) {
        throw new Error("Cannot invoke create on a Matrix interface");
      }, e3.prototype.subset = function(e4, t3, n2) {
        throw new Error("Cannot invoke subset on a Matrix interface");
      }, e3.prototype.get = function(e4) {
        throw new Error("Cannot invoke get on a Matrix interface");
      }, e3.prototype.set = function(e4, t3, n2) {
        throw new Error("Cannot invoke set on a Matrix interface");
      }, e3.prototype.resize = function(e4, t3) {
        throw new Error("Cannot invoke resize on a Matrix interface");
      }, e3.prototype.reshape = function(e4, t3) {
        throw new Error("Cannot invoke reshape on a Matrix interface");
      }, e3.prototype.clone = function() {
        throw new Error("Cannot invoke clone on a Matrix interface");
      }, e3.prototype.size = function() {
        throw new Error("Cannot invoke size on a Matrix interface");
      }, e3.prototype.map = function(e4, t3) {
        throw new Error("Cannot invoke map on a Matrix interface");
      }, e3.prototype.forEach = function(e4) {
        throw new Error("Cannot invoke forEach on a Matrix interface");
      }, e3.prototype[Symbol.iterator] = function() {
        throw new Error("Cannot iterate a Matrix interface");
      }, e3.prototype.toArray = function() {
        throw new Error("Cannot invoke toArray on a Matrix interface");
      }, e3.prototype.valueOf = function() {
        throw new Error("Cannot invoke valueOf on a Matrix interface");
      }, e3.prototype.format = function(e4) {
        throw new Error("Cannot invoke format on a Matrix interface");
      }, e3.prototype.toString = function() {
        throw new Error("Cannot invoke toString on a Matrix interface");
      }, e3;
    }, { isClass: true });
    function sr() {
      return sr = Object.assign ? Object.assign.bind() : function(e3) {
        for (var t3 = 1; t3 < arguments.length; t3++) {
          var n2 = arguments[t3];
          for (var r2 in n2) ({}).hasOwnProperty.call(n2, r2) && (e3[r2] = n2[r2]);
        }
        return e3;
      }, sr.apply(null, arguments);
    }
    function ur(e3, t3, n2) {
      const r2 = new (0, e3.constructor)(2);
      let i2 = "";
      if (n2) {
        if (n2 < 1) throw new Error("size must be in greater than 0");
        if (!ye(n2)) throw new Error("size must be an integer");
        if (e3.greaterThan(r2.pow(n2 - 1).sub(1)) || e3.lessThan(r2.pow(n2 - 1).mul(-1))) throw new Error(`Value must be in range [-2^${n2 - 1}, 2^${n2 - 1}-1]`);
        if (!e3.isInteger()) throw new Error("Value must be an integer");
        e3.lessThan(0) && (e3 = e3.add(r2.pow(n2))), i2 = `i${n2}`;
      }
      switch (t3) {
        case 2:
          return `${e3.toBinary()}${i2}`;
        case 8:
          return `${e3.toOctal()}${i2}`;
        case 16:
          return `${e3.toHexadecimal()}${i2}`;
        default:
          throw new Error(`Base ${t3} not supported `);
      }
    }
    function cr(e3, t3) {
      return void 0 !== t3 ? e3.toExponential(t3 - 1) : e3.toExponential();
    }
    function lr(e3, t3) {
      return h(e3) ? e3 : g(e3) ? e3.toNumber() : t3;
    }
    function fr(e3, t3) {
      const n2 = e3.length - t3.length, r2 = e3.length;
      return e3.substring(n2, r2) === t3;
    }
    function pr(e3, t3) {
      const n2 = function(e4, t4) {
        return "number" == typeof e4 ? Me(e4, t4) : g(e4) ? function(e5, t5) {
          if ("function" == typeof t5) return t5(e5);
          if (!e5.isFinite()) return e5.isNaN() ? "NaN" : e5.gt(0) ? "Infinity" : "-Infinity";
          const { notation: n3, precision: r2, wordSize: i2 } = Ce(t5);
          switch (n3) {
            case "fixed":
              return function(e6, t6) {
                return e6.toFixed(t6);
              }(e5, r2);
            case "exponential":
              return cr(e5, r2);
            case "engineering":
              return function(e6, t6) {
                const n4 = e6.e, r3 = n4 % 3 == 0 ? n4 : n4 < 0 ? n4 - 3 - n4 % 3 : n4 - n4 % 3;
                let i3 = e6.mul(Math.pow(10, -r3)).toPrecision(t6);
                return i3.includes("e") && (i3 = new (0, e6.constructor)(i3).toFixed()), i3 + "e" + (n4 >= 0 ? "+" : "") + r3.toString();
              }(e5, r2);
            case "bin":
              return ur(e5, 2, i2);
            case "oct":
              return ur(e5, 8, i2);
            case "hex":
              return ur(e5, 16, i2);
            case "auto": {
              const n4 = lr(null == t5 ? void 0 : t5.lowerExp, -3), i3 = lr(null == t5 ? void 0 : t5.upperExp, 5);
              if (e5.isZero()) return "0";
              let o2;
              const a2 = e5.toSignificantDigits(r2), s2 = a2.e;
              return o2 = s2 >= n4 && s2 < i3 ? a2.toFixed() : cr(e5, r2), o2.replace(/((\.\d*?)(0+))($|e)/, function() {
                const e6 = arguments[2], t6 = arguments[4];
                return "." !== e6 ? e6 + t6 : t6;
              });
            }
            default:
              throw new Error('Unknown notation "' + n3 + '". Choose "auto", "exponential", "fixed", "bin", "oct", or "hex.');
          }
        }(e4, t4) : function(e5) {
          return e5 && "object" == typeof e5 && "bigint" == typeof e5.s && "bigint" == typeof e5.n && "bigint" == typeof e5.d || false;
        }(e4) ? t4 && "decimal" === t4.fraction ? e4.toString() : `${e4.s * e4.n}/${e4.d}` : Array.isArray(e4) ? gr(e4, t4) : v(e4) ? mr(e4) : "function" == typeof e4 ? e4.syntax ? String(e4.syntax) : "function" : e4 && "object" == typeof e4 ? "function" == typeof e4.format ? e4.format(t4) : e4 && e4.toString(t4) !== {}.toString() ? e4.toString(t4) : "{" + Object.keys(e4).map((n3) => mr(n3) + ": " + pr(e4[n3], t4)).join(", ") + "}" : String(e4);
      }(e3, t3);
      return t3 && "object" == typeof t3 && "truncate" in t3 && n2.length > t3.truncate ? n2.substring(0, t3.truncate - 3) + "..." : n2;
    }
    function mr(e3) {
      const t3 = String(e3);
      let n2 = "", r2 = 0;
      for (; r2 < t3.length; ) {
        const e4 = t3.charAt(r2);
        n2 += e4 in dr ? dr[e4] : e4, r2++;
      }
      return '"' + n2 + '"';
    }
    const dr = { '"': '\\"', "\\": "\\\\", "\b": "\\b", "\f": "\\f", "\n": "\\n", "\r": "\\r", "	": "\\t" };
    function hr(e3) {
      let t3 = String(e3);
      return t3 = t3.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), t3;
    }
    function gr(e3, t3) {
      if (Array.isArray(e3)) {
        let n2 = "[";
        const r2 = e3.length;
        for (let i2 = 0; i2 < r2; i2++) 0 !== i2 && (n2 += ", "), n2 += gr(e3[i2], t3);
        return n2 += "]", n2;
      }
      return pr(e3, t3);
    }
    function yr(e3, t3) {
      if (!v(e3)) throw new TypeError("Unexpected type of argument in function compareText (expected: string or Array or Matrix, actual: " + oe(e3) + ", index: 0)");
      if (!v(t3)) throw new TypeError("Unexpected type of argument in function compareText (expected: string or Array or Matrix, actual: " + oe(t3) + ", index: 1)");
      return e3 === t3 ? 0 : e3 > t3 ? 1 : -1;
    }
    function xr(e3, t3, n2) {
      if (!(this instanceof xr)) throw new SyntaxError("Constructor must be called with the new operator");
      this.actual = e3, this.expected = t3, this.relation = n2, this.message = "Dimension mismatch (" + (Array.isArray(e3) ? "[" + e3.join(", ") + "]" : e3) + " " + (this.relation || "!=") + " " + (Array.isArray(t3) ? "[" + t3.join(", ") + "]" : t3) + ")", this.stack = new Error().stack;
    }
    function br(e3, t3, n2) {
      if (!(this instanceof br)) throw new SyntaxError("Constructor must be called with the new operator");
      this.index = e3, arguments.length < 3 ? (this.min = 0, this.max = t3) : (this.min = t3, this.max = n2), void 0 !== this.min && this.index < this.min ? this.message = "Index out of range (" + this.index + " < " + this.min + ")" : void 0 !== this.max && this.index >= this.max ? this.message = "Index out of range (" + this.index + " > " + (this.max - 1) + ")" : this.message = "Index out of range (" + this.index + ")", this.stack = new Error().stack;
    }
    function wr(e3) {
      const t3 = [];
      for (; Array.isArray(e3); ) t3.push(e3.length), e3 = e3[0];
      return t3;
    }
    function vr(e3, t3, n2) {
      let r2;
      const i2 = e3.length;
      if (i2 !== t3[n2]) throw new xr(i2, t3[n2]);
      if (n2 < t3.length - 1) {
        const o2 = n2 + 1;
        for (r2 = 0; r2 < i2; r2++) {
          const n3 = e3[r2];
          if (!Array.isArray(n3)) throw new xr(t3.length - 1, t3.length, "<");
          vr(e3[r2], t3, o2);
        }
      } else for (r2 = 0; r2 < i2; r2++) if (Array.isArray(e3[r2])) throw new xr(t3.length + 1, t3.length, ">");
    }
    function Nr(e3, t3) {
      if (0 === t3.length) {
        if (Array.isArray(e3)) throw new xr(e3.length, 0);
      } else vr(e3, t3, 0);
    }
    function Er(e3, t3) {
      const n2 = e3.isMatrix ? e3._size : wr(e3);
      t3._sourceSize.forEach((e4, t4) => {
        if (null !== e4 && e4 !== n2[t4]) throw new xr(e4, n2[t4]);
      });
    }
    function Ar(e3, t3) {
      if (void 0 !== e3) {
        if (!h(e3) || !ye(e3)) throw new TypeError("Index must be an integer (value: " + e3 + ")");
        if (e3 < 0 || "number" == typeof t3 && e3 >= t3) throw new br(e3, t3);
      }
    }
    function Sr(e3) {
      for (let t3 = 0; t3 < e3._dimensions.length; ++t3) {
        const n2 = e3._dimensions[t3];
        if (n2._data && N(n2._data)) {
          if (0 === n2._size[0]) return true;
        } else if (n2.isRange) {
          if (n2.start === n2.end) return true;
        } else if (v(n2) && 0 === n2.length) return true;
      }
      return false;
    }
    function Mr(e3, t3, n2) {
      if (!Array.isArray(t3)) throw new TypeError("Array expected");
      if (0 === t3.length) throw new Error("Resizing to scalar is not supported");
      return t3.forEach(function(e4) {
        if (!h(e4) || !ye(e4) || e4 < 0) throw new TypeError("Invalid size, must contain positive integers (size: " + pr(t3) + ")");
      }), (h(e3) || g(e3)) && (e3 = [e3]), Cr(e3, t3, 0, void 0 !== n2 ? n2 : 0), e3;
    }
    function Cr(e3, t3, n2, r2) {
      let i2, o2;
      const a2 = e3.length, s2 = t3[n2], u2 = Math.min(a2, s2);
      if (e3.length = s2, n2 < t3.length - 1) {
        const a3 = n2 + 1;
        for (i2 = 0; i2 < u2; i2++) o2 = e3[i2], Array.isArray(o2) || (o2 = [o2], e3[i2] = o2), Cr(o2, t3, a3, r2);
        for (i2 = u2; i2 < s2; i2++) o2 = [], e3[i2] = o2, Cr(o2, t3, a3, r2);
      } else {
        for (i2 = 0; i2 < u2; i2++) for (; Array.isArray(e3[i2]); ) e3[i2] = e3[i2][0];
        for (i2 = u2; i2 < s2; i2++) e3[i2] = r2;
      }
    }
    function Tr(e3, t3) {
      const n2 = Ir(e3, true), r2 = n2.length;
      if (!Array.isArray(e3) || !Array.isArray(t3)) throw new TypeError("Array expected");
      if (0 === t3.length) throw new xr(0, r2, "!=");
      const i2 = Fr(t3 = Br(t3, r2));
      if (r2 !== i2) throw new xr(i2, r2, "!=");
      try {
        return function(e4, t4) {
          let n3, r3 = e4;
          for (let e5 = t4.length - 1; e5 > 0; e5--) {
            const i3 = t4[e5];
            n3 = [];
            const o2 = r3.length / i3;
            for (let e6 = 0; e6 < o2; e6++) n3.push(r3.slice(e6 * i3, (e6 + 1) * i3));
            r3 = n3;
          }
          return r3;
        }(n2, t3);
      } catch (e4) {
        if (e4 instanceof xr) throw new xr(i2, r2, "!=");
        throw e4;
      }
    }
    function Br(e3, t3) {
      const n2 = Fr(e3), r2 = e3.slice(), i2 = e3.indexOf(-1);
      if (e3.indexOf(-1, i2 + 1) >= 0) throw new Error("More than one wildcard in sizes");
      if (i2 >= 0) {
        if (t3 % n2 !== 0) throw new Error("Could not replace wildcard, since " + t3 + " is no multiple of " + -n2);
        r2[i2] = -t3 / n2;
      }
      return r2;
    }
    function Fr(e3) {
      return e3.reduce((e4, t3) => e4 * t3, 1);
    }
    function Dr(e3, t3) {
      const n2 = t3 || wr(e3);
      for (; Array.isArray(e3) && 1 === e3.length; ) e3 = e3[0], n2.shift();
      let r2 = n2.length;
      for (; 1 === n2[r2 - 1]; ) r2--;
      return r2 < n2.length && (e3 = Or(e3, r2, 0), n2.length = r2), e3;
    }
    function Or(e3, t3, n2) {
      let r2, i2;
      if (n2 < t3) {
        const o2 = n2 + 1;
        for (r2 = 0, i2 = e3.length; r2 < i2; r2++) e3[r2] = Or(e3[r2], t3, o2);
      } else for (; Array.isArray(e3); ) e3 = e3[0];
      return e3;
    }
    function _r(e3, t3, n2, r2) {
      const i2 = r2 || wr(e3);
      if (n2) for (let t4 = 0; t4 < n2; t4++) e3 = [e3], i2.unshift(1);
      for (e3 = zr(e3, t3, 0); i2.length < t3; ) i2.push(1);
      return e3;
    }
    function zr(e3, t3, n2) {
      let r2, i2;
      if (Array.isArray(e3)) {
        const o2 = n2 + 1;
        for (r2 = 0, i2 = e3.length; r2 < i2; r2++) e3[r2] = zr(e3[r2], t3, o2);
      } else for (let r3 = n2; r3 < t3; r3++) e3 = [e3];
      return e3;
    }
    function Ir(e3) {
      let t3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      if (!Array.isArray(e3)) return e3;
      if ("boolean" != typeof t3) throw new TypeError("Boolean expected for second argument of flatten");
      const n2 = [];
      return t3 ? function e4(t4) {
        if (Array.isArray(t4[0])) for (let n3 = 0; n3 < t4.length; n3++) e4(t4[n3]);
        else for (let e5 = 0; e5 < t4.length; e5++) n2.push(t4[e5]);
      }(e3) : function e4(t4) {
        for (let r2 = 0; r2 < t4.length; r2++) {
          const i2 = t4[r2];
          Array.isArray(i2) ? e4(i2) : n2.push(i2);
        }
      }(e3), n2;
    }
    function qr(e3, t3) {
      return Array.prototype.map.call(e3, t3);
    }
    function kr(e3, t3) {
      Array.prototype.forEach.call(e3, t3);
    }
    function Rr(e3, t3) {
      if (1 !== wr(e3).length) throw new Error("Only one dimensional matrices supported");
      return Array.prototype.filter.call(e3, t3);
    }
    function Pr(e3, t3) {
      if (1 !== wr(e3).length) throw new Error("Only one dimensional matrices supported");
      return Array.prototype.filter.call(e3, (e4) => t3.test(e4));
    }
    function Ur(e3, t3) {
      return Array.prototype.join.call(e3, t3);
    }
    function jr(e3) {
      if (!Array.isArray(e3)) throw new TypeError("Array input expected");
      if (0 === e3.length) return e3;
      const t3 = [];
      let n2 = 0;
      t3[0] = { value: e3[0], identifier: 0 };
      for (let r2 = 1; r2 < e3.length; r2++) e3[r2] === e3[r2 - 1] ? n2++ : n2 = 0, t3.push({ value: e3[r2], identifier: n2 });
      return t3;
    }
    function Lr(e3) {
      if (!Array.isArray(e3)) throw new TypeError("Array input expected");
      if (0 === e3.length) return e3;
      const t3 = [];
      for (let n2 = 0; n2 < e3.length; n2++) t3.push(e3[n2].value);
      return t3;
    }
    function $r(e3, t3) {
      let n2, r2 = 0;
      for (let i2 = 0; i2 < e3.length; i2++) {
        const o2 = e3[i2], a2 = Array.isArray(o2);
        if (0 === i2 && a2 && (r2 = o2.length), a2 && o2.length !== r2) return;
        const s2 = a2 ? $r(o2, t3) : t3(o2);
        if (void 0 === n2) n2 = s2;
        else if (n2 !== s2) return "mixed";
      }
      return n2;
    }
    function Hr(e3, t3, n2, r2) {
      if (r2 < n2) {
        if (e3.length !== t3.length) throw new xr(e3.length, t3.length);
        const i2 = [];
        for (let o2 = 0; o2 < e3.length; o2++) i2[o2] = Hr(e3[o2], t3[o2], n2, r2 + 1);
        return i2;
      }
      return e3.concat(t3);
    }
    function Gr() {
      const e3 = Array.prototype.slice.call(arguments, 0, -1), t3 = Array.prototype.slice.call(arguments, -1);
      if (1 === e3.length) return e3[0];
      if (e3.length > 1) return e3.slice(1).reduce(function(e4, n2) {
        return Hr(e4, n2, t3, 0);
      }, e3[0]);
      throw new Error("Wrong number of arguments in function concat");
    }
    function Zr() {
      for (var e3 = arguments.length, t3 = new Array(e3), n2 = 0; n2 < e3; n2++) t3[n2] = arguments[n2];
      const r2 = t3.map((e4) => e4.length), i2 = Math.max(...r2), o2 = new Array(i2).fill(null);
      for (let e4 = 0; e4 < t3.length; e4++) {
        const n3 = t3[e4], a2 = r2[e4];
        for (let e5 = 0; e5 < a2; e5++) {
          const t4 = i2 - a2 + e5;
          n3[e5] > o2[t4] && (o2[t4] = n3[e5]);
        }
      }
      for (let e4 = 0; e4 < t3.length; e4++) Vr(t3[e4], o2);
      return o2;
    }
    function Vr(e3, t3) {
      const n2 = t3.length, r2 = e3.length;
      for (let i2 = 0; i2 < r2; i2++) {
        const o2 = n2 - r2 + i2;
        if (e3[i2] < t3[o2] && e3[i2] > 1 || e3[i2] > t3[o2]) throw new Error(`shape mismatch: mismatch is found in arg with shape (${e3}) not possible to broadcast dimension ${r2} with size ${e3[i2]} to size ${t3[o2]}`);
      }
    }
    function Wr(e3, t3) {
      let n2 = wr(e3);
      if (ce(n2, t3)) return e3;
      Vr(n2, t3);
      const r2 = Zr(n2, t3), i2 = r2.length, o2 = [...Array(i2 - n2.length).fill(1), ...n2];
      let a2 = function(e4) {
        return sr([], e4);
      }(e3);
      n2.length < i2 && (a2 = Tr(a2, o2), n2 = wr(a2));
      for (let e4 = 0; e4 < i2; e4++) n2[e4] < r2[e4] && (a2 = Yr(a2, r2[e4], e4), n2 = wr(a2));
      return a2;
    }
    function Yr(e3, t3, n2) {
      return Gr(...Array(t3).fill(e3), n2);
    }
    function Jr(e3, t3) {
      if (!Array.isArray(e3)) throw new Error("Array expected");
      if (!Array.isArray(t3)) throw new Error("Array expected for index");
      const n2 = wr(e3);
      if (t3.length !== n2.length) throw new xr(t3.length, n2.length);
      for (let e4 = 0; e4 < t3.length; e4++) Ar(t3[e4], n2[e4]);
      return t3.reduce((e4, t4) => e4[t4], e3);
    }
    function Xr(e3, t3) {
      let n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (0 === e3.length) return [];
      if (n2) return function e4(n3) {
        if (Array.isArray(n3)) {
          const t4 = n3.length, r3 = Array(t4);
          for (let i2 = 0; i2 < t4; i2++) r3[i2] = e4(n3[i2]);
          return r3;
        }
        return t3(n3);
      }(e3);
      const r2 = [];
      return function n3(i2, o2) {
        if (Array.isArray(i2)) {
          const e4 = i2.length, t4 = Array(e4);
          for (let a2 = 0; a2 < e4; a2++) r2[o2] = a2, t4[a2] = n3(i2[a2], o2 + 1);
          return t4;
        }
        return t3(i2, r2.slice(0, o2), e3);
      }(e3, 0);
    }
    function Qr(e3, t3) {
      let n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (0 === e3.length) return;
      if (n2) return void function e4(n3) {
        if (Array.isArray(n3)) {
          const t4 = n3.length;
          for (let r3 = 0; r3 < t4; r3++) e4(n3[r3]);
        } else t3(n3);
      }(e3);
      const r2 = [];
      !function n3(i2, o2) {
        if (Array.isArray(i2)) {
          const e4 = i2.length;
          for (let t4 = 0; t4 < e4; t4++) r2[o2] = t4, n3(i2[t4], o2 + 1);
        } else t3(i2, r2.slice(0, o2), e3);
      }(e3, 0);
    }
    function Kr(e3, n2, r2, i2) {
      if (t2.isTypedFunction(e3)) {
        let o2, a2;
        if (i2) o2 = 1;
        else {
          const r3 = n2.isMatrix ? n2.size() : wr(n2);
          if (!r3.length || 0 === r3[r3.length - 1]) return { isUnary: i2, fn: e3 };
          const a3 = r3.map(() => 0), s2 = n2.isMatrix ? n2.get(a3) : Jr(n2, a3);
          o2 = function(e4, n3, r4, i3) {
            const o3 = [n3, r4, i3];
            for (let n4 = 3; n4 > 0; n4--) {
              const r5 = o3.slice(0, n4);
              if (null !== t2.resolve(e4, r5)) return n4;
            }
          }(e3, s2, a3, n2);
        }
        if (n2.isMatrix && "mixed" !== n2.dataType && void 0 !== n2.dataType) {
          const t3 = function(e4, t4) {
            const n3 = [];
            if (Object.entries(e4.signatures).forEach((e5) => {
              let [r3, i3] = e5;
              r3.split(",").length === t4 && n3.push(i3);
            }), 1 === n3.length) return n3[0];
          }(e3, o2);
          a2 = void 0 !== t3 ? t3 : e3;
        } else a2 = e3;
        return o2 >= 1 && o2 <= 3 ? { isUnary: 1 === o2, fn: function() {
          for (var t3 = arguments.length, n3 = new Array(t3), i3 = 0; i3 < t3; i3++) n3[i3] = arguments[i3];
          return ti(a2, n3.slice(0, o2), r2, e3.name);
        } } : { isUnary: false, fn: function() {
          for (var t3 = arguments.length, n3 = new Array(t3), i3 = 0; i3 < t3; i3++) n3[i3] = arguments[i3];
          return ti(a2, n3, r2, e3.name);
        } };
      }
      return void 0 === i2 ? { isUnary: ei(e3), fn: e3 } : { isUnary: i2, fn: e3 };
    }
    function ei(e3) {
      if (1 !== e3.length) return false;
      const t3 = e3.toString();
      if (/arguments/.test(t3)) return false;
      const n2 = t3.match(/\(.*?\)/);
      return !/\.\.\./.test(n2);
    }
    function ti(e3, t3, n2, r2) {
      try {
        return e3(...t3);
      } catch (e4) {
        !function(e5, t4, n3, r3) {
          var i2;
          if (e5 instanceof TypeError && "wrongType" === (null === (i2 = e5.data) || void 0 === i2 ? void 0 : i2.category)) {
            const e6 = [];
            throw e6.push(`value: ${oe(t4[0])}`), t4.length >= 2 && e6.push(`index: ${oe(t4[1])}`), t4.length >= 3 && e6.push(`array: ${oe(t4[2])}`), new TypeError(`Function ${n3} cannot apply callback arguments ${r3}(${e6.join(", ")}) at index ${JSON.stringify(t4[1])}`);
          }
          throw new TypeError(`Function ${n3} cannot apply callback arguments to function ${r3}: ${e5.message}`);
        }(e4, t3, n2, r2);
      }
    }
    xr.prototype = new RangeError(), xr.prototype.constructor = RangeError, xr.prototype.name = "DimensionError", xr.prototype.isDimensionError = true, br.prototype = new RangeError(), br.prototype.constructor = RangeError, br.prototype.name = "IndexError", br.prototype.isIndexError = true;
    const ni = de("DenseMatrix", ["Matrix", "config"], (e3) => {
      let { Matrix: t3, config: n2 } = e3;
      function r2(e4, t4) {
        if (!(this instanceof r2)) throw new SyntaxError("Constructor must be called with the new operator");
        if (t4 && !v(t4)) throw new Error("Invalid datatype: " + t4);
        if (E(e4)) "DenseMatrix" === e4.type ? (this._data = ae(e4._data), this._size = ae(e4._size), this._datatype = t4 || e4._datatype) : (this._data = e4.toArray(), this._size = e4.size(), this._datatype = t4 || e4._datatype);
        else if (e4 && N(e4.data) && N(e4.size)) this._data = e4.data, this._size = e4.size, Nr(this._data, this._size), this._datatype = t4 || e4.datatype;
        else if (N(e4)) this._data = a2(e4), this._size = wr(this._data), Nr(this._data, this._size), this._datatype = t4;
        else {
          if (e4) throw new TypeError("Unsupported type of data (" + oe(e4) + ")");
          this._data = [], this._size = [0], this._datatype = t4;
        }
      }
      function i2(e4, t4, n3) {
        if (0 === t4.length) {
          let t5 = e4._data;
          for (; N(t5); ) t5 = t5[0];
          return t5;
        }
        return e4._size = t4.slice(0), e4._data = Mr(e4._data, e4._size, n3), e4;
      }
      function o2(e4, t4, n3) {
        const r3 = e4._size.slice(0);
        let o3 = false;
        for (; r3.length < t4.length; ) r3.push(0), o3 = true;
        for (let e5 = 0, n4 = t4.length; e5 < n4; e5++) t4[e5] > r3[e5] && (r3[e5] = t4[e5], o3 = true);
        o3 && i2(e4, r3, n3);
      }
      function a2(e4) {
        return E(e4) ? a2(e4.valueOf()) : N(e4) ? e4.map(a2) : e4;
      }
      return r2.prototype = new t3(), r2.prototype.createDenseMatrix = function(e4, t4) {
        return new r2(e4, t4);
      }, Object.defineProperty(r2, "name", { value: "DenseMatrix" }), r2.prototype.constructor = r2, r2.prototype.type = "DenseMatrix", r2.prototype.isDenseMatrix = true, r2.prototype.getDataType = function() {
        return $r(this._data, oe);
      }, r2.prototype.storage = function() {
        return "dense";
      }, r2.prototype.datatype = function() {
        return this._datatype;
      }, r2.prototype.create = function(e4, t4) {
        return new r2(e4, t4);
      }, r2.prototype.subset = function(e4, t4, i3) {
        switch (arguments.length) {
          case 1:
            return function(e5, t5) {
              if (!T(t5)) throw new TypeError("Invalid index");
              if (n2.legacySubset ? t5.size().every((e6) => 1 === e6) : t5.isScalar()) return e5.get(t5.min());
              {
                const i4 = t5.size();
                if (i4.length !== e5._size.length) throw new xr(i4.length, e5._size.length);
                const o3 = t5.min(), a3 = t5.max();
                for (let t6 = 0, n3 = e5._size.length; t6 < n3; t6++) Ar(o3[t6], e5._size[t6]), Ar(a3[t6], e5._size[t6]);
                const s2 = new r2(), u2 = function(e6, t6) {
                  const n3 = t6.size().length - 1, r3 = Array(n3);
                  return { data: function e7(i5) {
                    let o4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    const a4 = t6.dimension(o4);
                    return h(a4) ? r3[o4] = null : r3[o4] = a4.size()[0], s3 = a4, u3 = o4 < n3 ? (t7) => (Ar(t7, i5.length), e7(i5[t7], o4 + 1)) : (e8) => (Ar(e8, i5.length), i5[e8]), h(s3) ? u3(s3) : s3.map(u3).valueOf();
                    var s3, u3;
                  }(e6), size: r3.filter((e7) => null !== e7) };
                }(e5._data, t5);
                return s2._size = u2.size, s2._datatype = e5._datatype, s2._data = u2.data, n2.legacySubset ? s2.reshape(t5.size()) : s2;
              }
            }(this, e4);
          case 2:
          case 3:
            return function(e5, t5, n3, r3) {
              if (!t5 || true !== t5.isIndex) throw new TypeError("Invalid index");
              const i4 = t5.size(), a3 = t5.isScalar();
              let s2;
              if (E(n3) ? (s2 = n3.size(), n3 = n3.valueOf()) : s2 = wr(n3), a3) {
                if (0 !== s2.length) throw new TypeError("Scalar expected");
                e5.set(t5.min(), n3, r3);
              } else {
                if (!ce(s2, i4)) {
                  if (0 === s2.length) n3 = Wr([n3], i4);
                  else try {
                    n3 = Wr(n3, i4);
                  } catch (e6) {
                  }
                  s2 = wr(n3);
                }
                if (i4.length < e5._size.length) throw new xr(i4.length, e5._size.length, "<");
                if (s2.length < i4.length) {
                  let e6 = 0, t6 = 0;
                  for (; 1 === i4[e6] && 1 === s2[e6]; ) e6++;
                  for (; 1 === i4[e6]; ) t6++, e6++;
                  n3 = _r(n3, i4.length, t6, s2);
                }
                if (!ce(i4, s2)) throw new xr(i4, s2, ">");
                o2(e5, t5.max().map(function(e6) {
                  return e6 + 1;
                }), r3), function(e6, t6, n4) {
                  const r4 = t6.size().length - 1;
                  !function e7(n5, i5) {
                    let o3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                    const a4 = t6.dimension(o3), s3 = (t7, r5) => {
                      Ar(t7, n5.length), e7(n5[t7], i5[r5[0]], o3 + 1);
                    }, u2 = (e8, t7) => {
                      Ar(e8, n5.length), n5[e8] = i5[t7[0]];
                    };
                    o3 < r4 ? h(a4) ? s3(a4, [0]) : a4.forEach(s3) : h(a4) ? u2(a4, [0]) : a4.forEach(u2);
                  }(e6, n4);
                }(e5._data, t5, n3);
              }
              return e5;
            }(this, e4, t4, i3);
          default:
            throw new SyntaxError("Wrong number of arguments");
        }
      }, r2.prototype.get = function(e4) {
        return Jr(this._data, e4);
      }, r2.prototype.set = function(e4, t4, n3) {
        if (!N(e4)) throw new TypeError("Array expected");
        if (e4.length < this._size.length) throw new xr(e4.length, this._size.length, "<");
        let r3, i3, a3;
        const s2 = e4.map(function(e5) {
          return e5 + 1;
        });
        o2(this, s2, n3);
        let u2 = this._data;
        for (r3 = 0, i3 = e4.length - 1; r3 < i3; r3++) a3 = e4[r3], Ar(a3, u2.length), u2 = u2[a3];
        return a3 = e4[e4.length - 1], Ar(a3, u2.length), u2[a3] = t4, this;
      }, r2.prototype.resize = function(e4, t4, n3) {
        if (!A(e4)) throw new TypeError("Array or Matrix expected");
        const r3 = e4.valueOf().map((e5) => Array.isArray(e5) && 1 === e5.length ? e5[0] : e5);
        return i2(n3 ? this.clone() : this, r3, t4);
      }, r2.prototype.reshape = function(e4, t4) {
        const n3 = t4 ? this.clone() : this;
        n3._data = Tr(n3._data, e4);
        const r3 = n3._size.reduce((e5, t5) => e5 * t5);
        return n3._size = Br(e4, r3), n3;
      }, r2.prototype.clone = function() {
        return new r2({ data: ae(this._data), size: ae(this._size), datatype: this._datatype });
      }, r2.prototype.size = function() {
        return this._size.slice(0);
      }, r2.prototype.map = function(e4) {
        let t4 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const n3 = this, r3 = n3._size.length - 1;
        if (r3 < 0) return n3.clone();
        const i3 = Kr(e4, n3, "map", t4), o3 = i3.fn, a3 = n3.create(void 0, n3._datatype);
        if (a3._size = n3._size, t4 || i3.isUnary) return a3._data = function e5(t5) {
          let n4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          const i4 = Array(t5.length);
          if (n4 < r3) for (let r4 = 0; r4 < t5.length; r4++) i4[r4] = e5(t5[r4], n4 + 1);
          else for (let e6 = 0; e6 < t5.length; e6++) i4[e6] = o3(t5[e6]);
          return i4;
        }(n3._data), a3;
        if (0 === r3) {
          const e5 = n3.valueOf(), t5 = Array(e5.length);
          for (let r4 = 0; r4 < e5.length; r4++) t5[r4] = o3(e5[r4], [r4], n3);
          return a3._data = t5, a3;
        }
        const s2 = [];
        return a3._data = function e5(t5) {
          let i4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          const a4 = Array(t5.length);
          if (i4 < r3) for (let n4 = 0; n4 < t5.length; n4++) s2[i4] = n4, a4[n4] = e5(t5[n4], i4 + 1);
          else for (let e6 = 0; e6 < t5.length; e6++) s2[i4] = e6, a4[e6] = o3(t5[e6], s2.slice(), n3);
          return a4;
        }(n3._data), a3;
      }, r2.prototype.forEach = function(e4) {
        let t4 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const n3 = this, r3 = n3._size.length - 1;
        if (r3 < 0) return;
        const i3 = Kr(e4, n3, "map", t4), o3 = i3.fn;
        if (t4 || i3.isUnary) return void function e5(t5) {
          let n4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (n4 < r3) for (let r4 = 0; r4 < t5.length; r4++) e5(t5[r4], n4 + 1);
          else for (let e6 = 0; e6 < t5.length; e6++) o3(t5[e6]);
        }(n3._data);
        if (0 === r3) {
          for (let e5 = 0; e5 < n3._data.length; e5++) o3(n3._data[e5], [e5], n3);
          return;
        }
        const a3 = [];
        !function e5(t5) {
          let i4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (i4 < r3) for (let n4 = 0; n4 < t5.length; n4++) a3[i4] = n4, e5(t5[n4], i4 + 1);
          else for (let e6 = 0; e6 < t5.length; e6++) a3[i4] = e6, o3(t5[e6], a3.slice(), n3);
        }(n3._data);
      }, r2.prototype[Symbol.iterator] = function* () {
        const e4 = this._size.length - 1;
        if (e4 < 0) return;
        if (0 === e4) {
          for (let e5 = 0; e5 < this._data.length; e5++) yield { value: this._data[e5], index: [e5] };
          return;
        }
        const t4 = Array(e4 + 1).fill(0), n3 = this._size.reduce((e5, t5) => e5 * t5, 1);
        for (let r3 = 0; r3 < n3; r3++) {
          let n4 = this._data;
          for (let r4 = 0; r4 < e4; r4++) n4 = n4[t4[r4]];
          yield { value: n4[t4[e4]], index: t4.slice() };
          for (let n5 = e4; n5 >= 0 && (t4[n5]++, !(t4[n5] < this._size[n5])); n5--) t4[n5] = 0;
        }
      }, r2.prototype.rows = function() {
        const e4 = [];
        if (2 !== this.size().length) throw new TypeError("Rows can only be returned for a 2D matrix.");
        const t4 = this._data;
        for (const n3 of t4) e4.push(new r2([n3], this._datatype));
        return e4;
      }, r2.prototype.columns = function() {
        const e4 = [], t4 = this.size();
        if (2 !== t4.length) throw new TypeError("Rows can only be returned for a 2D matrix.");
        const n3 = this._data;
        for (let i3 = 0; i3 < t4[1]; i3++) {
          const t5 = n3.map((e5) => [e5[i3]]);
          e4.push(new r2(t5, this._datatype));
        }
        return e4;
      }, r2.prototype.toArray = function() {
        return ae(this._data);
      }, r2.prototype.valueOf = function() {
        return this._data;
      }, r2.prototype.format = function(e4) {
        return pr(this._data, e4);
      }, r2.prototype.toString = function() {
        return pr(this._data);
      }, r2.prototype.toJSON = function() {
        return { mathjs: "DenseMatrix", data: this._data, size: this._size, datatype: this._datatype };
      }, r2.prototype.diagonal = function(e4) {
        if (e4) {
          if (g(e4) && (e4 = e4.toNumber()), !h(e4) || !ye(e4)) throw new TypeError("The parameter k must be an integer number");
        } else e4 = 0;
        const t4 = e4 > 0 ? e4 : 0, n3 = e4 < 0 ? -e4 : 0, i3 = this._size[0], o3 = this._size[1], a3 = Math.min(i3 - n3, o3 - t4), s2 = [];
        for (let e5 = 0; e5 < a3; e5++) s2[e5] = this._data[e5 + n3][e5 + t4];
        return new r2({ data: s2, size: [a3], datatype: this._datatype });
      }, r2.diagonal = function(e4, t4, n3, i3) {
        if (!N(e4)) throw new TypeError("Array expected, size parameter");
        if (2 !== e4.length) throw new Error("Only two dimensions matrix are supported");
        if (e4 = e4.map(function(e5) {
          if (g(e5) && (e5 = e5.toNumber()), !h(e5) || !ye(e5) || e5 < 1) throw new Error("Size values must be positive integers");
          return e5;
        }), n3) {
          if (g(n3) && (n3 = n3.toNumber()), !h(n3) || !ye(n3)) throw new TypeError("The parameter k must be an integer number");
        } else n3 = 0;
        const o3 = n3 > 0 ? n3 : 0, a3 = n3 < 0 ? -n3 : 0, s2 = e4[0], u2 = e4[1], c2 = Math.min(s2 - a3, u2 - o3);
        let l2;
        if (N(t4)) {
          if (t4.length !== c2) throw new Error("Invalid value array length");
          l2 = function(e5) {
            return t4[e5];
          };
        } else if (E(t4)) {
          const e5 = t4.size();
          if (1 !== e5.length || e5[0] !== c2) throw new Error("Invalid matrix length");
          l2 = function(e6) {
            return t4.get([e6]);
          };
        } else l2 = function() {
          return t4;
        };
        i3 || (i3 = g(l2(0)) ? l2(0).mul(0) : 0);
        let f2 = [];
        if (e4.length > 0) {
          f2 = Mr(f2, e4, i3);
          for (let e5 = 0; e5 < c2; e5++) f2[e5 + a3][e5 + o3] = l2(e5);
        }
        return new r2({ data: f2, size: [s2, u2] });
      }, r2.fromJSON = function(e4) {
        return new r2(e4);
      }, r2.prototype.swapRows = function(e4, t4) {
        if (!(h(e4) && ye(e4) && h(t4) && ye(t4))) throw new Error("Row index must be positive integers");
        if (2 !== this._size.length) throw new Error("Only two dimensional matrix is supported");
        return Ar(e4, this._size[0]), Ar(t4, this._size[0]), r2._swapRows(e4, t4, this._data), this;
      }, r2._swapRows = function(e4, t4, n3) {
        const r3 = n3[e4];
        n3[e4] = n3[t4], n3[t4] = r3;
      }, r2;
    }, { isClass: true }), ri = "clone", ii = de(ri, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(ri, { any: ae });
    });
    function oi(e3) {
      const t3 = e3.length, n2 = e3[0].length;
      let r2, i2;
      const o2 = [];
      for (i2 = 0; i2 < n2; i2++) {
        const n3 = [];
        for (r2 = 0; r2 < t3; r2++) n3.push(e3[r2][i2]);
        o2.push(n3);
      }
      return o2;
    }
    function ai(e3) {
      for (let t3 = 0; t3 < e3.length; t3++) if (A(e3[t3])) return true;
      return false;
    }
    function si(e3, t3) {
      E(e3) ? e3.forEach((e4) => t3(e4), false, true) : Qr(e3, t3, true);
    }
    function ui(e3, t3, n2) {
      if (!n2) return E(e3) ? e3.map((e4) => t3(e4), false, true) : Xr(e3, t3, true);
      const r2 = (e4) => 0 === e4 ? e4 : t3(e4);
      return E(e3) ? e3.map((e4) => r2(e4), false, true) : Xr(e3, r2, true);
    }
    function ci(e3, t3, n2) {
      const r2 = Array.isArray(e3) ? wr(e3) : e3.size();
      if (t3 < 0 || t3 >= r2.length) throw new br(t3, r2.length);
      return E(e3) ? e3.create(li(e3.valueOf(), t3, n2), e3.datatype()) : li(e3, t3, n2);
    }
    function li(e3, t3, n2) {
      let r2, i2, o2, a2;
      if (t3 <= 0) {
        if (Array.isArray(e3[0])) {
          for (a2 = oi(e3), i2 = [], r2 = 0; r2 < a2.length; r2++) i2[r2] = li(a2[r2], t3 - 1, n2);
          return i2;
        }
        for (o2 = e3[0], r2 = 1; r2 < e3.length; r2++) o2 = n2(o2, e3[r2]);
        return o2;
      }
      for (i2 = [], r2 = 0; r2 < e3.length; r2++) i2[r2] = li(e3[r2], t3 - 1, n2);
      return i2;
    }
    function fi(e3, t3, n2, r2, i2, o2, a2, s2, u2, c2, l2) {
      const f2 = e3._values, p2 = e3._index, m2 = e3._ptr;
      let d2, h2, g2, y2;
      if (r2) for (h2 = m2[t3], g2 = m2[t3 + 1], d2 = h2; d2 < g2; d2++) y2 = p2[d2], n2[y2] !== o2 ? (n2[y2] = o2, a2.push(y2), c2 ? (r2[y2] = u2 ? s2(f2[d2], l2) : s2(l2, f2[d2]), i2[y2] = o2) : r2[y2] = f2[d2]) : (r2[y2] = u2 ? s2(f2[d2], r2[y2]) : s2(r2[y2], f2[d2]), i2[y2] = o2);
      else for (h2 = m2[t3], g2 = m2[t3 + 1], d2 = h2; d2 < g2; d2++) y2 = p2[d2], n2[y2] !== o2 ? (n2[y2] = o2, a2.push(y2)) : i2[y2] = o2;
    }
    const pi = "isInteger", mi = de(pi, ["typed", "equal"], (e3) => {
      let { typed: t3, equal: n2 } = e3;
      return t3(pi, { number: (e4) => !!Number.isFinite(e4) && n2(e4, Math.round(e4)), BigNumber: (e4) => !!e4.isFinite() && n2(e4.round(), e4), bigint: (e4) => true, Fraction: (e4) => 1n === e4.d, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), di = "number";
    function hi(e3) {
      return e3 < 0;
    }
    function gi(e3) {
      return e3 > 0;
    }
    function yi(e3) {
      return Number.isNaN(e3);
    }
    function xi(e3, t3) {
      let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e-9, r2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (n2 <= 0) throw new Error("Relative tolerance must be greater than 0");
      if (r2 < 0) throw new Error("Absolute tolerance must be at least 0");
      return !e3.isNaN() && !t3.isNaN() && (e3.isFinite() && t3.isFinite() ? !!e3.eq(t3) || e3.minus(t3).abs().lte(e3.constructor.max(e3.constructor.max(e3.abs(), t3.abs()).mul(n2), r2)) : e3.eq(t3));
    }
    hi.signature = di, gi.signature = di, yi.signature = di;
    const bi = "isNegative", wi = de(bi, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(bi, { number: (e4) => !_e(e4, 0, n2.relTol, n2.absTol) && hi(e4), BigNumber: (e4) => !xi(e4, new e4.constructor(0), n2.relTol, n2.absTol) && e4.isNeg() && !e4.isZero() && !e4.isNaN(), bigint: (e4) => e4 < 0n, Fraction: (e4) => e4.s < 0n, Unit: t3.referToSelf((e4) => (n3) => t3.find(e4, n3.valueType())(n3.value)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), vi = "isNumeric", Ni = de(vi, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(vi, { "number | BigNumber | bigint | Fraction | boolean": () => true, "Complex | Unit | string | null | undefined | Node": () => false, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Ei = "hasNumericValue", Ai = de(Ei, ["typed", "isNumeric"], (e3) => {
      let { typed: t3, isNumeric: n2 } = e3;
      return t3(Ei, { boolean: () => true, string: function(e4) {
        return e4.trim().length > 0 && !isNaN(Number(e4));
      }, any: function(e4) {
        return n2(e4);
      } });
    }), Si = "isPositive", Mi = de(Si, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(Si, { number: (e4) => !_e(e4, 0, n2.relTol, n2.absTol) && gi(e4), BigNumber: (e4) => !(xi(e4, new e4.constructor(0), n2.relTol, n2.absTol) || e4.isNeg() || e4.isZero() || e4.isNaN()), bigint: (e4) => e4 > 0n, Fraction: (e4) => e4.s > 0n && e4.n > 0n, Unit: t3.referToSelf((e4) => (n3) => t3.find(e4, n3.valueType())(n3.value)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Ci = "isZero", Ti = de(Ci, ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return t3(Ci, { "number | BigNumber | Complex | Fraction": (e4) => n2(e4, 0), bigint: (e4) => 0n === e4, Unit: t3.referToSelf((e4) => (n3) => t3.find(e4, n3.valueType())(n3.value)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Bi = "isNaN", Fi = de(Bi, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Bi, { number: yi, BigNumber: function(e4) {
        return e4.isNaN();
      }, bigint: function(e4) {
        return false;
      }, Fraction: function(e4) {
        return false;
      }, Complex: function(e4) {
        return e4.isNaN();
      }, Unit: function(e4) {
        return Number.isNaN(e4.value);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Di = "isBounded", Oi = de(Di, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Di, { number: (e4) => Number.isFinite(e4), "BigNumber | Complex": (e4) => e4.isFinite(), "bigint | Fraction": () => true, "null | undefined": () => false, Unit: t3.referToSelf((e4) => (t4) => e4(t4.value)), "Array | Matrix": t3.referToSelf((e4) => (t4) => (Array.isArray(t4) || (t4 = t4.valueOf()), t4.every((t5) => e4(t5)))) });
    }), _i = "isFinite", zi = de(_i, ["typed", "isBounded", "map"], (e3) => {
      let { typed: t3, isBounded: n2, map: r2 } = e3;
      return t3(_i, { "Array | Matrix": (e4) => r2(e4, n2), any: (e4) => n2(e4) });
    }), Ii = "typeOf", qi = de(Ii, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Ii, { any: oe });
    }), ki = de("compareUnits", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return { "Unit, Unit": t3.referToSelf((e4) => (n2, r2) => {
        if (!n2.equalBase(r2)) throw new Error("Cannot compare units with different base");
        return t3.find(e4, [n2.valueType(), r2.valueType()])(n2.value, r2.value);
      }) };
    }), Ri = "equalScalar", Pi = de(Ri, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      const r2 = ki({ typed: t3 });
      return t3(Ri, { "boolean, boolean": function(e4, t4) {
        return e4 === t4;
      }, "number, number": function(e4, t4) {
        return _e(e4, t4, n2.relTol, n2.absTol);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return e4.eq(t4) || xi(e4, t4, n2.relTol, n2.absTol);
      }, "bigint, bigint": function(e4, t4) {
        return e4 === t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return e4.equals(t4);
      }, "Complex, Complex": function(e4, t4) {
        return function(e5, t5, n3, r3) {
          return _e(e5.re, t5.re, n3, r3) && _e(e5.im, t5.im, n3, r3);
        }(e4, t4, n2.relTol, n2.absTol);
      } }, r2);
    }), Ui = (de(Ri, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(Ri, { "number, number": function(e4, t4) {
        return _e(e4, t4, n2.relTol, n2.absTol);
      } });
    }), de("SparseMatrix", ["typed", "equalScalar", "Matrix"], (e3) => {
      let { typed: t3, equalScalar: n2, Matrix: r2 } = e3;
      function i2(e4, t4) {
        if (!(this instanceof i2)) throw new SyntaxError("Constructor must be called with the new operator");
        if (t4 && !v(t4)) throw new Error("Invalid datatype: " + t4);
        if (E(e4)) !function(e5, t5, n3) {
          "SparseMatrix" === t5.type ? (e5._values = t5._values ? ae(t5._values) : void 0, e5._index = ae(t5._index), e5._ptr = ae(t5._ptr), e5._size = ae(t5._size), e5._datatype = n3 || t5._datatype) : o2(e5, t5.valueOf(), n3 || t5._datatype);
        }(this, e4, t4);
        else if (e4 && N(e4.index) && N(e4.ptr) && N(e4.size)) this._values = e4.values, this._index = e4.index, this._ptr = e4.ptr, this._size = e4.size, this._datatype = t4 || e4.datatype;
        else if (N(e4)) o2(this, e4, t4);
        else {
          if (e4) throw new TypeError("Unsupported type of data (" + oe(e4) + ")");
          this._values = [], this._index = [], this._ptr = [0], this._size = [0, 0], this._datatype = t4;
        }
      }
      function o2(e4, r3, i3) {
        e4._values = [], e4._index = [], e4._ptr = [], e4._datatype = i3;
        const o3 = r3.length;
        let a3 = 0, s3 = n2, u3 = 0;
        if (v(i3) && (s3 = t3.find(n2, [i3, i3]) || n2, u3 = t3.convert(0, i3)), o3 > 0) {
          let t4 = 0;
          do {
            e4._ptr.push(e4._index.length);
            for (let n3 = 0; n3 < o3; n3++) {
              const i4 = r3[n3];
              if (N(i4)) {
                if (0 === t4 && a3 < i4.length && (a3 = i4.length), t4 < i4.length) {
                  const r4 = i4[t4];
                  s3(r4, u3) || (e4._values.push(r4), e4._index.push(n3));
                }
              } else 0 === t4 && a3 < 1 && (a3 = 1), s3(i4, u3) || (e4._values.push(i4), e4._index.push(n3));
            }
            t4++;
          } while (t4 < a3);
        }
        for (; e4._ptr.length <= a3; ) e4._ptr.push(e4._index.length);
        e4._size = [o3, a3];
      }
      function a2(e4, t4, n3, r3) {
        if (n3 - t4 === 0) return n3;
        for (let i3 = t4; i3 < n3; i3++) if (r3[i3] === e4) return i3;
        return t4;
      }
      function s2(e4, t4, n3, r3, i3, o3, a3) {
        i3.splice(e4, 0, r3), o3.splice(e4, 0, t4);
        for (let e5 = n3 + 1; e5 < a3.length; e5++) a3[e5]++;
      }
      function u2(e4, r3, i3, o3) {
        let a3 = o3 || 0, s3 = n2, u3 = 0;
        v(e4._datatype) && (s3 = t3.find(n2, [e4._datatype, e4._datatype]) || n2, u3 = t3.convert(0, e4._datatype), a3 = t3.convert(a3, e4._datatype));
        const c3 = !s3(a3, u3), l2 = e4._size[0];
        let f2, p2, m2, d2 = e4._size[1];
        if (i3 > d2) {
          for (p2 = d2; p2 < i3; p2++) if (e4._ptr[p2] = e4._values.length, c3) for (f2 = 0; f2 < l2; f2++) e4._values.push(a3), e4._index.push(f2);
          e4._ptr[i3] = e4._values.length;
        } else i3 < d2 && (e4._ptr.splice(i3 + 1, d2 - i3), e4._values.splice(e4._ptr[i3], e4._values.length), e4._index.splice(e4._ptr[i3], e4._index.length));
        if (d2 = i3, r3 > l2) {
          if (c3) {
            let t4 = 0;
            for (p2 = 0; p2 < d2; p2++) {
              e4._ptr[p2] = e4._ptr[p2] + t4, m2 = e4._ptr[p2 + 1] + t4;
              let n3 = 0;
              for (f2 = l2; f2 < r3; f2++, n3++) e4._values.splice(m2 + n3, 0, a3), e4._index.splice(m2 + n3, 0, f2), t4++;
            }
            e4._ptr[d2] = e4._values.length;
          }
        } else if (r3 < l2) {
          let t4 = 0;
          for (p2 = 0; p2 < d2; p2++) {
            e4._ptr[p2] = e4._ptr[p2] - t4;
            const n3 = e4._ptr[p2], i4 = e4._ptr[p2 + 1] - t4;
            for (m2 = n3; m2 < i4; m2++) f2 = e4._index[m2], f2 > r3 - 1 && (e4._values.splice(m2, 1), e4._index.splice(m2, 1), t4++);
          }
          e4._ptr[p2] = e4._values.length;
        }
        return e4._size[0] = r3, e4._size[1] = i3, e4;
      }
      function c2(e4, t4, n3, r3, i3) {
        const o3 = r3[0], a3 = r3[1], s3 = [];
        let u3, c3;
        for (u3 = 0; u3 < o3; u3++) for (s3[u3] = [], c3 = 0; c3 < a3; c3++) s3[u3][c3] = 0;
        for (c3 = 0; c3 < a3; c3++) {
          const r4 = n3[c3], o4 = n3[c3 + 1];
          for (let n4 = r4; n4 < o4; n4++) u3 = t4[n4], s3[u3][c3] = e4 ? i3 ? ae(e4[n4]) : e4[n4] : 1;
        }
        return s3;
      }
      return i2.prototype = new r2(), i2.prototype.createSparseMatrix = function(e4, t4) {
        return new i2(e4, t4);
      }, Object.defineProperty(i2, "name", { value: "SparseMatrix" }), i2.prototype.constructor = i2, i2.prototype.type = "SparseMatrix", i2.prototype.isSparseMatrix = true, i2.prototype.getDataType = function() {
        return $r(this._values, oe);
      }, i2.prototype.storage = function() {
        return "sparse";
      }, i2.prototype.datatype = function() {
        return this._datatype;
      }, i2.prototype.create = function(e4, t4) {
        return new i2(e4, t4);
      }, i2.prototype.density = function() {
        const e4 = this._size[0], t4 = this._size[1];
        return 0 !== e4 && 0 !== t4 ? this._index.length / (e4 * t4) : 0;
      }, i2.prototype.subset = function(e4, t4, n3) {
        if (!this._values) throw new Error("Cannot invoke subset on a Pattern only matrix");
        switch (arguments.length) {
          case 1:
            return function(e5, t5) {
              if (!T(t5)) throw new TypeError("Invalid index");
              if (t5.isScalar()) return e5.get(t5.min());
              const n4 = t5.size();
              if (n4.length !== e5._size.length) throw new xr(n4.length, e5._size.length);
              let r3, o3, a3, s3;
              const u3 = t5.min(), c3 = t5.max();
              for (r3 = 0, o3 = e5._size.length; r3 < o3; r3++) Ar(u3[r3], e5._size[r3]), Ar(c3[r3], e5._size[r3]);
              const l2 = e5._values, f2 = e5._index, p2 = e5._ptr, m2 = t5.dimension(0), d2 = t5.dimension(1), h2 = [], g2 = [];
              function y2(e6, t6) {
                g2[e6] = t6[0], h2[e6] = true;
              }
              Number.isInteger(m2) ? y2(m2, [0]) : m2.forEach(y2);
              const x2 = l2 ? [] : void 0, b2 = [], w2 = [];
              function v2(e6) {
                for (w2.push(b2.length), a3 = p2[e6], s3 = p2[e6 + 1]; a3 < s3; a3++) r3 = f2[a3], true === h2[r3] && (b2.push(g2[r3]), x2 && x2.push(l2[a3]));
              }
              return Number.isInteger(d2) ? v2(d2) : d2.forEach(v2), w2.push(b2.length), new i2({ values: x2, index: b2, ptr: w2, size: n4, datatype: e5._datatype });
            }(this, e4);
          case 2:
          case 3:
            return function(e5, t5, n4, r3) {
              if (!t5 || true !== t5.isIndex) throw new TypeError("Invalid index");
              const i3 = t5.size(), o3 = t5.isScalar();
              let a3;
              if (E(n4) ? (a3 = n4.size(), n4 = n4.toArray()) : a3 = wr(n4), o3) {
                if (0 !== a3.length) throw new TypeError("Scalar expected");
                e5.set(t5.min(), n4, r3);
              } else {
                if (1 !== i3.length && 2 !== i3.length) throw new xr(i3.length, e5._size.length, "<");
                if (a3.length < i3.length) {
                  let e6 = 0, t6 = 0;
                  for (; 1 === i3[e6] && 1 === a3[e6]; ) e6++;
                  for (; 1 === i3[e6]; ) t6++, e6++;
                  n4 = _r(n4, i3.length, t6, a3);
                }
                if (!ce(i3, a3)) throw new xr(i3, a3, ">");
                if (1 === i3.length) s3(t5.dimension(0), (t6, i4) => {
                  Ar(t6), e5.set([t6, 0], n4[i4[0]], r3);
                });
                else {
                  const i4 = t5.dimension(0), o4 = t5.dimension(1);
                  s3(i4, (t6, i5) => {
                    Ar(t6), s3(o4, (o5, a4) => {
                      Ar(o5), e5.set([t6, o5], n4[i5[0]][a4[0]], r3);
                    });
                  });
                }
              }
              return e5;
              function s3(e6, t6) {
                h(e6) ? t6(e6, [0]) : e6.forEach(t6);
              }
            }(this, e4, t4, n3);
          default:
            throw new SyntaxError("Wrong number of arguments");
        }
      }, i2.prototype.get = function(e4) {
        if (!N(e4)) throw new TypeError("Array expected");
        if (e4.length !== this._size.length) throw new xr(e4.length, this._size.length);
        if (!this._values) throw new Error("Cannot invoke get on a Pattern only matrix");
        const t4 = e4[0], n3 = e4[1];
        Ar(t4, this._size[0]), Ar(n3, this._size[1]);
        const r3 = a2(t4, this._ptr[n3], this._ptr[n3 + 1], this._index);
        return r3 < this._ptr[n3 + 1] && this._index[r3] === t4 ? this._values[r3] : 0;
      }, i2.prototype.set = function(e4, r3, i3) {
        if (!N(e4)) throw new TypeError("Array expected");
        if (e4.length !== this._size.length) throw new xr(e4.length, this._size.length);
        if (!this._values) throw new Error("Cannot invoke set on a Pattern only matrix");
        const o3 = e4[0], c3 = e4[1];
        let l2 = this._size[0], f2 = this._size[1], p2 = n2, m2 = 0;
        v(this._datatype) && (p2 = t3.find(n2, [this._datatype, this._datatype]) || n2, m2 = t3.convert(0, this._datatype)), (o3 > l2 - 1 || c3 > f2 - 1) && (u2(this, Math.max(o3 + 1, l2), Math.max(c3 + 1, f2), i3), l2 = this._size[0], f2 = this._size[1]), Ar(o3, l2), Ar(c3, f2);
        const d2 = a2(o3, this._ptr[c3], this._ptr[c3 + 1], this._index);
        return d2 < this._ptr[c3 + 1] && this._index[d2] === o3 ? p2(r3, m2) ? function(e5, t4, n3, r4, i4) {
          n3.splice(e5, 1), r4.splice(e5, 1);
          for (let e6 = t4 + 1; e6 < i4.length; e6++) i4[e6]--;
        }(d2, c3, this._values, this._index, this._ptr) : this._values[d2] = r3 : p2(r3, m2) || s2(d2, o3, c3, r3, this._values, this._index, this._ptr), this;
      }, i2.prototype.resize = function(e4, t4, n3) {
        if (!A(e4)) throw new TypeError("Array or Matrix expected");
        const r3 = e4.valueOf().map((e5) => Array.isArray(e5) && 1 === e5.length ? e5[0] : e5);
        if (2 !== r3.length) throw new Error("Only two dimensions matrix are supported");
        return r3.forEach(function(e5) {
          if (!h(e5) || !ye(e5) || e5 < 0) throw new TypeError("Invalid size, must contain positive integers (size: " + pr(r3) + ")");
        }), u2(n3 ? this.clone() : this, r3[0], r3[1], t4);
      }, i2.prototype.reshape = function(e4, t4) {
        if (!N(e4)) throw new TypeError("Array expected");
        if (2 !== e4.length) throw new Error("Sparse matrices can only be reshaped in two dimensions");
        e4.forEach(function(t5) {
          if (!h(t5) || !ye(t5) || t5 <= -2 || 0 === t5) throw new TypeError("Invalid size, must contain positive integers or -1 (size: " + pr(e4) + ")");
        });
        const n3 = this._size[0] * this._size[1];
        if (n3 !== (e4 = Br(e4, n3))[0] * e4[1]) throw new Error("Reshaping sparse matrix will result in the wrong number of elements");
        const r3 = t4 ? this.clone() : this;
        if (this._size[0] === e4[0] && this._size[1] === e4[1]) return r3;
        const i3 = [];
        for (let e5 = 0; e5 < r3._ptr.length; e5++) for (let t5 = 0; t5 < r3._ptr[e5 + 1] - r3._ptr[e5]; t5++) i3.push(e5);
        const o3 = r3._values.slice(), u3 = r3._index.slice();
        for (let t5 = 0; t5 < r3._index.length; t5++) {
          const n4 = u3[t5], o4 = i3[t5], a3 = n4 * r3._size[1] + o4;
          i3[t5] = a3 % e4[1], u3[t5] = Math.floor(a3 / e4[1]);
        }
        r3._values.length = 0, r3._index.length = 0, r3._ptr.length = e4[1] + 1, r3._size = e4.slice();
        for (let e5 = 0; e5 < r3._ptr.length; e5++) r3._ptr[e5] = 0;
        for (let e5 = 0; e5 < o3.length; e5++) {
          const t5 = u3[e5], n4 = i3[e5], c3 = o3[e5];
          s2(a2(t5, r3._ptr[n4], r3._ptr[n4 + 1], r3._index), t5, n4, c3, r3._values, r3._index, r3._ptr);
        }
        return r3;
      }, i2.prototype.clone = function() {
        return new i2({ values: this._values ? ae(this._values) : void 0, index: ae(this._index), ptr: ae(this._ptr), size: ae(this._size), datatype: this._datatype });
      }, i2.prototype.size = function() {
        return this._size.slice(0);
      }, i2.prototype.map = function(e4, r3) {
        if (!this._values) throw new Error("Cannot invoke map on a Pattern only matrix");
        const o3 = this, a3 = this._size[0], s3 = this._size[1], u3 = Kr(e4, o3, "map");
        return function(e5, r4, a4, s4, c3, l2, f2) {
          const p2 = [], m2 = [], d2 = [];
          let h2 = n2, g2 = 0;
          v(e5._datatype) && (h2 = t3.find(n2, [e5._datatype, e5._datatype]) || n2, g2 = t3.convert(0, e5._datatype));
          const y2 = function(e6, t4, n3) {
            const r5 = function(e7, t5, n4) {
              return u3.fn(e7, [t5, n4], o3);
            }(e6, t4, n3);
            h2(r5, g2) || (p2.push(r5), m2.push(t4));
          };
          for (let t4 = 0; t4 <= c3; t4++) {
            d2.push(p2.length);
            const n3 = e5._ptr[t4], r5 = e5._ptr[t4 + 1];
            if (f2) for (let i3 = n3; i3 < r5; i3++) {
              const n4 = e5._index[i3];
              n4 >= 0 && n4 <= a4 && y2(e5._values[i3], n4 - 0, t4 - 0);
            }
            else {
              const i3 = {};
              for (let t5 = n3; t5 < r5; t5++) i3[e5._index[t5]] = e5._values[t5];
              for (let e6 = 0; e6 <= a4; e6++) y2(e6 in i3 ? i3[e6] : 0, e6 - 0, t4 - 0);
            }
          }
          return d2.push(p2.length), new i2({ values: p2, index: m2, ptr: d2, size: [a4 - 0 + 1, c3 - 0 + 1] });
        }(this, 0, a3 - 1, 0, s3 - 1, 0, r3);
      }, i2.prototype.forEach = function(e4, t4) {
        if (!this._values) throw new Error("Cannot invoke forEach on a Pattern only matrix");
        const n3 = this, r3 = this._size[0], i3 = this._size[1], o3 = Kr(e4, n3, "forEach");
        for (let e5 = 0; e5 < i3; e5++) {
          const i4 = this._ptr[e5], a3 = this._ptr[e5 + 1];
          if (t4) for (let t5 = i4; t5 < a3; t5++) {
            const r4 = this._index[t5];
            o3.fn(this._values[t5], [r4, e5], n3);
          }
          else {
            const t5 = {};
            for (let e6 = i4; e6 < a3; e6++) t5[this._index[e6]] = this._values[e6];
            for (let i5 = 0; i5 < r3; i5++) {
              const r4 = i5 in t5 ? t5[i5] : 0;
              o3.fn(r4, [i5, e5], n3);
            }
          }
        }
      }, i2.prototype[Symbol.iterator] = function* () {
        if (!this._values) throw new Error("Cannot iterate a Pattern only matrix");
        const e4 = this._size[1];
        for (let t4 = 0; t4 < e4; t4++) {
          const e5 = this._ptr[t4], n3 = this._ptr[t4 + 1];
          for (let r3 = e5; r3 < n3; r3++) {
            const e6 = this._index[r3];
            yield { value: this._values[r3], index: [e6, t4] };
          }
        }
      }, i2.prototype.toArray = function() {
        return c2(this._values, this._index, this._ptr, this._size, true);
      }, i2.prototype.valueOf = function() {
        return c2(this._values, this._index, this._ptr, this._size, false);
      }, i2.prototype.format = function(e4) {
        const t4 = this._size[0], n3 = this._size[1], r3 = this.density();
        let i3 = "Sparse Matrix [" + pr(t4, e4) + " x " + pr(n3, e4) + "] density: " + pr(r3, e4) + "\n";
        for (let t5 = 0; t5 < n3; t5++) {
          const n4 = this._ptr[t5], r4 = this._ptr[t5 + 1];
          for (let o3 = n4; o3 < r4; o3++) i3 += "\n    (" + pr(this._index[o3], e4) + ", " + pr(t5, e4) + ") ==> " + (this._values ? pr(this._values[o3], e4) : "X");
        }
        return i3;
      }, i2.prototype.toString = function() {
        return pr(this.toArray());
      }, i2.prototype.toJSON = function() {
        return { mathjs: "SparseMatrix", values: this._values, index: this._index, ptr: this._ptr, size: this._size, datatype: this._datatype };
      }, i2.prototype.diagonal = function(e4) {
        if (e4) {
          if (g(e4) && (e4 = e4.toNumber()), !h(e4) || !ye(e4)) throw new TypeError("The parameter k must be an integer number");
        } else e4 = 0;
        const t4 = e4 > 0 ? e4 : 0, n3 = e4 < 0 ? -e4 : 0, r3 = this._size[0], o3 = this._size[1], a3 = Math.min(r3 - n3, o3 - t4), s3 = [], u3 = [], c3 = [];
        c3[0] = 0;
        for (let e5 = t4; e5 < o3 && s3.length < a3; e5++) {
          const r4 = this._ptr[e5], i3 = this._ptr[e5 + 1];
          for (let o4 = r4; o4 < i3; o4++) {
            const r5 = this._index[o4];
            if (r5 === e5 - t4 + n3) {
              s3.push(this._values[o4]), u3[s3.length - 1] = r5 - n3;
              break;
            }
          }
        }
        return c3.push(s3.length), new i2({ values: s3, index: u3, ptr: c3, size: [a3, 1] });
      }, i2.fromJSON = function(e4) {
        return new i2(e4);
      }, i2.diagonal = function(e4, r3, o3, a3, s3) {
        if (!N(e4)) throw new TypeError("Array expected, size parameter");
        if (2 !== e4.length) throw new Error("Only two dimensions matrix are supported");
        if (e4 = e4.map(function(e5) {
          if (g(e5) && (e5 = e5.toNumber()), !h(e5) || !ye(e5) || e5 < 1) throw new Error("Size values must be positive integers");
          return e5;
        }), o3) {
          if (g(o3) && (o3 = o3.toNumber()), !h(o3) || !ye(o3)) throw new TypeError("The parameter k must be an integer number");
        } else o3 = 0;
        let u3 = n2, c3 = 0;
        v(s3) && (u3 = t3.find(n2, [s3, s3]) || n2, c3 = t3.convert(0, s3));
        const l2 = o3 > 0 ? o3 : 0, f2 = o3 < 0 ? -o3 : 0, p2 = e4[0], m2 = e4[1], d2 = Math.min(p2 - f2, m2 - l2);
        let y2;
        if (N(r3)) {
          if (r3.length !== d2) throw new Error("Invalid value array length");
          y2 = function(e5) {
            return r3[e5];
          };
        } else if (E(r3)) {
          const e5 = r3.size();
          if (1 !== e5.length || e5[0] !== d2) throw new Error("Invalid matrix length");
          y2 = function(e6) {
            return r3.get([e6]);
          };
        } else y2 = function() {
          return r3;
        };
        const x2 = [], b2 = [], w2 = [];
        for (let e5 = 0; e5 < m2; e5++) {
          w2.push(x2.length);
          const t4 = e5 - l2;
          if (t4 >= 0 && t4 < d2) {
            const e6 = y2(t4);
            u3(e6, c3) || (b2.push(t4 + f2), x2.push(e6));
          }
        }
        return w2.push(x2.length), new i2({ values: x2, index: b2, ptr: w2, size: [p2, m2] });
      }, i2.prototype.swapRows = function(e4, t4) {
        if (!(h(e4) && ye(e4) && h(t4) && ye(t4))) throw new Error("Row index must be positive integers");
        if (2 !== this._size.length) throw new Error("Only two dimensional matrix is supported");
        return Ar(e4, this._size[0]), Ar(t4, this._size[0]), i2._swapRows(e4, t4, this._size[1], this._values, this._index, this._ptr), this;
      }, i2._forEachRow = function(e4, t4, n3, r3, i3) {
        const o3 = r3[e4], a3 = r3[e4 + 1];
        for (let e5 = o3; e5 < a3; e5++) i3(n3[e5], t4[e5]);
      }, i2._swapRows = function(e4, t4, n3, r3, i3, o3) {
        for (let s3 = 0; s3 < n3; s3++) {
          const n4 = o3[s3], u3 = o3[s3 + 1], c3 = a2(e4, n4, u3, i3), l2 = a2(t4, n4, u3, i3);
          if (c3 < u3 && l2 < u3 && i3[c3] === e4 && i3[l2] === t4) {
            if (r3) {
              const e5 = r3[c3];
              r3[c3] = r3[l2], r3[l2] = e5;
            }
          } else {
            if (c3 < u3 && i3[c3] === e4 && (l2 >= u3 || i3[l2] !== t4)) {
              const e5 = r3 ? r3[c3] : void 0;
              i3.splice(l2, 0, t4), r3 && r3.splice(l2, 0, e5), i3.splice(l2 <= c3 ? c3 + 1 : c3, 1), r3 && r3.splice(l2 <= c3 ? c3 + 1 : c3, 1);
              continue;
            }
            if (l2 < u3 && i3[l2] === t4 && (c3 >= u3 || i3[c3] !== e4)) {
              const t5 = r3 ? r3[l2] : void 0;
              i3.splice(c3, 0, e4), r3 && r3.splice(c3, 0, t5), i3.splice(c3 <= l2 ? l2 + 1 : l2, 1), r3 && r3.splice(c3 <= l2 ? l2 + 1 : l2, 1);
            }
          }
        }
      }, i2;
    }, { isClass: true })), ji = de("number", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = t3("number", { "": function() {
        return 0;
      }, number: function(e4) {
        return e4;
      }, string: function(e4) {
        if ("NaN" === e4) return NaN;
        const t4 = function(e5) {
          const t5 = e5.match(/(0[box])([0-9a-fA-F]*)\.([0-9a-fA-F]*)/);
          return t5 ? { input: e5, radix: { "0b": 2, "0o": 8, "0x": 16 }[t5[1]], integerPart: t5[2], fractionalPart: t5[3] } : null;
        }(e4);
        if (t4) return function(e5) {
          const t5 = parseInt(e5.integerPart, e5.radix);
          let n4 = 0;
          for (let t6 = 0; t6 < e5.fractionalPart.length; t6++) n4 += parseInt(e5.fractionalPart[t6], e5.radix) / Math.pow(e5.radix, t6 + 1);
          const r3 = t5 + n4;
          if (isNaN(r3)) throw new SyntaxError('String "' + e5.input + '" is not a valid number');
          return r3;
        }(t4);
        let n3 = 0;
        const r2 = e4.match(/(0[box][0-9a-fA-F]*)i([0-9]*)/);
        r2 && (n3 = Number(r2[2]), e4 = r2[1]);
        let i2 = Number(e4);
        if (isNaN(i2)) throw new SyntaxError('String "' + e4 + '" is not a valid number');
        if (r2) {
          if (i2 > 2 ** n3 - 1) throw new SyntaxError(`String "${e4}" is out of range`);
          i2 >= 2 ** (n3 - 1) && (i2 -= 2 ** n3);
        }
        return i2;
      }, BigNumber: function(e4) {
        return e4.toNumber();
      }, bigint: function(e4) {
        return Number(e4);
      }, Fraction: function(e4) {
        return e4.valueOf();
      }, Unit: t3.referToSelf((e4) => (t4) => {
        const n3 = t4.clone();
        return n3.value = e4(t4.value), n3;
      }), null: function(e4) {
        return 0;
      }, "Unit, string | Unit": function(e4, t4) {
        return e4.toNumber(t4);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
      return n2.fromJSON = function(e4) {
        return parseFloat(e4.value);
      }, n2;
    }), Li = de("bigint", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = t3("bigint", { "": function() {
        return 0n;
      }, bigint: function(e4) {
        return e4;
      }, number: function(e4) {
        return BigInt(e4.toFixed());
      }, BigNumber: function(e4) {
        return BigInt(e4.round().toString());
      }, Fraction: function(e4) {
        return BigInt(e4.valueOf().toFixed());
      }, "string | boolean": function(e4) {
        return BigInt(e4);
      }, null: function(e4) {
        return 0n;
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
      return n2.fromJSON = function(e4) {
        return BigInt(e4.value);
      }, n2;
    }), $i = "string", Hi = de($i, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3($i, { "": function() {
        return "";
      }, number: Me, null: function(e4) {
        return "null";
      }, boolean: function(e4) {
        return e4 + "";
      }, string: function(e4) {
        return e4;
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)), any: function(e4) {
        return String(e4);
      } });
    }), Gi = "boolean", Zi = de(Gi, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Gi, { "": function() {
        return false;
      }, boolean: function(e4) {
        return e4;
      }, number: function(e4) {
        return !!e4;
      }, null: function(e4) {
        return false;
      }, BigNumber: function(e4) {
        return !e4.isZero();
      }, string: function(e4) {
        const t4 = e4.toLowerCase();
        if ("true" === t4) return true;
        if ("false" === t4) return false;
        const n2 = Number(e4);
        if ("" !== e4 && !isNaN(n2)) return !!n2;
        throw new Error('Cannot convert "' + e4 + '" to a boolean');
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Vi = de("bignumber", ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3("bignumber", { "": function() {
        return new n2(0);
      }, number: function(e4) {
        return new n2(e4 + "");
      }, string: function(e4) {
        const t4 = e4.match(/(0[box][0-9a-fA-F]*)i([0-9]*)/);
        if (t4) {
          const r2 = t4[2], i2 = n2(t4[1]), o2 = new n2(2).pow(Number(r2));
          if (i2.gt(o2.sub(1))) throw new SyntaxError(`String "${e4}" is out of range`);
          const a2 = new n2(2).pow(Number(r2) - 1);
          return i2.gte(a2) ? i2.sub(o2) : i2;
        }
        return new n2(e4);
      }, BigNumber: function(e4) {
        return e4;
      }, bigint: function(e4) {
        return new n2(e4.toString());
      }, Unit: t3.referToSelf((e4) => (t4) => {
        const n3 = t4.clone();
        return n3.value = e4(t4.value), n3;
      }), Fraction: function(e4) {
        return new n2(String(e4.n)).div(String(e4.d)).times(String(e4.s));
      }, null: function(e4) {
        return new n2(0);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Wi = de("complex", ["typed", "Complex"], (e3) => {
      let { typed: t3, Complex: n2 } = e3;
      return t3("complex", { "": function() {
        return n2.ZERO;
      }, number: function(e4) {
        return new n2(e4, 0);
      }, "number, number": function(e4, t4) {
        return new n2(e4, t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return new n2(e4.toNumber(), t4.toNumber());
      }, Fraction: function(e4) {
        return new n2(e4.valueOf(), 0);
      }, Complex: function(e4) {
        return e4.clone();
      }, string: function(e4) {
        return n2(e4);
      }, null: function(e4) {
        return n2(0);
      }, Object: function(e4) {
        if ("re" in e4 && "im" in e4) return new n2(e4.re, e4.im);
        if ("r" in e4 && "phi" in e4 || "abs" in e4 && "arg" in e4) return new n2(e4);
        throw new Error("Expected object with properties (re and im) or (r and phi) or (abs and arg)");
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Yi = de("fraction", ["typed", "Fraction"], (e3) => {
      let { typed: t3, Fraction: n2 } = e3;
      return t3("fraction", { number: function(e4) {
        if (!Number.isFinite(e4) || isNaN(e4)) throw new Error(e4 + " cannot be represented as a fraction");
        return new n2(e4);
      }, string: function(e4) {
        return new n2(e4);
      }, "number, number": function(e4, t4) {
        return new n2(e4, t4);
      }, "bigint, bigint": function(e4, t4) {
        return new n2(e4, t4);
      }, null: function(e4) {
        return new n2(0);
      }, BigNumber: function(e4) {
        return new n2(e4.toString());
      }, bigint: function(e4) {
        return new n2(e4.toString());
      }, Fraction: function(e4) {
        return e4;
      }, Unit: t3.referToSelf((e4) => (t4) => {
        const n3 = t4.clone();
        return n3.value = e4(t4.value), n3;
      }), Object: function(e4) {
        return new n2(e4);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Ji = "matrix", Xi = de(Ji, ["typed", "Matrix", "DenseMatrix", "SparseMatrix"], (e3) => {
      let { typed: t3, Matrix: n2, DenseMatrix: r2, SparseMatrix: i2 } = e3;
      return t3(Ji, { "": function() {
        return o2([]);
      }, string: function(e4) {
        return o2([], e4);
      }, "string, string": function(e4, t4) {
        return o2([], e4, t4);
      }, Array: function(e4) {
        return o2(e4);
      }, Matrix: function(e4) {
        return o2(e4, e4.storage());
      }, "Array | Matrix, string": o2, "Array | Matrix, string, string": o2 });
      function o2(e4, t4, n3) {
        if ("dense" === t4 || "default" === t4 || void 0 === t4) return new r2(e4, n3);
        if ("sparse" === t4) return new i2(e4, n3);
        throw new TypeError("Unknown matrix type " + JSON.stringify(t4) + ".");
      }
    }), Qi = "matrixFromFunction", Ki = de(Qi, ["typed", "matrix", "isZero"], (e3) => {
      let { typed: t3, matrix: n2, isZero: r2 } = e3;
      return t3(Qi, { "Array | Matrix, function, string, string": function(e4, t4, n3, r3) {
        return i2(e4, t4, n3, r3);
      }, "Array | Matrix, function, string": function(e4, t4, n3) {
        return i2(e4, t4, n3);
      }, "Matrix, function": function(e4, t4) {
        return i2(e4, t4, "dense");
      }, "Array, function": function(e4, t4) {
        return i2(e4, t4, "dense").toArray();
      }, "Array | Matrix, string, function": function(e4, t4, n3) {
        return i2(e4, n3, t4);
      }, "Array | Matrix, string, string, function": function(e4, t4, n3, r3) {
        return i2(e4, r3, t4, n3);
      } });
      function i2(e4, t4, i3, o2) {
        let a2;
        return a2 = void 0 !== o2 ? n2(i3, o2) : n2(i3), a2.resize(e4), a2.forEach(function(e5, n3) {
          const i4 = t4(n3);
          r2(i4) || a2.set(n3, i4);
        }), a2;
      }
    }), eo = "matrixFromRows", to = de(eo, ["typed", "matrix", "flatten", "size"], (e3) => {
      let { typed: t3, matrix: n2, flatten: r2, size: i2 } = e3;
      return t3(eo, { "...Array": function(e4) {
        return o2(e4);
      }, "...Matrix": function(e4) {
        return n2(o2(e4.map((e5) => e5.toArray())));
      } });
      function o2(e4) {
        if (0 === e4.length) throw new TypeError("At least one row is needed to construct a matrix.");
        const t4 = a2(e4[0]), n3 = [];
        for (const i3 of e4) {
          const e5 = a2(i3);
          if (e5 !== t4) throw new TypeError("The vectors had different length: " + (0 | t4) + " ≠ " + (0 | e5));
          n3.push(r2(i3));
        }
        return n3;
      }
      function a2(e4) {
        const t4 = i2(e4);
        if (1 === t4.length) return t4[0];
        if (2 === t4.length) {
          if (1 === t4[0]) return t4[1];
          if (1 === t4[1]) return t4[0];
          throw new TypeError("At least one of the arguments is not a vector.");
        }
        throw new TypeError("Only one- or two-dimensional vectors are supported.");
      }
    }), no = "matrixFromColumns", ro = de(no, ["typed", "matrix", "flatten", "size"], (e3) => {
      let { typed: t3, matrix: n2, flatten: r2, size: i2 } = e3;
      return t3(no, { "...Array": function(e4) {
        return o2(e4);
      }, "...Matrix": function(e4) {
        return n2(o2(e4.map((e5) => e5.toArray())));
      } });
      function o2(e4) {
        if (0 === e4.length) throw new TypeError("At least one column is needed to construct a matrix.");
        const t4 = a2(e4[0]), n3 = [];
        for (let e5 = 0; e5 < t4; e5++) n3[e5] = [];
        for (const i3 of e4) {
          const e5 = a2(i3);
          if (e5 !== t4) throw new TypeError("The vectors had different length: " + (0 | t4) + " ≠ " + (0 | e5));
          const o3 = r2(i3);
          for (let e6 = 0; e6 < t4; e6++) n3[e6].push(o3[e6]);
        }
        return n3;
      }
      function a2(e4) {
        const t4 = i2(e4);
        if (1 === t4.length) return t4[0];
        if (2 === t4.length) {
          if (1 === t4[0]) return t4[1];
          if (1 === t4[1]) return t4[0];
          throw new TypeError("At least one of the arguments is not a vector.");
        }
        throw new TypeError("Only one- or two-dimensional vectors are supported.");
      }
    }), io = "splitUnit", oo = de(io, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(io, { "Unit, Array": function(e4, t4) {
        return e4.splitUnit(t4);
      } });
    }), ao = "number", so = "number, number";
    function uo(e3) {
      return Math.abs(e3);
    }
    function co(e3, t3) {
      return e3 + t3;
    }
    function lo(e3, t3) {
      return e3 - t3;
    }
    function fo(e3, t3) {
      return e3 * t3;
    }
    function po(e3) {
      return -e3;
    }
    function mo(e3) {
      return e3;
    }
    function ho(e3) {
      return Ee(e3);
    }
    function go(e3) {
      return e3 * e3 * e3;
    }
    function yo(e3) {
      return Math.exp(e3);
    }
    function xo(e3) {
      return Ae(e3);
    }
    function bo(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Parameters in function lcm must be integer numbers");
      if (0 === e3 || 0 === t3) return 0;
      let n2;
      const r2 = e3 * t3;
      for (; 0 !== t3; ) n2 = t3, t3 = e3 % n2, e3 = n2;
      return Math.abs(r2 / e3);
    }
    function wo(e3, t3) {
      return t3 ? Math.log(e3) / Math.log(t3) : Math.log(e3);
    }
    function vo(e3) {
      return ve(e3);
    }
    function No(e3) {
      return we(e3);
    }
    function Eo(e3) {
      let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const n2 = t3 < 0;
      if (n2 && (t3 = -t3), 0 === t3) throw new Error("Root must be non-zero");
      if (e3 < 0 && Math.abs(t3) % 2 != 1) throw new Error("Root must be odd when a is negative.");
      if (0 === e3) return n2 ? 1 / 0 : 0;
      if (!isFinite(e3)) return n2 ? 0 : e3;
      let r2 = Math.pow(Math.abs(e3), 1 / t3);
      return r2 = e3 < 0 ? -r2 : r2, n2 ? 1 / r2 : r2;
    }
    function Ao(e3) {
      return be(e3);
    }
    function So(e3) {
      return e3 * e3;
    }
    function Mo(e3, t3) {
      let n2, r2, i2, o2, a2 = 0, s2 = 1, u2 = 1, c2 = 0;
      if (!ye(e3) || !ye(t3)) throw new Error("Parameters in function xgcd must be integer numbers");
      for (; t3; ) r2 = Math.floor(e3 / t3), i2 = e3 - r2 * t3, n2 = a2, a2 = s2 - r2 * a2, s2 = n2, n2 = u2, u2 = c2 - r2 * u2, c2 = n2, e3 = t3, t3 = i2;
      return o2 = e3 < 0 ? [-e3, -s2, -c2] : [e3, e3 ? s2 : 0, c2], o2;
    }
    function Co(e3, t3) {
      return e3 * e3 < 1 && t3 === 1 / 0 || e3 * e3 > 1 && t3 === -1 / 0 ? 0 : Math.pow(e3, t3);
    }
    function To(e3) {
      let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      if (!ye(t3) || t3 < 0 || t3 > 15) throw new Error("Number of decimals in function round must be an integer from 0 to 15 inclusive");
      return parseFloat(Be(e3, t3));
    }
    uo.signature = ao, co.signature = so, lo.signature = so, fo.signature = so, po.signature = ao, mo.signature = ao, ho.signature = ao, go.signature = ao, yo.signature = ao, xo.signature = ao, bo.signature = so, vo.signature = ao, No.signature = ao, Ao.signature = ao, So.signature = ao, Mo.signature = so, Co.signature = so;
    const Bo = "unaryMinus", Fo = de(Bo, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Bo, { number: po, "Complex | BigNumber | Fraction": (e4) => e4.neg(), bigint: (e4) => -e4, Unit: t3.referToSelf((e4) => (n2) => {
        const r2 = n2.clone();
        return r2.value = t3.find(e4, r2.valueType())(n2.value), r2;
      }), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)) });
    }), Do = "unaryPlus", Oo = de(Do, ["typed", "config", "numeric"], (e3) => {
      let { typed: t3, config: n2, numeric: r2 } = e3;
      return t3(Do, { number: mo, Complex: function(e4) {
        return e4;
      }, BigNumber: function(e4) {
        return e4;
      }, bigint: function(e4) {
        return e4;
      }, Fraction: function(e4) {
        return e4;
      }, Unit: function(e4) {
        return e4.clone();
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), boolean: function(e4) {
        return r2(e4 ? 1 : 0, n2.number);
      }, string: function(e4) {
        return r2(e4, xe(e4, n2));
      } });
    }), _o = de("abs", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("abs", { number: uo, "Complex | BigNumber | Fraction | Unit": (e4) => e4.abs(), bigint: (e4) => e4 < 0n ? -e4 : e4, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)) });
    }), zo = "mapSlices", Io = de(zo, ["typed", "isInteger"], (e3) => {
      let { typed: t3, isInteger: n2 } = e3;
      return t3(zo, { "Array | Matrix, number | BigNumber, function": function(e4, t4, r2) {
        if (!n2(t4)) throw new TypeError("Integer number expected for dimension");
        const i2 = Array.isArray(e4) ? wr(e4) : e4.size();
        if (t4 < 0 || t4 >= i2.length) throw new br(t4, i2.length);
        return E(e4) ? e4.create(qo(e4.valueOf(), t4, r2), e4.datatype()) : qo(e4, t4, r2);
      } });
    }, { formerly: "apply" });
    function qo(e3, t3, n2) {
      let r2, i2, o2;
      if (t3 <= 0) {
        if (Array.isArray(e3[0])) {
          for (o2 = function(e4) {
            const t4 = e4.length, n3 = e4[0].length;
            let r3, i3;
            const o3 = [];
            for (i3 = 0; i3 < n3; i3++) {
              const n4 = [];
              for (r3 = 0; r3 < t4; r3++) n4.push(e4[r3][i3]);
              o3.push(n4);
            }
            return o3;
          }(e3), i2 = [], r2 = 0; r2 < o2.length; r2++) i2[r2] = qo(o2[r2], t3 - 1, n2);
          return i2;
        }
        return n2(e3);
      }
      for (i2 = [], r2 = 0; r2 < e3.length; r2++) i2[r2] = qo(e3[r2], t3 - 1, n2);
      return i2;
    }
    const ko = "addScalar", Ro = de(ko, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(ko, { "number, number": co, "Complex, Complex": function(e4, t4) {
        return e4.add(t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return e4.plus(t4);
      }, "bigint, bigint": function(e4, t4) {
        return e4 + t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return e4.add(t4);
      }, "Unit, Unit": t3.referToSelf((e4) => (n2, r2) => {
        if (null === n2.value || void 0 === n2.value) throw new Error("Parameter x contains a unit with undefined value");
        if (null === r2.value || void 0 === r2.value) throw new Error("Parameter y contains a unit with undefined value");
        if (!n2.equalBase(r2)) throw new Error("Units do not match");
        const i2 = n2.clone();
        return i2.value = t3.find(e4, [i2.valueType(), r2.valueType()])(i2.value, r2.value), i2.fixPrefix = false, i2;
      }) });
    }), Po = "subtractScalar", Uo = de(Po, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Po, { "number, number": lo, "Complex, Complex": function(e4, t4) {
        return e4.sub(t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return e4.minus(t4);
      }, "bigint, bigint": function(e4, t4) {
        return e4 - t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return e4.sub(t4);
      }, "Unit, Unit": t3.referToSelf((e4) => (n2, r2) => {
        if (null === n2.value || void 0 === n2.value) throw new Error("Parameter x contains a unit with undefined value");
        if (null === r2.value || void 0 === r2.value) throw new Error("Parameter y contains a unit with undefined value");
        if (!n2.equalBase(r2)) throw new Error("Units do not match");
        const i2 = n2.clone();
        return i2.value = t3.find(e4, [i2.valueType(), r2.valueType()])(i2.value, r2.value), i2.fixPrefix = false, i2;
      }) });
    }), jo = "cbrt", Lo = de(jo, ["config", "typed", "isNegative", "unaryMinus", "matrix", "Complex", "BigNumber", "Fraction"], (e3) => {
      let { config: t3, typed: n2, isNegative: r2, unaryMinus: i2, matrix: o2, Complex: a2, BigNumber: s2, Fraction: u2 } = e3;
      return n2(jo, { number: ho, Complex: c2, "Complex, boolean": c2, BigNumber: function(e4) {
        return e4.cbrt();
      }, Unit: function(e4) {
        if (e4.value && x(e4.value)) {
          let t4 = e4.clone();
          return t4.value = 1, t4 = t4.pow(1 / 3), t4.value = c2(e4.value), t4;
        }
        {
          const t4 = r2(e4.value);
          let n3;
          t4 && (e4.value = i2(e4.value)), n3 = g(e4.value) ? new s2(1).div(3) : b(e4.value) ? new u2(1, 3) : 1 / 3;
          const o3 = e4.pow(n3);
          return t4 && (o3.value = i2(o3.value)), o3;
        }
      } });
      function c2(e4, n3) {
        const r3 = e4.arg() / 3, i3 = e4.abs(), s3 = new a2(ho(i3), 0).mul(new a2(0, r3).exp());
        if (n3) {
          const e5 = [s3, new a2(ho(i3), 0).mul(new a2(0, r3 + 2 * Math.PI / 3).exp()), new a2(ho(i3), 0).mul(new a2(0, r3 - 2 * Math.PI / 3).exp())];
          return "Array" === t3.matrix ? e5 : o2(e5);
        }
        return s3;
      }
    }), $o = de("matAlgo11xS0s", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2, o2) {
        const a2 = e4._values, s2 = e4._index, u2 = e4._ptr, c2 = e4._size, l2 = e4._datatype;
        if (!a2) throw new Error("Cannot perform operation on Pattern Sparse Matrix and Scalar value");
        const f2 = c2[0], p2 = c2[1];
        let m2, d2 = n2, h2 = 0, g2 = i2;
        "string" == typeof l2 && (m2 = l2, d2 = t3.find(n2, [m2, m2]), h2 = t3.convert(0, m2), r2 = t3.convert(r2, m2), g2 = t3.find(i2, [m2, m2]));
        const y2 = [], x2 = [], b2 = [];
        for (let e5 = 0; e5 < p2; e5++) {
          b2[e5] = x2.length;
          for (let t4 = u2[e5], n3 = u2[e5 + 1], i3 = t4; i3 < n3; i3++) {
            const e6 = s2[i3], t5 = o2 ? g2(r2, a2[i3]) : g2(a2[i3], r2);
            d2(t5, h2) || (x2.push(e6), y2.push(t5));
          }
        }
        return b2[p2] = x2.length, e4.createSparseMatrix({ values: y2, index: x2, ptr: b2, size: [f2, p2], datatype: m2 });
      };
    }), Ho = de("matAlgo12xSfs", ["typed", "DenseMatrix"], (e3) => {
      let { typed: t3, DenseMatrix: n2 } = e3;
      return function(e4, r2, i2, o2) {
        const a2 = e4._values, s2 = e4._index, u2 = e4._ptr, c2 = e4._size, l2 = e4._datatype;
        if (!a2) throw new Error("Cannot perform operation on Pattern Sparse Matrix and Scalar value");
        const f2 = c2[0], p2 = c2[1];
        let m2, d2 = i2;
        "string" == typeof l2 && (m2 = l2, r2 = t3.convert(r2, m2), d2 = t3.find(i2, [m2, m2]));
        const h2 = [], g2 = [], y2 = [];
        for (let e5 = 0; e5 < p2; e5++) {
          const t4 = e5 + 1;
          for (let n3 = u2[e5], r3 = u2[e5 + 1], i3 = n3; i3 < r3; i3++) {
            const e6 = s2[i3];
            g2[e6] = a2[i3], y2[e6] = t4;
          }
          for (let n3 = 0; n3 < f2; n3++) 0 === e5 && (h2[n3] = []), y2[n3] === t4 ? h2[n3][e5] = o2 ? d2(r2, g2[n3]) : d2(g2[n3], r2) : h2[n3][e5] = o2 ? d2(r2, 0) : d2(0, r2);
        }
        return new n2({ data: h2, size: [f2, p2], datatype: m2 });
      };
    }), Go = de("matAlgo14xDs", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return function(e4, r2, i2, o2) {
        const a2 = e4._data, s2 = e4._size, u2 = e4._datatype;
        let c2, l2 = i2;
        "string" == typeof u2 && (c2 = u2, r2 = t3.convert(r2, c2), l2 = t3.find(i2, [c2, c2]));
        const f2 = s2.length > 0 ? n2(l2, 0, s2, s2[0], a2, r2, o2) : [];
        return e4.createDenseMatrix({ data: f2, size: ae(s2), datatype: c2 });
      };
      function n2(e4, t4, r2, i2, o2, a2, s2) {
        const u2 = [];
        if (t4 === r2.length - 1) for (let t5 = 0; t5 < i2; t5++) u2[t5] = s2 ? e4(a2, o2[t5]) : e4(o2[t5], a2);
        else for (let c2 = 0; c2 < i2; c2++) u2[c2] = n2(e4, t4 + 1, r2, r2[t4 + 1], o2[c2], a2, s2);
        return u2;
      }
    }), Zo = "ceil", Vo = ["typed", "config", "round", "matrix", "equalScalar", "zeros", "DenseMatrix"], Wo = new Dn(10), Yo = de(Zo, ["typed", "config", "round"], (e3) => {
      let { typed: t3, config: n2, round: r2 } = e3;
      function i2(e4) {
        const t4 = Math.ceil(e4), i3 = r2(e4);
        return t4 === i3 ? t4 : _e(e4, i3, n2.relTol, n2.absTol) && !_e(e4, t4, n2.relTol, n2.absTol) ? i3 : t4;
      }
      return t3(Zo, { number: i2, "number, number": function(e4, t4) {
        if (!ye(t4)) throw new RangeError("number of decimals in function ceil must be an integer");
        if (t4 < 0 || t4 > 15) throw new RangeError("number of decimals in ceil number must be in range 0-15");
        const n3 = 10 ** t4;
        return i2(e4 * n3) / n3;
      } });
    }), Jo = de(Zo, Vo, (e3) => {
      let { typed: t3, config: n2, round: r2, matrix: i2, equalScalar: o2, zeros: a2, DenseMatrix: s2 } = e3;
      const u2 = $o({ typed: t3, equalScalar: o2 }), c2 = Ho({ typed: t3, DenseMatrix: s2 }), l2 = Go({ typed: t3 }), f2 = Yo({ typed: t3, config: n2, round: r2 });
      function p2(e4) {
        const t4 = (e5, t5) => xi(e5, t5, n2.relTol, n2.absTol), i3 = e4.ceil(), o3 = r2(e4);
        return i3.eq(o3) ? i3 : t4(e4, o3) && !t4(e4, i3) ? o3 : i3;
      }
      return t3("ceil", { number: f2.signatures.number, "number,number": f2.signatures["number,number"], Complex: function(e4) {
        return e4.ceil();
      }, "Complex, number": function(e4, t4) {
        return e4.ceil(t4);
      }, "Complex, BigNumber": function(e4, t4) {
        return e4.ceil(t4.toNumber());
      }, BigNumber: p2, "BigNumber, BigNumber": function(e4, t4) {
        const n3 = Wo.pow(t4);
        return p2(e4.mul(n3)).div(n3);
      }, bigint: (e4) => e4, "bigint, number": (e4, t4) => e4, "bigint, BigNumber": (e4, t4) => e4, Fraction: function(e4) {
        return e4.ceil();
      }, "Fraction, number": function(e4, t4) {
        return e4.ceil(t4);
      }, "Fraction, BigNumber": function(e4, t4) {
        return e4.ceil(t4.toNumber());
      }, "Unit, number, Unit": t3.referToSelf((e4) => function(t4, n3, r3) {
        const i3 = t4.toNumeric(r3);
        return r3.multiply(e4(i3, n3));
      }), "Unit, BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => e4(t4, n3.toNumber(), r3)), "Array | Matrix, number | BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => ui(t4, (t5) => e4(t5, n3, r3), true)), "Array | Matrix | Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4, 0, n3)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), "Array, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => ui(t4, (t5) => e4(t5, n3), true)), "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => u2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => l2(t4, n3, e4, false)), "number | Complex | Fraction | BigNumber, Array": t3.referToSelf((e4) => (t4, n3) => l2(i2(n3), t4, e4, true).valueOf()), "number | Complex | Fraction | BigNumber, Matrix": t3.referToSelf((e4) => (t4, n3) => o2(t4, 0) ? a2(n3.size(), n3.storage()) : "dense" === n3.storage() ? l2(n3, t4, e4, true) : c2(n3, t4, e4, true)) });
    }), Xo = "cube", Qo = de(Xo, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Xo, { number: go, Complex: function(e4) {
        return e4.mul(e4).mul(e4);
      }, BigNumber: function(e4) {
        return e4.times(e4).times(e4);
      }, bigint: function(e4) {
        return e4 * e4 * e4;
      }, Fraction: function(e4) {
        return e4.pow(3);
      }, Unit: function(e4) {
        return e4.pow(3);
      } });
    }), Ko = de("exp", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("exp", { number: yo, Complex: function(e4) {
        return e4.exp();
      }, BigNumber: function(e4) {
        return e4.exp();
      } });
    }), ea = "expm1", ta = de(ea, ["typed", "Complex"], (e3) => {
      let { typed: t3, Complex: n2 } = e3;
      return t3(ea, { number: xo, Complex: function(e4) {
        const t4 = Math.exp(e4.re);
        return new n2(t4 * Math.cos(e4.im) - 1, t4 * Math.sin(e4.im));
      }, BigNumber: function(e4) {
        return e4.exp().minus(1);
      } });
    }), na = "fix", ra = ["typed", "Complex", "matrix", "ceil", "floor", "equalScalar", "zeros", "DenseMatrix"], ia = de(na, ["typed", "ceil", "floor"], (e3) => {
      let { typed: t3, ceil: n2, floor: r2 } = e3;
      return t3(na, { number: function(e4) {
        return e4 > 0 ? r2(e4) : n2(e4);
      }, "number, number": function(e4, t4) {
        return e4 > 0 ? r2(e4, t4) : n2(e4, t4);
      } });
    }), oa = de(na, ra, (e3) => {
      let { typed: t3, Complex: n2, matrix: r2, ceil: i2, floor: o2, equalScalar: a2, zeros: s2, DenseMatrix: u2 } = e3;
      const c2 = Ho({ typed: t3, DenseMatrix: u2 }), l2 = Go({ typed: t3 }), f2 = ia({ typed: t3, ceil: i2, floor: o2 });
      return t3("fix", { number: f2.signatures.number, "number, number | BigNumber": f2.signatures["number,number"], Complex: function(e4) {
        return new n2(e4.re > 0 ? Math.floor(e4.re) : Math.ceil(e4.re), e4.im > 0 ? Math.floor(e4.im) : Math.ceil(e4.im));
      }, "Complex, number": function(e4, t4) {
        return new n2(e4.re > 0 ? o2(e4.re, t4) : i2(e4.re, t4), e4.im > 0 ? o2(e4.im, t4) : i2(e4.im, t4));
      }, "Complex, BigNumber": function(e4, t4) {
        const r3 = t4.toNumber();
        return new n2(e4.re > 0 ? o2(e4.re, r3) : i2(e4.re, r3), e4.im > 0 ? o2(e4.im, r3) : i2(e4.im, r3));
      }, BigNumber: function(e4) {
        return e4.isNegative() ? i2(e4) : o2(e4);
      }, "BigNumber, number | BigNumber": function(e4, t4) {
        return e4.isNegative() ? i2(e4, t4) : o2(e4, t4);
      }, bigint: (e4) => e4, "bigint, number": (e4, t4) => e4, "bigint, BigNumber": (e4, t4) => e4, Fraction: function(e4) {
        return e4.s < 0n ? e4.ceil() : e4.floor();
      }, "Fraction, number | BigNumber": function(e4, t4) {
        return e4.s < 0n ? i2(e4, t4) : o2(e4, t4);
      }, "Unit, number, Unit": t3.referToSelf((e4) => function(t4, n3, r3) {
        const i3 = t4.toNumeric(r3);
        return r3.multiply(e4(i3, n3));
      }), "Unit, BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => e4(t4, n3.toNumber(), r3)), "Array | Matrix, number | BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => ui(t4, (t5) => e4(t5, n3, r3), true)), "Array | Matrix | Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4, 0, n3)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), "Array | Matrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => ui(t4, (t5) => e4(t5, n3), true)), "number | Complex | Fraction | BigNumber, Array": t3.referToSelf((e4) => (t4, n3) => l2(r2(n3), t4, e4, true).valueOf()), "number | Complex | Fraction | BigNumber, Matrix": t3.referToSelf((e4) => (t4, n3) => a2(t4, 0) ? s2(n3.size(), n3.storage()) : "dense" === n3.storage() ? l2(n3, t4, e4, true) : c2(n3, t4, e4, true)) });
    }), aa = "floor", sa = ["typed", "config", "round", "matrix", "equalScalar", "zeros", "DenseMatrix"], ua = new Dn(10), ca = de(aa, ["typed", "config", "round"], (e3) => {
      let { typed: t3, config: n2, round: r2 } = e3;
      function i2(e4) {
        const t4 = Math.floor(e4), i3 = r2(e4);
        return t4 === i3 ? t4 : _e(e4, i3, n2.relTol, n2.absTol) && !_e(e4, t4, n2.relTol, n2.absTol) ? i3 : t4;
      }
      return t3(aa, { number: i2, "number, number": function(e4, t4) {
        if (!ye(t4)) throw new RangeError("number of decimals in function floor must be an integer");
        if (t4 < 0 || t4 > 15) throw new RangeError("number of decimals in floor number must be in range 0 - 15");
        const n3 = 10 ** t4;
        return i2(e4 * n3) / n3;
      } });
    }), la = de(aa, sa, (e3) => {
      let { typed: t3, config: n2, round: r2, matrix: i2, equalScalar: o2, zeros: a2, DenseMatrix: s2 } = e3;
      const u2 = $o({ typed: t3, equalScalar: o2 }), c2 = Ho({ typed: t3, DenseMatrix: s2 }), l2 = Go({ typed: t3 }), f2 = ca({ typed: t3, config: n2, round: r2 });
      function p2(e4) {
        const t4 = (e5, t5) => xi(e5, t5, n2.relTol, n2.absTol), i3 = e4.floor(), o3 = r2(e4);
        return i3.eq(o3) ? i3 : t4(e4, o3) && !t4(e4, i3) ? o3 : i3;
      }
      return t3("floor", { number: f2.signatures.number, "number,number": f2.signatures["number,number"], Complex: function(e4) {
        return e4.floor();
      }, "Complex, number": function(e4, t4) {
        return e4.floor(t4);
      }, "Complex, BigNumber": function(e4, t4) {
        return e4.floor(t4.toNumber());
      }, BigNumber: p2, "BigNumber, BigNumber": function(e4, t4) {
        const n3 = ua.pow(t4);
        return p2(e4.mul(n3)).div(n3);
      }, bigint: (e4) => e4, "bigint, number": (e4, t4) => e4, "bigint, BigNumber": (e4, t4) => e4, Fraction: function(e4) {
        return e4.floor();
      }, "Fraction, number": function(e4, t4) {
        return e4.floor(t4);
      }, "Fraction, BigNumber": function(e4, t4) {
        return e4.floor(t4.toNumber());
      }, "Unit, number, Unit": t3.referToSelf((e4) => function(t4, n3, r3) {
        const i3 = t4.toNumeric(r3);
        return r3.multiply(e4(i3, n3));
      }), "Unit, BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => e4(t4, n3.toNumber(), r3)), "Array | Matrix, number | BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => ui(t4, (t5) => e4(t5, n3, r3), true)), "Array | Matrix | Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4, 0, n3)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), "Array, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => ui(t4, (t5) => e4(t5, n3), true)), "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => u2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => l2(t4, n3, e4, false)), "number | Complex | Fraction | BigNumber, Array": t3.referToSelf((e4) => (t4, n3) => l2(i2(n3), t4, e4, true).valueOf()), "number | Complex | Fraction | BigNumber, Matrix": t3.referToSelf((e4) => (t4, n3) => o2(t4, 0) ? a2(n3.size(), n3.storage()) : "dense" === n3.storage() ? l2(n3, t4, e4, true) : c2(n3, t4, e4, true)) });
    }), fa = de("matAlgo02xDS0", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2, o2) {
        const a2 = e4._data, s2 = e4._size, u2 = e4._datatype || e4.getDataType(), c2 = r2._values, l2 = r2._index, f2 = r2._ptr, p2 = r2._size, m2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (s2.length !== p2.length) throw new xr(s2.length, p2.length);
        if (s2[0] !== p2[0] || s2[1] !== p2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + s2 + ") must match Matrix B (" + p2 + ")");
        if (!c2) throw new Error("Cannot perform operation on Dense Matrix and Pattern Sparse Matrix");
        const d2 = s2[0], h2 = s2[1];
        let g2, y2 = n2, x2 = 0, b2 = i2;
        "string" == typeof u2 && u2 === m2 && "mixed" !== u2 && (g2 = u2, y2 = t3.find(n2, [g2, g2]), x2 = t3.convert(0, g2), b2 = t3.find(i2, [g2, g2]));
        const w2 = [], v2 = [], N2 = [];
        for (let e5 = 0; e5 < h2; e5++) {
          N2[e5] = v2.length;
          for (let t4 = f2[e5], n3 = f2[e5 + 1], r3 = t4; r3 < n3; r3++) {
            const t5 = l2[r3], n4 = o2 ? b2(c2[r3], a2[t5][e5]) : b2(a2[t5][e5], c2[r3]);
            y2(n4, x2) || (v2.push(t5), w2.push(n4));
          }
        }
        return N2[h2] = v2.length, r2.createSparseMatrix({ values: w2, index: v2, ptr: N2, size: [d2, h2], datatype: u2 === e4._datatype && m2 === r2._datatype ? g2 : void 0 });
      };
    }), pa = de("matAlgo03xDSf", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return function(e4, n2, r2, i2) {
        const o2 = e4._data, a2 = e4._size, s2 = e4._datatype || e4.getDataType(), u2 = n2._values, c2 = n2._index, l2 = n2._ptr, f2 = n2._size, p2 = n2._datatype || void 0 === n2._data ? n2._datatype : n2.getDataType();
        if (a2.length !== f2.length) throw new xr(a2.length, f2.length);
        if (a2[0] !== f2[0] || a2[1] !== f2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + a2 + ") must match Matrix B (" + f2 + ")");
        if (!u2) throw new Error("Cannot perform operation on Dense Matrix and Pattern Sparse Matrix");
        const m2 = a2[0], d2 = a2[1];
        let h2, g2 = 0, y2 = r2;
        "string" == typeof s2 && s2 === p2 && "mixed" !== s2 && (h2 = s2, g2 = t3.convert(0, h2), y2 = t3.find(r2, [h2, h2]));
        const x2 = [];
        for (let e5 = 0; e5 < m2; e5++) x2[e5] = [];
        const b2 = [], w2 = [];
        for (let e5 = 0; e5 < d2; e5++) {
          const t4 = e5 + 1;
          for (let n3 = l2[e5], r3 = l2[e5 + 1], a3 = n3; a3 < r3; a3++) {
            const n4 = c2[a3];
            b2[n4] = i2 ? y2(u2[a3], o2[n4][e5]) : y2(o2[n4][e5], u2[a3]), w2[n4] = t4;
          }
          for (let n3 = 0; n3 < m2; n3++) w2[n3] === t4 ? x2[n3][e5] = b2[n3] : x2[n3][e5] = i2 ? y2(g2, o2[n3][e5]) : y2(o2[n3][e5], g2);
        }
        return e4.createDenseMatrix({ data: x2, size: [m2, d2], datatype: s2 === e4._datatype && p2 === n2._datatype ? h2 : void 0 });
      };
    }), ma = de("matAlgo05xSfSf", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._values, a2 = e4._index, s2 = e4._ptr, u2 = e4._size, c2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), l2 = r2._values, f2 = r2._index, p2 = r2._ptr, m2 = r2._size, d2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (u2.length !== m2.length) throw new xr(u2.length, m2.length);
        if (u2[0] !== m2[0] || u2[1] !== m2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + u2 + ") must match Matrix B (" + m2 + ")");
        const h2 = u2[0], g2 = u2[1];
        let y2, x2 = n2, b2 = 0, w2 = i2;
        "string" == typeof c2 && c2 === d2 && "mixed" !== c2 && (y2 = c2, x2 = t3.find(n2, [y2, y2]), b2 = t3.convert(0, y2), w2 = t3.find(i2, [y2, y2]));
        const v2 = o2 && l2 ? [] : void 0, N2 = [], E2 = [], A2 = v2 ? [] : void 0, S2 = v2 ? [] : void 0, M2 = [], C2 = [];
        let T2, B2, F2, D2;
        for (B2 = 0; B2 < g2; B2++) {
          E2[B2] = N2.length;
          const e5 = B2 + 1;
          for (F2 = s2[B2], D2 = s2[B2 + 1]; F2 < D2; F2++) T2 = a2[F2], N2.push(T2), M2[T2] = e5, A2 && (A2[T2] = o2[F2]);
          for (F2 = p2[B2], D2 = p2[B2 + 1]; F2 < D2; F2++) T2 = f2[F2], M2[T2] !== e5 && N2.push(T2), C2[T2] = e5, S2 && (S2[T2] = l2[F2]);
          if (v2) for (F2 = E2[B2]; F2 < N2.length; ) {
            T2 = N2[F2];
            const t4 = M2[T2], n3 = C2[T2];
            if (t4 === e5 || n3 === e5) {
              const r3 = w2(t4 === e5 ? A2[T2] : b2, n3 === e5 ? S2[T2] : b2);
              x2(r3, b2) ? N2.splice(F2, 1) : (v2.push(r3), F2++);
            }
          }
        }
        return E2[g2] = N2.length, e4.createSparseMatrix({ values: v2, index: N2, ptr: E2, size: [h2, g2], datatype: c2 === e4._datatype && d2 === r2._datatype ? y2 : void 0 });
      };
    }), da = de("matAlgo13xDD", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._data, a2 = e4._size, s2 = e4._datatype, u2 = r2._data, c2 = r2._size, l2 = r2._datatype, f2 = [];
        if (a2.length !== c2.length) throw new xr(a2.length, c2.length);
        for (let e5 = 0; e5 < a2.length; e5++) {
          if (a2[e5] !== c2[e5]) throw new RangeError("Dimension mismatch. Matrix A (" + a2 + ") must match Matrix B (" + c2 + ")");
          f2[e5] = a2[e5];
        }
        let p2, m2 = i2;
        "string" == typeof s2 && s2 === l2 && (p2 = s2, m2 = t3.find(i2, [p2, p2]));
        const d2 = f2.length > 0 ? n2(m2, 0, f2, f2[0], o2, u2) : [];
        return e4.createDenseMatrix({ data: d2, size: f2, datatype: p2 });
      };
      function n2(e4, t4, r2, i2, o2, a2) {
        const s2 = [];
        if (t4 === r2.length - 1) for (let t5 = 0; t5 < i2; t5++) s2[t5] = e4(o2[t5], a2[t5]);
        else for (let u2 = 0; u2 < i2; u2++) s2[u2] = n2(e4, t4 + 1, r2, r2[t4 + 1], o2[u2], a2[u2]);
        return s2;
      }
    });
    function ha(e3, t3) {
      if (ce(e3.size(), t3.size())) return [e3, t3];
      const n2 = Zr(e3.size(), t3.size());
      return [e3, t3].map((e4) => function(e5, t4) {
        return ce(e5.size(), t4) ? e5 : e5.create(Wr(e5.valueOf(), t4), e5.datatype());
      }(e4, n2));
    }
    const ga = de("matrixAlgorithmSuite", ["typed", "matrix"], (e3) => {
      let { typed: t3, matrix: n2 } = e3;
      const r2 = da({ typed: t3 }), i2 = Go({ typed: t3 });
      return function(e4) {
        const o2 = e4.elop, a2 = e4.SD || e4.DS;
        let s2;
        o2 ? (s2 = { "DenseMatrix, DenseMatrix": (e5, t4) => r2(...ha(e5, t4), o2), "Array, Array": (e5, t4) => r2(...ha(n2(e5), n2(t4)), o2).valueOf(), "Array, DenseMatrix": (e5, t4) => r2(...ha(n2(e5), t4), o2), "DenseMatrix, Array": (e5, t4) => r2(...ha(e5, n2(t4)), o2) }, e4.SS && (s2["SparseMatrix, SparseMatrix"] = (t4, n3) => e4.SS(...ha(t4, n3), o2, false)), e4.DS && (s2["DenseMatrix, SparseMatrix"] = (t4, n3) => e4.DS(...ha(t4, n3), o2, false), s2["Array, SparseMatrix"] = (t4, r3) => e4.DS(...ha(n2(t4), r3), o2, false)), a2 && (s2["SparseMatrix, DenseMatrix"] = (e5, t4) => a2(...ha(t4, e5), o2, true), s2["SparseMatrix, Array"] = (e5, t4) => a2(...ha(n2(t4), e5), o2, true))) : (s2 = { "DenseMatrix, DenseMatrix": t3.referToSelf((e5) => (t4, n3) => r2(...ha(t4, n3), e5)), "Array, Array": t3.referToSelf((e5) => (t4, i3) => r2(...ha(n2(t4), n2(i3)), e5).valueOf()), "Array, DenseMatrix": t3.referToSelf((e5) => (t4, i3) => r2(...ha(n2(t4), i3), e5)), "DenseMatrix, Array": t3.referToSelf((e5) => (t4, i3) => r2(...ha(t4, n2(i3)), e5)) }, e4.SS && (s2["SparseMatrix, SparseMatrix"] = t3.referToSelf((t4) => (n3, r3) => e4.SS(...ha(n3, r3), t4, false))), e4.DS && (s2["DenseMatrix, SparseMatrix"] = t3.referToSelf((t4) => (n3, r3) => e4.DS(...ha(n3, r3), t4, false)), s2["Array, SparseMatrix"] = t3.referToSelf((t4) => (r3, i3) => e4.DS(...ha(n2(r3), i3), t4, false))), a2 && (s2["SparseMatrix, DenseMatrix"] = t3.referToSelf((e5) => (t4, n3) => a2(...ha(n3, t4), e5, true)), s2["SparseMatrix, Array"] = t3.referToSelf((e5) => (t4, r3) => a2(...ha(n2(r3), t4), e5, true))));
        const u2 = e4.scalar || "any";
        (e4.Ds || e4.Ss) && (o2 ? (s2["DenseMatrix," + u2] = (e5, t4) => i2(e5, t4, o2, false), s2[u2 + ", DenseMatrix"] = (e5, t4) => i2(t4, e5, o2, true), s2["Array," + u2] = (e5, t4) => i2(n2(e5), t4, o2, false).valueOf(), s2[u2 + ", Array"] = (e5, t4) => i2(n2(t4), e5, o2, true).valueOf()) : (s2["DenseMatrix," + u2] = t3.referToSelf((e5) => (t4, n3) => i2(t4, n3, e5, false)), s2[u2 + ", DenseMatrix"] = t3.referToSelf((e5) => (t4, n3) => i2(n3, t4, e5, true)), s2["Array," + u2] = t3.referToSelf((e5) => (t4, r3) => i2(n2(t4), r3, e5, false).valueOf()), s2[u2 + ", Array"] = t3.referToSelf((e5) => (t4, r3) => i2(n2(r3), t4, e5, true).valueOf())));
        const c2 = void 0 !== e4.sS ? e4.sS : e4.Ss;
        return o2 ? (e4.Ss && (s2["SparseMatrix," + u2] = (t4, n3) => e4.Ss(t4, n3, o2, false)), c2 && (s2[u2 + ", SparseMatrix"] = (e5, t4) => c2(t4, e5, o2, true))) : (e4.Ss && (s2["SparseMatrix," + u2] = t3.referToSelf((t4) => (n3, r3) => e4.Ss(n3, r3, t4, false))), c2 && (s2[u2 + ", SparseMatrix"] = t3.referToSelf((e5) => (t4, n3) => c2(n3, t4, e5, true)))), o2 && o2.signatures && se(s2, o2.signatures), s2;
      };
    }), ya = de("mod", ["typed", "config", "round", "matrix", "equalScalar", "zeros", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, config: n2, round: r2, matrix: i2, equalScalar: o2, zeros: a2, DenseMatrix: s2, concat: u2 } = e3;
      const c2 = la({ typed: t3, config: n2, round: r2, matrix: i2, equalScalar: o2, zeros: a2, DenseMatrix: s2 }), l2 = fa({ typed: t3, equalScalar: o2 }), f2 = pa({ typed: t3 }), p2 = ma({ typed: t3, equalScalar: o2 }), m2 = $o({ typed: t3, equalScalar: o2 }), d2 = Ho({ typed: t3, DenseMatrix: s2 });
      return t3("mod", { "number, number": function(e4, t4) {
        return 0 === t4 ? e4 : e4 - t4 * c2(e4 / t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return t4.isZero() ? e4 : e4.sub(t4.mul(c2(e4.div(t4))));
      }, "bigint, bigint": function(e4, t4) {
        if (0n === t4) return e4;
        if (e4 < 0) {
          const n3 = e4 % t4;
          return 0n === n3 ? n3 : n3 + t4;
        }
        return e4 % t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return t4.equals(0) ? e4 : e4.sub(t4.mul(c2(e4.div(t4))));
      } }, ga({ typed: t3, matrix: i2, concat: u2 })({ SS: p2, DS: f2, SD: l2, Ss: m2, sS: d2 }));
    }), xa = de("matAlgo01xDSid", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return function(e4, n2, r2, i2) {
        const o2 = e4._data, a2 = e4._size, s2 = e4._datatype || e4.getDataType(), u2 = n2._values, c2 = n2._index, l2 = n2._ptr, f2 = n2._size, p2 = n2._datatype || void 0 === n2._data ? n2._datatype : n2.getDataType();
        if (a2.length !== f2.length) throw new xr(a2.length, f2.length);
        if (a2[0] !== f2[0] || a2[1] !== f2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + a2 + ") must match Matrix B (" + f2 + ")");
        if (!u2) throw new Error("Cannot perform operation on Dense Matrix and Pattern Sparse Matrix");
        const m2 = a2[0], d2 = a2[1], h2 = "string" == typeof s2 && "mixed" !== s2 && s2 === p2 ? s2 : void 0, g2 = h2 ? t3.find(r2, [h2, h2]) : r2;
        let y2, x2;
        const b2 = [];
        for (y2 = 0; y2 < m2; y2++) b2[y2] = [];
        const w2 = [], v2 = [];
        for (x2 = 0; x2 < d2; x2++) {
          const e5 = x2 + 1;
          for (let t4 = l2[x2], n3 = l2[x2 + 1], r3 = t4; r3 < n3; r3++) y2 = c2[r3], w2[y2] = i2 ? g2(u2[r3], o2[y2][x2]) : g2(o2[y2][x2], u2[r3]), v2[y2] = e5;
          for (y2 = 0; y2 < m2; y2++) v2[y2] === e5 ? b2[y2][x2] = w2[y2] : b2[y2][x2] = o2[y2][x2];
        }
        return e4.createDenseMatrix({ data: b2, size: [m2, d2], datatype: s2 === e4._datatype && p2 === n2._datatype ? h2 : void 0 });
      };
    }), ba = de("matAlgo04xSidSid", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._values, a2 = e4._index, s2 = e4._ptr, u2 = e4._size, c2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), l2 = r2._values, f2 = r2._index, p2 = r2._ptr, m2 = r2._size, d2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (u2.length !== m2.length) throw new xr(u2.length, m2.length);
        if (u2[0] !== m2[0] || u2[1] !== m2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + u2 + ") must match Matrix B (" + m2 + ")");
        const h2 = u2[0], g2 = u2[1];
        let y2, x2 = n2, b2 = 0, w2 = i2;
        "string" == typeof c2 && c2 === d2 && "mixed" !== c2 && (y2 = c2, x2 = t3.find(n2, [y2, y2]), b2 = t3.convert(0, y2), w2 = t3.find(i2, [y2, y2]));
        const v2 = o2 && l2 ? [] : void 0, N2 = [], E2 = [], A2 = o2 && l2 ? [] : void 0, S2 = o2 && l2 ? [] : void 0, M2 = [], C2 = [];
        let T2, B2, F2, D2, O2;
        for (B2 = 0; B2 < g2; B2++) {
          E2[B2] = N2.length;
          const e5 = B2 + 1;
          for (D2 = s2[B2], O2 = s2[B2 + 1], F2 = D2; F2 < O2; F2++) T2 = a2[F2], N2.push(T2), M2[T2] = e5, A2 && (A2[T2] = o2[F2]);
          for (D2 = p2[B2], O2 = p2[B2 + 1], F2 = D2; F2 < O2; F2++) if (T2 = f2[F2], M2[T2] === e5) {
            if (A2) {
              const e6 = w2(A2[T2], l2[F2]);
              x2(e6, b2) ? M2[T2] = null : A2[T2] = e6;
            }
          } else N2.push(T2), C2[T2] = e5, S2 && (S2[T2] = l2[F2]);
          if (A2 && S2) for (F2 = E2[B2]; F2 < N2.length; ) T2 = N2[F2], M2[T2] === e5 ? (v2[F2] = A2[T2], F2++) : C2[T2] === e5 ? (v2[F2] = S2[T2], F2++) : N2.splice(F2, 1);
        }
        return E2[g2] = N2.length, e4.createSparseMatrix({ values: v2, index: N2, ptr: E2, size: [h2, g2], datatype: c2 === e4._datatype && d2 === r2._datatype ? y2 : void 0 });
      };
    }), wa = de("matAlgo10xSids", ["typed", "DenseMatrix"], (e3) => {
      let { typed: t3, DenseMatrix: n2 } = e3;
      return function(e4, r2, i2, o2) {
        const a2 = e4._values, s2 = e4._index, u2 = e4._ptr, c2 = e4._size, l2 = e4._datatype;
        if (!a2) throw new Error("Cannot perform operation on Pattern Sparse Matrix and Scalar value");
        const f2 = c2[0], p2 = c2[1];
        let m2, d2 = i2;
        "string" == typeof l2 && (m2 = l2, r2 = t3.convert(r2, m2), d2 = t3.find(i2, [m2, m2]));
        const h2 = [], g2 = [], y2 = [];
        for (let e5 = 0; e5 < p2; e5++) {
          const t4 = e5 + 1;
          for (let n3 = u2[e5], r3 = u2[e5 + 1], i3 = n3; i3 < r3; i3++) {
            const e6 = s2[i3];
            g2[e6] = a2[i3], y2[e6] = t4;
          }
          for (let n3 = 0; n3 < f2; n3++) 0 === e5 && (h2[n3] = []), y2[n3] === t4 ? h2[n3][e5] = o2 ? d2(r2, g2[n3]) : d2(g2[n3], r2) : h2[n3][e5] = r2;
        }
        return new n2({ data: h2, size: [f2, p2], datatype: m2 });
      };
    });
    function va(e3, t3, n2, r2) {
      if (!(this instanceof va)) throw new SyntaxError("Constructor must be called with the new operator");
      this.fn = e3, this.count = t3, this.min = n2, this.max = r2, this.message = "Wrong number of arguments in function " + e3 + " (" + t3 + " provided, " + n2 + (null != r2 ? "-" + r2 : "") + " expected)", this.stack = new Error().stack;
    }
    va.prototype = new Error(), va.prototype.constructor = Error, va.prototype.name = "ArgumentsError", va.prototype.isArgumentsError = true;
    const Na = "number | BigNumber | Fraction | Matrix | Array", Ea = `${Na}, ${Na}, ...${Na}`;
    function Aa(e3) {
      return !e3.some((e4) => Array.isArray(e4));
    }
    const Sa = de("gcd", ["typed", "config", "round", "matrix", "equalScalar", "zeros", "BigNumber", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, config: r2, round: i2, equalScalar: o2, zeros: a2, BigNumber: s2, DenseMatrix: u2, concat: c2 } = e3;
      const l2 = ya({ typed: t3, config: r2, round: i2, matrix: n2, equalScalar: o2, zeros: a2, DenseMatrix: u2, concat: c2 }), f2 = xa({ typed: t3 }), p2 = ba({ typed: t3, equalScalar: o2 }), m2 = wa({ typed: t3, DenseMatrix: u2 });
      return t3("gcd", { "number, number": function(e4, t4) {
        if (!ye(e4) || !ye(t4)) throw new Error("Parameters in function gcd must be integer numbers");
        let n3;
        for (; 0 !== t4; ) n3 = l2(e4, t4), e4 = t4, t4 = n3;
        return e4 < 0 ? -e4 : e4;
      }, "BigNumber, BigNumber": function(e4, t4) {
        if (!e4.isInt() || !t4.isInt()) throw new Error("Parameters in function gcd must be integer numbers");
        const n3 = new s2(0);
        for (; !t4.isZero(); ) {
          const n4 = l2(e4, t4);
          e4 = t4, t4 = n4;
        }
        return e4.lt(n3) ? e4.neg() : e4;
      }, "Fraction, Fraction": (e4, t4) => e4.gcd(t4) }, ga({ typed: t3, matrix: n2, concat: c2 })({ SS: p2, DS: f2, Ss: m2 }), { [Ea]: t3.referToSelf((e4) => (t4, n3, r3) => {
        let i3 = e4(t4, n3);
        for (let t5 = 0; t5 < r3.length; t5++) i3 = e4(i3, r3[t5]);
        return i3;
      }), Array: t3.referToSelf((e4) => (t4) => {
        if (1 === t4.length && Array.isArray(t4[0]) && Aa(t4[0])) return e4(...t4[0]);
        if (Aa(t4)) return e4(...t4);
        throw new va("gcd() supports only 1d matrices!");
      }), Matrix: t3.referToSelf((e4) => (t4) => e4(t4.toArray())) });
    }), Ma = de("matAlgo06xS0S0", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._values, a2 = e4._size, s2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), u2 = r2._values, c2 = r2._size, l2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (a2.length !== c2.length) throw new xr(a2.length, c2.length);
        if (a2[0] !== c2[0] || a2[1] !== c2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + a2 + ") must match Matrix B (" + c2 + ")");
        const f2 = a2[0], p2 = a2[1];
        let m2, d2 = n2, h2 = 0, g2 = i2;
        "string" == typeof s2 && s2 === l2 && "mixed" !== s2 && (m2 = s2, d2 = t3.find(n2, [m2, m2]), h2 = t3.convert(0, m2), g2 = t3.find(i2, [m2, m2]));
        const y2 = o2 && u2 ? [] : void 0, x2 = [], b2 = [], w2 = y2 ? [] : void 0, v2 = [], N2 = [];
        for (let t4 = 0; t4 < p2; t4++) {
          b2[t4] = x2.length;
          const n3 = t4 + 1;
          if (fi(e4, t4, v2, w2, N2, n3, x2, g2), fi(r2, t4, v2, w2, N2, n3, x2, g2), w2) {
            let e5 = b2[t4];
            for (; e5 < x2.length; ) {
              const t5 = x2[e5];
              if (N2[t5] === n3) {
                const n4 = w2[t5];
                d2(n4, h2) ? x2.splice(e5, 1) : (y2.push(n4), e5++);
              } else x2.splice(e5, 1);
            }
          } else {
            let e5 = b2[t4];
            for (; e5 < x2.length; ) N2[x2[e5]] !== n3 ? x2.splice(e5, 1) : e5++;
          }
        }
        return b2[p2] = x2.length, e4.createSparseMatrix({ values: y2, index: x2, ptr: b2, size: [f2, p2], datatype: s2 === e4._datatype && l2 === r2._datatype ? m2 : void 0 });
      };
    }), Ca = de("lcm", ["typed", "matrix", "equalScalar", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, concat: i2 } = e3;
      const o2 = fa({ typed: t3, equalScalar: r2 }), a2 = Ma({ typed: t3, equalScalar: r2 }), s2 = $o({ typed: t3, equalScalar: r2 }), u2 = ga({ typed: t3, matrix: n2, concat: i2 }), c2 = "number | BigNumber | Fraction | Matrix | Array", l2 = {};
      return l2[`${c2}, ${c2}, ...${c2}`] = t3.referToSelf((e4) => (t4, n3, r3) => {
        let i3 = e4(t4, n3);
        for (let t5 = 0; t5 < r3.length; t5++) i3 = e4(i3, r3[t5]);
        return i3;
      }), t3("lcm", { "number, number": bo, "BigNumber, BigNumber": function(e4, t4) {
        if (!e4.isInt() || !t4.isInt()) throw new Error("Parameters in function lcm must be integer numbers");
        if (e4.isZero()) return e4;
        if (t4.isZero()) return t4;
        const n3 = e4.times(t4);
        for (; !t4.isZero(); ) {
          const n4 = t4;
          t4 = e4.mod(n4), e4 = n4;
        }
        return n3.div(e4).abs();
      }, "Fraction, Fraction": (e4, t4) => e4.lcm(t4) }, u2({ SS: a2, DS: o2, Ss: s2 }), l2);
    });
    function Ta(e3, t3, n2, r2) {
      return function(i2) {
        if (i2 > 0 || n2.predictable) {
          if (i2 <= 0) return NaN;
          const n3 = i2.toString(16), r3 = n3.substring(0, 15);
          return e3 * (n3.length - r3.length) + t3(Number("0x" + r3));
        }
        return r2(i2.toNumber());
      };
    }
    const Ba = "log10", Fa = ["typed", "config", "Complex"], Da = vo(16), Oa = de(Ba, Fa, (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      function i2(e4) {
        return e4.log().div(Math.LN10);
      }
      function o2(e4) {
        return i2(new r2(e4, 0));
      }
      return t3(Ba, { number: function(e4) {
        return e4 >= 0 || n2.predictable ? vo(e4) : o2(e4);
      }, bigint: Ta(Da, vo, n2, o2), Complex: i2, BigNumber: function(e4) {
        return !e4.isNegative() || n2.predictable ? e4.log() : o2(e4.toNumber());
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), _a = "log2", za = de(_a, ["typed", "config", "Complex"], (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      function i2(e4) {
        return o2(new r2(e4, 0));
      }
      return t3(_a, { number: function(e4) {
        return e4 >= 0 || n2.predictable ? No(e4) : i2(e4);
      }, bigint: Ta(4, No, n2, i2), Complex: o2, BigNumber: function(e4) {
        return !e4.isNegative() || n2.predictable ? e4.log(2) : i2(e4.toNumber());
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
      function o2(e4) {
        const t4 = Math.sqrt(e4.re * e4.re + e4.im * e4.im);
        return new r2(Math.log2 ? Math.log2(t4) : Math.log(t4) / Math.LN2, Math.atan2(e4.im, e4.re) / Math.LN2);
      }
    }), Ia = de("multiplyScalar", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("multiplyScalar", { "number, number": fo, "Complex, Complex": function(e4, t4) {
        return e4.mul(t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return e4.times(t4);
      }, "bigint, bigint": function(e4, t4) {
        return e4 * t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return e4.mul(t4);
      }, "number | Fraction | BigNumber | Complex, Unit": (e4, t4) => t4.multiply(e4), "Unit, number | Fraction | BigNumber | Complex | Unit": (e4, t4) => e4.multiply(t4) });
    }), qa = "multiply", ka = de(qa, ["typed", "matrix", "addScalar", "multiplyScalar", "equalScalar", "dot"], (e3) => {
      let { typed: t3, matrix: n2, addScalar: r2, multiplyScalar: i2, equalScalar: o2, dot: a2 } = e3;
      const s2 = $o({ typed: t3, equalScalar: o2 }), u2 = Go({ typed: t3 });
      function c2(e4, t4) {
        switch (e4.length) {
          case 1:
            switch (t4.length) {
              case 1:
                if (e4[0] !== t4[0]) throw new RangeError("Dimension mismatch in multiplication. Vectors must have the same length");
                break;
              case 2:
                if (e4[0] !== t4[0]) throw new RangeError("Dimension mismatch in multiplication. Vector length (" + e4[0] + ") must match Matrix rows (" + t4[0] + ")");
                break;
              default:
                throw new Error("Can only multiply a 1 or 2 dimensional matrix (Matrix B has " + t4.length + " dimensions)");
            }
            break;
          case 2:
            switch (t4.length) {
              case 1:
                if (e4[1] !== t4[0]) throw new RangeError("Dimension mismatch in multiplication. Matrix columns (" + e4[1] + ") must match Vector length (" + t4[0] + ")");
                break;
              case 2:
                if (e4[1] !== t4[0]) throw new RangeError("Dimension mismatch in multiplication. Matrix A columns (" + e4[1] + ") must match Matrix B rows (" + t4[0] + ")");
                break;
              default:
                throw new Error("Can only multiply a 1 or 2 dimensional matrix (Matrix B has " + t4.length + " dimensions)");
            }
            break;
          default:
            throw new Error("Can only multiply a 1 or 2 dimensional matrix (Matrix A has " + e4.length + " dimensions)");
        }
      }
      const l2 = t3("_multiplyMatrixVector", { "DenseMatrix, any": function(e4, n3) {
        const o3 = e4._data, a3 = e4._size, s3 = e4._datatype || e4.getDataType(), u3 = n3._data, c3 = n3._datatype || n3.getDataType(), l3 = a3[0], f3 = a3[1];
        let p2, m2 = r2, d2 = i2;
        s3 && c3 && s3 === c3 && "string" == typeof s3 && "mixed" !== s3 && (p2 = s3, m2 = t3.find(r2, [p2, p2]), d2 = t3.find(i2, [p2, p2]));
        const h2 = [];
        for (let e5 = 0; e5 < l3; e5++) {
          const t4 = o3[e5];
          let n4 = d2(t4[0], u3[0]);
          for (let e6 = 1; e6 < f3; e6++) n4 = m2(n4, d2(t4[e6], u3[e6]));
          h2[e5] = n4;
        }
        return e4.createDenseMatrix({ data: h2, size: [l3], datatype: s3 === e4._datatype && c3 === n3._datatype ? p2 : void 0 });
      }, "SparseMatrix, any": function(e4, n3) {
        const a3 = e4._values, s3 = e4._index, u3 = e4._ptr, c3 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType();
        if (!a3) throw new Error("Cannot multiply Pattern only Matrix times Dense Matrix");
        const l3 = n3._data, f3 = n3._datatype || n3.getDataType(), p2 = e4._size[0], m2 = n3._size[0], d2 = [], h2 = [], g2 = [];
        let y2, x2 = r2, b2 = i2, w2 = o2, v2 = 0;
        c3 && f3 && c3 === f3 && "string" == typeof c3 && "mixed" !== c3 && (y2 = c3, x2 = t3.find(r2, [y2, y2]), b2 = t3.find(i2, [y2, y2]), w2 = t3.find(o2, [y2, y2]), v2 = t3.convert(0, y2));
        const N2 = [], E2 = [];
        g2[0] = 0;
        for (let e5 = 0; e5 < m2; e5++) {
          const t4 = l3[e5];
          if (!w2(t4, v2)) for (let n4 = u3[e5], r3 = u3[e5 + 1], i3 = n4; i3 < r3; i3++) {
            const e6 = s3[i3];
            E2[e6] ? N2[e6] = x2(N2[e6], b2(t4, a3[i3])) : (E2[e6] = true, h2.push(e6), N2[e6] = b2(t4, a3[i3]));
          }
        }
        for (let e5 = h2.length, t4 = 0; t4 < e5; t4++) {
          const e6 = h2[t4];
          d2[t4] = N2[e6];
        }
        return g2[1] = h2.length, e4.createSparseMatrix({ values: d2, index: h2, ptr: g2, size: [p2, 1], datatype: c3 === e4._datatype && f3 === n3._datatype ? y2 : void 0 });
      } }), f2 = t3("_multiplyMatrixMatrix", { "DenseMatrix, DenseMatrix": function(e4, n3) {
        const o3 = e4._data, a3 = e4._size, s3 = e4._datatype || e4.getDataType(), u3 = n3._data, c3 = n3._size, l3 = n3._datatype || n3.getDataType(), f3 = a3[0], p2 = a3[1], m2 = c3[1];
        let d2, h2 = r2, g2 = i2;
        s3 && l3 && s3 === l3 && "string" == typeof s3 && "mixed" !== s3 && "mixed" !== s3 && (d2 = s3, h2 = t3.find(r2, [d2, d2]), g2 = t3.find(i2, [d2, d2]));
        const y2 = [];
        for (let e5 = 0; e5 < f3; e5++) {
          const t4 = o3[e5];
          y2[e5] = [];
          for (let n4 = 0; n4 < m2; n4++) {
            let r3 = g2(t4[0], u3[0][n4]);
            for (let e6 = 1; e6 < p2; e6++) r3 = h2(r3, g2(t4[e6], u3[e6][n4]));
            y2[e5][n4] = r3;
          }
        }
        return e4.createDenseMatrix({ data: y2, size: [f3, m2], datatype: s3 === e4._datatype && l3 === n3._datatype ? d2 : void 0 });
      }, "DenseMatrix, SparseMatrix": function(e4, n3) {
        const a3 = e4._data, s3 = e4._size, u3 = e4._datatype || e4.getDataType(), c3 = n3._values, l3 = n3._index, f3 = n3._ptr, p2 = n3._size, m2 = n3._datatype || void 0 === n3._data ? n3._datatype : n3.getDataType();
        if (!c3) throw new Error("Cannot multiply Dense Matrix times Pattern only Matrix");
        const d2 = s3[0], h2 = p2[1];
        let g2, y2 = r2, x2 = i2, b2 = o2, w2 = 0;
        u3 && m2 && u3 === m2 && "string" == typeof u3 && "mixed" !== u3 && (g2 = u3, y2 = t3.find(r2, [g2, g2]), x2 = t3.find(i2, [g2, g2]), b2 = t3.find(o2, [g2, g2]), w2 = t3.convert(0, g2));
        const v2 = [], N2 = [], E2 = [], A2 = n3.createSparseMatrix({ values: v2, index: N2, ptr: E2, size: [d2, h2], datatype: u3 === e4._datatype && m2 === n3._datatype ? g2 : void 0 });
        for (let e5 = 0; e5 < h2; e5++) {
          E2[e5] = N2.length;
          const t4 = f3[e5], n4 = f3[e5 + 1];
          if (n4 > t4) {
            let e6 = 0;
            for (let r3 = 0; r3 < d2; r3++) {
              const i3 = r3 + 1;
              let o3;
              for (let s4 = t4; s4 < n4; s4++) {
                const t5 = l3[s4];
                e6 !== i3 ? (o3 = x2(a3[r3][t5], c3[s4]), e6 = i3) : o3 = y2(o3, x2(a3[r3][t5], c3[s4]));
              }
              e6 !== i3 || b2(o3, w2) || (N2.push(r3), v2.push(o3));
            }
          }
        }
        return E2[h2] = N2.length, A2;
      }, "SparseMatrix, DenseMatrix": function(e4, n3) {
        const a3 = e4._values, s3 = e4._index, u3 = e4._ptr, c3 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType();
        if (!a3) throw new Error("Cannot multiply Pattern only Matrix times Dense Matrix");
        const l3 = n3._data, f3 = n3._datatype || n3.getDataType(), p2 = e4._size[0], m2 = n3._size[0], d2 = n3._size[1];
        let h2, g2 = r2, y2 = i2, x2 = o2, b2 = 0;
        c3 && f3 && c3 === f3 && "string" == typeof c3 && "mixed" !== c3 && (h2 = c3, g2 = t3.find(r2, [h2, h2]), y2 = t3.find(i2, [h2, h2]), x2 = t3.find(o2, [h2, h2]), b2 = t3.convert(0, h2));
        const w2 = [], v2 = [], N2 = [], E2 = e4.createSparseMatrix({ values: w2, index: v2, ptr: N2, size: [p2, d2], datatype: c3 === e4._datatype && f3 === n3._datatype ? h2 : void 0 }), A2 = [], S2 = [];
        for (let e5 = 0; e5 < d2; e5++) {
          N2[e5] = v2.length;
          const t4 = e5 + 1;
          for (let n4 = 0; n4 < m2; n4++) {
            const r3 = l3[n4][e5];
            if (!x2(r3, b2)) for (let e6 = u3[n4], i3 = u3[n4 + 1], o3 = e6; o3 < i3; o3++) {
              const e7 = s3[o3];
              S2[e7] !== t4 ? (S2[e7] = t4, v2.push(e7), A2[e7] = y2(r3, a3[o3])) : A2[e7] = g2(A2[e7], y2(r3, a3[o3]));
            }
          }
          for (let t5 = N2[e5], n4 = v2.length, r3 = t5; r3 < n4; r3++) {
            const e6 = v2[r3];
            w2[r3] = A2[e6];
          }
        }
        return N2[d2] = v2.length, E2;
      }, "SparseMatrix, SparseMatrix": function(e4, n3) {
        const o3 = e4._values, a3 = e4._index, s3 = e4._ptr, u3 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), c3 = n3._values, l3 = n3._index, f3 = n3._ptr, p2 = n3._datatype || void 0 === n3._data ? n3._datatype : n3.getDataType(), m2 = e4._size[0], d2 = n3._size[1], h2 = o3 && c3;
        let g2, y2 = r2, x2 = i2;
        u3 && p2 && u3 === p2 && "string" == typeof u3 && "mixed" !== u3 && (g2 = u3, y2 = t3.find(r2, [g2, g2]), x2 = t3.find(i2, [g2, g2]));
        const b2 = h2 ? [] : void 0, w2 = [], v2 = [], N2 = e4.createSparseMatrix({ values: b2, index: w2, ptr: v2, size: [m2, d2], datatype: u3 === e4._datatype && p2 === n3._datatype ? g2 : void 0 }), E2 = h2 ? [] : void 0, A2 = [];
        let S2, M2, C2, T2, B2, F2, D2, O2;
        for (let e5 = 0; e5 < d2; e5++) {
          v2[e5] = w2.length;
          const t4 = e5 + 1;
          for (B2 = f3[e5], F2 = f3[e5 + 1], T2 = B2; T2 < F2; T2++) if (O2 = l3[T2], h2) for (M2 = s3[O2], C2 = s3[O2 + 1], S2 = M2; S2 < C2; S2++) D2 = a3[S2], A2[D2] !== t4 ? (A2[D2] = t4, w2.push(D2), E2[D2] = x2(c3[T2], o3[S2])) : E2[D2] = y2(E2[D2], x2(c3[T2], o3[S2]));
          else for (M2 = s3[O2], C2 = s3[O2 + 1], S2 = M2; S2 < C2; S2++) D2 = a3[S2], A2[D2] !== t4 && (A2[D2] = t4, w2.push(D2));
          if (h2) for (let t5 = v2[e5], n4 = w2.length, r3 = t5; r3 < n4; r3++) {
            const e6 = w2[r3];
            b2[r3] = E2[e6];
          }
        }
        return v2[d2] = w2.length, N2;
      } });
      return t3(qa, i2, { "Array, Array": t3.referTo("Matrix, Matrix", (e4) => (t4, r3) => {
        c2(wr(t4), wr(r3));
        const i3 = e4(n2(t4), n2(r3));
        return E(i3) ? i3.valueOf() : i3;
      }), "Matrix, Matrix": function(e4, n3) {
        const o3 = e4.size(), s3 = n3.size();
        return c2(o3, s3), 1 === o3.length ? 1 === s3.length ? function(e5, t4, n4) {
          if (0 === n4) throw new Error("Cannot multiply two empty vectors");
          return a2(e5, t4);
        }(e4, n3, o3[0]) : function(e5, n4) {
          if ("dense" !== n4.storage()) throw new Error("Support for SparseMatrix not implemented");
          return function(e6, n5) {
            const o4 = e6._data, a3 = e6._size, s4 = e6._datatype || e6.getDataType(), u3 = n5._data, c3 = n5._size, l3 = n5._datatype || n5.getDataType(), f3 = a3[0], p2 = c3[1];
            let m2, d2 = r2, h2 = i2;
            s4 && l3 && s4 === l3 && "string" == typeof s4 && "mixed" !== s4 && (m2 = s4, d2 = t3.find(r2, [m2, m2]), h2 = t3.find(i2, [m2, m2]));
            const g2 = [];
            for (let e7 = 0; e7 < p2; e7++) {
              let t4 = h2(o4[0], u3[0][e7]);
              for (let n6 = 1; n6 < f3; n6++) t4 = d2(t4, h2(o4[n6], u3[n6][e7]));
              g2[e7] = t4;
            }
            return e6.createDenseMatrix({ data: g2, size: [p2], datatype: s4 === e6._datatype && l3 === n5._datatype ? m2 : void 0 });
          }(e5, n4);
        }(e4, n3) : 1 === s3.length ? l2(e4, n3) : f2(e4, n3);
      }, "Matrix, Array": t3.referTo("Matrix,Matrix", (e4) => (t4, r3) => e4(t4, n2(r3))), "Array, Matrix": t3.referToSelf((e4) => (t4, r3) => e4(n2(t4, r3.storage()), r3)), "SparseMatrix, any": function(e4, t4) {
        return s2(e4, t4, i2, false);
      }, "DenseMatrix, any": function(e4, t4) {
        return u2(e4, t4, i2, false);
      }, "any, SparseMatrix": function(e4, t4) {
        return s2(t4, e4, i2, true);
      }, "any, DenseMatrix": function(e4, t4) {
        return u2(t4, e4, i2, true);
      }, "Array, any": function(e4, t4) {
        return u2(n2(e4), t4, i2, false).valueOf();
      }, "any, Array": function(e4, t4) {
        return u2(n2(t4), e4, i2, true).valueOf();
      }, "any, any": i2, "any, any, ...any": t3.referToSelf((e4) => (t4, n3, r3) => {
        let i3 = e4(t4, n3);
        for (let t5 = 0; t5 < r3.length; t5++) i3 = e4(i3, r3[t5]);
        return i3;
      }) });
    }), Ra = "nthRoot", Pa = de(Ra, ["typed", "matrix", "equalScalar", "BigNumber", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, BigNumber: i2, concat: o2 } = e3;
      const a2 = xa({ typed: t3 }), s2 = fa({ typed: t3, equalScalar: r2 }), u2 = Ma({ typed: t3, equalScalar: r2 }), c2 = $o({ typed: t3, equalScalar: r2 }), l2 = ga({ typed: t3, matrix: n2, concat: o2 });
      function f2() {
        throw new Error("Complex number not supported in function nthRoot. Use nthRoots instead.");
      }
      return t3(Ra, { number: Eo, "number, number": Eo, BigNumber: (e4) => p2(e4, new i2(2)), "BigNumber, BigNumber": p2, Complex: f2, "Complex, number": f2, Array: t3.referTo("DenseMatrix,number", (e4) => (t4) => e4(n2(t4), 2).valueOf()), DenseMatrix: t3.referTo("DenseMatrix,number", (e4) => (t4) => e4(t4, 2)), SparseMatrix: t3.referTo("SparseMatrix,number", (e4) => (t4) => e4(t4, 2)), "SparseMatrix, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => {
        if (1 === n3.density()) return u2(t4, n3, e4);
        throw new Error("Root must be non-zero");
      }), "DenseMatrix, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => {
        if (1 === n3.density()) return a2(t4, n3, e4, false);
        throw new Error("Root must be non-zero");
      }), "Array, SparseMatrix": t3.referTo("DenseMatrix,SparseMatrix", (e4) => (t4, r3) => e4(n2(t4), r3)), "number | BigNumber, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => {
        if (1 === n3.density()) return c2(n3, t4, e4, true);
        throw new Error("Root must be non-zero");
      }) }, l2({ scalar: "number | BigNumber", SD: s2, Ss: c2, sS: false }));
      function p2(e4, t4) {
        const n3 = i2.precision, r3 = i2.clone({ precision: n3 + 2 }), o3 = new i2(0), a3 = new r3(1), s3 = t4.isNegative();
        if (s3 && (t4 = t4.neg()), t4.isZero()) throw new Error("Root must be non-zero");
        if (e4.isNegative() && !t4.abs().mod(2).equals(1)) throw new Error("Root must be odd when a is negative.");
        if (e4.isZero()) return s3 ? new r3(1 / 0) : 0;
        if (!e4.isFinite()) return s3 ? o3 : e4;
        let u3 = e4.abs().pow(a3.div(t4));
        return u3 = e4.isNeg() ? u3.neg() : u3, new i2((s3 ? a3.div(u3) : u3).toPrecision(n3));
      }
    }), Ua = "sign", ja = de(Ua, ["typed", "BigNumber", "Fraction", "complex"], (e3) => {
      let { typed: t3, BigNumber: n2, complex: r2, Fraction: i2 } = e3;
      return t3(Ua, { number: Ao, Complex: function(e4) {
        return 0 === e4.im ? r2(Ao(e4.re)) : e4.sign();
      }, BigNumber: function(e4) {
        return new n2(e4.cmp(0));
      }, bigint: function(e4) {
        return e4 > 0n ? 1n : e4 < 0n ? -1n : 0n;
      }, Fraction: function(e4) {
        return 0n === e4.n ? new i2(0) : new i2(e4.s);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), Unit: t3.referToSelf((e4) => (n3) => {
        if (!n3._isDerived() && 0 !== n3.units[0].unit.offset) throw new TypeError("sign is ambiguous for units with offset");
        return t3.find(e4, n3.valueType())(n3.value);
      }) });
    }), La = de("sqrt", ["config", "typed", "Complex"], (e3) => {
      let { config: t3, typed: n2, Complex: r2 } = e3;
      return n2("sqrt", { number: i2, Complex: function(e4) {
        return e4.sqrt();
      }, BigNumber: function(e4) {
        return !e4.isNegative() || t3.predictable ? e4.sqrt() : i2(e4.toNumber());
      }, Unit: function(e4) {
        return e4.pow(0.5);
      } });
      function i2(e4) {
        return isNaN(e4) ? NaN : e4 >= 0 || t3.predictable ? Math.sqrt(e4) : new r2(e4, 0).sqrt();
      }
    }), $a = "square", Ha = de($a, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3($a, { number: So, Complex: function(e4) {
        return e4.mul(e4);
      }, BigNumber: function(e4) {
        return e4.times(e4);
      }, bigint: function(e4) {
        return e4 * e4;
      }, Fraction: function(e4) {
        return e4.mul(e4);
      }, Unit: function(e4) {
        return e4.pow(2);
      } });
    }), Ga = "subtract", Za = de(Ga, ["typed", "matrix", "equalScalar", "subtractScalar", "unaryMinus", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, subtractScalar: i2, unaryMinus: o2, DenseMatrix: a2, concat: s2 } = e3;
      const u2 = xa({ typed: t3 }), c2 = pa({ typed: t3 }), l2 = ma({ typed: t3, equalScalar: r2 }), f2 = wa({ typed: t3, DenseMatrix: a2 }), p2 = Ho({ typed: t3, DenseMatrix: a2 }), m2 = ga({ typed: t3, matrix: n2, concat: s2 });
      return t3(Ga, { "any, any": i2 }, m2({ elop: i2, SS: l2, DS: u2, SD: c2, Ss: p2, sS: f2 }));
    }), Va = "xgcd", Wa = de(Va, ["typed", "config", "matrix", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, BigNumber: i2 } = e3;
      return t3(Va, { "number, number": function(e4, t4) {
        const i3 = Mo(e4, t4);
        return "Array" === n2.matrix ? i3 : r2(i3);
      }, "BigNumber, BigNumber": function(e4, t4) {
        let o2, a2, s2;
        const u2 = new i2(0), c2 = new i2(1);
        let l2, f2 = u2, p2 = c2, m2 = c2, d2 = u2;
        if (!e4.isInt() || !t4.isInt()) throw new Error("Parameters in function xgcd must be integer numbers");
        for (; !t4.isZero(); ) a2 = e4.div(t4).floor(), s2 = e4.mod(t4), o2 = f2, f2 = p2.minus(a2.times(f2)), p2 = o2, o2 = m2, m2 = d2.minus(a2.times(m2)), d2 = o2, e4 = t4, t4 = s2;
        return l2 = e4.lt(u2) ? [e4.neg(), p2.neg(), d2.neg()] : [e4, e4.isZero() ? 0 : p2, d2], "Array" === n2.matrix ? l2 : r2(l2);
      } });
    }), Ya = "invmod", Ja = de(Ya, ["typed", "config", "BigNumber", "xgcd", "equal", "smaller", "mod", "add", "isInteger"], (e3) => {
      let { typed: t3, config: n2, BigNumber: r2, xgcd: i2, equal: o2, smaller: a2, mod: s2, add: u2, isInteger: c2 } = e3;
      return t3(Ya, { "number, number": l2, "BigNumber, BigNumber": l2 });
      function l2(e4, t4) {
        if (!c2(e4) || !c2(t4)) throw new Error("Parameters in function invmod must be integer numbers");
        if (e4 = s2(e4, t4), o2(t4, 0)) throw new Error("Divisor must be non zero");
        let n3 = i2(e4, t4);
        n3 = n3.valueOf();
        let [l3, f2] = n3;
        return o2(l3, r2(1)) ? (f2 = s2(f2, t4), a2(f2, r2(0)) && (f2 = u2(f2, t4)), f2) : NaN;
      }
    }), Xa = de("matAlgo09xS0Sf", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._values, a2 = e4._index, s2 = e4._ptr, u2 = e4._size, c2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), l2 = r2._values, f2 = r2._index, p2 = r2._ptr, m2 = r2._size, d2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (u2.length !== m2.length) throw new xr(u2.length, m2.length);
        if (u2[0] !== m2[0] || u2[1] !== m2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + u2 + ") must match Matrix B (" + m2 + ")");
        const h2 = u2[0], g2 = u2[1];
        let y2, x2 = n2, b2 = 0, w2 = i2;
        "string" == typeof c2 && c2 === d2 && "mixed" !== c2 && (y2 = c2, x2 = t3.find(n2, [y2, y2]), b2 = t3.convert(0, y2), w2 = t3.find(i2, [y2, y2]));
        const v2 = o2 && l2 ? [] : void 0, N2 = [], E2 = [], A2 = v2 ? [] : void 0, S2 = [];
        let M2, C2, T2, B2, F2;
        for (C2 = 0; C2 < g2; C2++) {
          E2[C2] = N2.length;
          const e5 = C2 + 1;
          if (A2) for (B2 = p2[C2], F2 = p2[C2 + 1], T2 = B2; T2 < F2; T2++) M2 = f2[T2], S2[M2] = e5, A2[M2] = l2[T2];
          for (B2 = s2[C2], F2 = s2[C2 + 1], T2 = B2; T2 < F2; T2++) if (M2 = a2[T2], A2) {
            const t4 = S2[M2] === e5 ? A2[M2] : b2, n3 = w2(o2[T2], t4);
            x2(n3, b2) || (N2.push(M2), v2.push(n3));
          } else N2.push(M2);
        }
        return E2[g2] = N2.length, e4.createSparseMatrix({ values: v2, index: N2, ptr: E2, size: [h2, g2], datatype: c2 === e4._datatype && d2 === r2._datatype ? y2 : void 0 });
      };
    }), Qa = "dotMultiply", Ka = de(Qa, ["typed", "matrix", "equalScalar", "multiplyScalar", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, multiplyScalar: i2, concat: o2 } = e3;
      const a2 = fa({ typed: t3, equalScalar: r2 }), s2 = Xa({ typed: t3, equalScalar: r2 }), u2 = $o({ typed: t3, equalScalar: r2 }), c2 = ga({ typed: t3, matrix: n2, concat: o2 });
      return t3(Qa, c2({ elop: i2, SS: s2, DS: a2, Ss: u2 }));
    });
    function es(e3, t3) {
      if (e3.isFinite() && !e3.isInteger() || t3.isFinite() && !t3.isInteger()) throw new Error("Integers expected in function bitAnd");
      const n2 = e3.constructor;
      if (e3.isNaN() || t3.isNaN()) return new n2(NaN);
      if (e3.isZero() || t3.eq(-1) || e3.eq(t3)) return e3;
      if (t3.isZero() || e3.eq(-1)) return t3;
      if (!e3.isFinite() || !t3.isFinite()) {
        if (!e3.isFinite() && !t3.isFinite()) return e3.isNegative() === t3.isNegative() ? e3 : new n2(0);
        if (!e3.isFinite()) return t3.isNegative() ? e3 : e3.isNegative() ? new n2(0) : t3;
        if (!t3.isFinite()) return e3.isNegative() ? t3 : t3.isNegative() ? new n2(0) : e3;
      }
      return rs(e3, t3, function(e4, t4) {
        return e4 & t4;
      });
    }
    function ts(e3) {
      if (e3.isFinite() && !e3.isInteger()) throw new Error("Integer expected in function bitNot");
      const t3 = e3.constructor, n2 = t3.precision;
      t3.config({ precision: 1e9 });
      const r2 = e3.plus(new t3(1));
      return r2.s = -r2.s || null, t3.config({ precision: n2 }), r2;
    }
    function ns(e3, t3) {
      if (e3.isFinite() && !e3.isInteger() || t3.isFinite() && !t3.isInteger()) throw new Error("Integers expected in function bitOr");
      const n2 = e3.constructor;
      if (e3.isNaN() || t3.isNaN()) return new n2(NaN);
      const r2 = new n2(-1);
      return e3.isZero() || t3.eq(r2) || e3.eq(t3) ? t3 : t3.isZero() || e3.eq(r2) ? e3 : e3.isFinite() && t3.isFinite() ? rs(e3, t3, function(e4, t4) {
        return e4 | t4;
      }) : !e3.isFinite() && !e3.isNegative() && t3.isNegative() || e3.isNegative() && !t3.isNegative() && !t3.isFinite() ? r2 : e3.isNegative() && t3.isNegative() ? e3.isFinite() ? e3 : t3 : e3.isFinite() ? t3 : e3;
    }
    function rs(e3, t3, n2) {
      const r2 = e3.constructor;
      let i2, o2;
      const a2 = +(e3.s < 0), s2 = +(t3.s < 0);
      if (a2) {
        i2 = is(ts(e3));
        for (let e4 = 0; e4 < i2.length; ++e4) i2[e4] ^= 1;
      } else i2 = is(e3);
      if (s2) {
        o2 = is(ts(t3));
        for (let e4 = 0; e4 < o2.length; ++e4) o2[e4] ^= 1;
      } else o2 = is(t3);
      let u2, c2, l2;
      i2.length <= o2.length ? (u2 = i2, c2 = o2, l2 = a2) : (u2 = o2, c2 = i2, l2 = s2);
      let f2 = u2.length, p2 = c2.length;
      const m2 = 1 ^ n2(a2, s2);
      let d2 = new r2(1 ^ m2), h2 = new r2(1);
      const g2 = new r2(2), y2 = r2.precision;
      for (r2.config({ precision: 1e9 }); f2 > 0; ) n2(u2[--f2], c2[--p2]) === m2 && (d2 = d2.plus(h2)), h2 = h2.times(g2);
      for (; p2 > 0; ) n2(l2, c2[--p2]) === m2 && (d2 = d2.plus(h2)), h2 = h2.times(g2);
      return r2.config({ precision: y2 }), 0 === m2 && (d2.s = -d2.s), d2;
    }
    function is(e3) {
      const t3 = e3.d;
      let n2 = t3[0] + "";
      for (let e4 = 1; e4 < t3.length; ++e4) {
        let r3 = t3[e4] + "";
        for (let e5 = 7 - r3.length; e5--; ) r3 = "0" + r3;
        n2 += r3;
      }
      let r2 = n2.length;
      for (; "0" === n2.charAt(r2); ) r2--;
      let i2 = e3.e, o2 = n2.slice(0, r2 + 1 || 1);
      const a2 = o2.length;
      if (i2 > 0) if (++i2 > a2) for (i2 -= a2; i2--; ) o2 += "0";
      else i2 < a2 && (o2 = o2.slice(0, i2) + "." + o2.slice(i2));
      const s2 = [0];
      for (let e4 = 0; e4 < o2.length; ) {
        let t4 = s2.length;
        for (; t4--; ) s2[t4] *= 10;
        s2[0] += parseInt(o2.charAt(e4++));
        for (let e5 = 0; e5 < s2.length; ++e5) s2[e5] > 1 && (null !== s2[e5 + 1] && void 0 !== s2[e5 + 1] || (s2[e5 + 1] = 0), s2[e5 + 1] += s2[e5] >> 1, s2[e5] &= 1);
      }
      return s2.reverse();
    }
    function os(e3, t3) {
      if (e3.isFinite() && !e3.isInteger() || t3.isFinite() && !t3.isInteger()) throw new Error("Integers expected in function bitXor");
      const n2 = e3.constructor;
      if (e3.isNaN() || t3.isNaN()) return new n2(NaN);
      if (e3.isZero()) return t3;
      if (t3.isZero()) return e3;
      if (e3.eq(t3)) return new n2(0);
      const r2 = new n2(-1);
      return e3.eq(r2) ? ts(t3) : t3.eq(r2) ? ts(e3) : e3.isFinite() && t3.isFinite() ? rs(e3, t3, function(e4, t4) {
        return e4 ^ t4;
      }) : e3.isFinite() || t3.isFinite() ? new n2(e3.isNegative() === t3.isNegative() ? 1 / 0 : -1 / 0) : r2;
    }
    function as(e3, t3) {
      if (e3.isFinite() && !e3.isInteger() || t3.isFinite() && !t3.isInteger()) throw new Error("Integers expected in function leftShift");
      const n2 = e3.constructor;
      return e3.isNaN() || t3.isNaN() || t3.isNegative() && !t3.isZero() ? new n2(NaN) : e3.isZero() || t3.isZero() ? e3 : e3.isFinite() || t3.isFinite() ? t3.lt(55) ? e3.times(Math.pow(2, t3.toNumber()) + "") : e3.times(new n2(2).pow(t3)) : new n2(NaN);
    }
    function ss(e3, t3) {
      if (e3.isFinite() && !e3.isInteger() || t3.isFinite() && !t3.isInteger()) throw new Error("Integers expected in function rightArithShift");
      const n2 = e3.constructor;
      return e3.isNaN() || t3.isNaN() || t3.isNegative() && !t3.isZero() ? new n2(NaN) : e3.isZero() || t3.isZero() ? e3 : t3.isFinite() ? t3.lt(55) ? e3.div(Math.pow(2, t3.toNumber()) + "").floor() : e3.div(new n2(2).pow(t3)).floor() : e3.isNegative() ? new n2(-1) : e3.isFinite() ? new n2(0) : new n2(NaN);
    }
    const us = "number, number";
    function cs(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function bitAnd");
      return e3 & t3;
    }
    function ls(e3) {
      if (!ye(e3)) throw new Error("Integer expected in function bitNot");
      return ~e3;
    }
    function fs(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function bitOr");
      return e3 | t3;
    }
    function ps(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function bitXor");
      return e3 ^ t3;
    }
    function ms(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function leftShift");
      return e3 << t3;
    }
    function ds(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function rightArithShift");
      return e3 >> t3;
    }
    function hs(e3, t3) {
      if (!ye(e3) || !ye(t3)) throw new Error("Integers expected in function rightLogShift");
      return e3 >>> t3;
    }
    cs.signature = us, ls.signature = "number", fs.signature = us, ps.signature = us, ms.signature = us, ds.signature = us, hs.signature = us;
    const gs = "bitAnd", ys = de(gs, ["typed", "matrix", "equalScalar", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, concat: i2 } = e3;
      const o2 = fa({ typed: t3, equalScalar: r2 }), a2 = Ma({ typed: t3, equalScalar: r2 }), s2 = $o({ typed: t3, equalScalar: r2 }), u2 = ga({ typed: t3, matrix: n2, concat: i2 });
      return t3(gs, { "number, number": cs, "BigNumber, BigNumber": es, "bigint, bigint": (e4, t4) => e4 & t4 }, u2({ SS: a2, DS: o2, Ss: s2 }));
    }), xs = "bitNot", bs = de(xs, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(xs, { number: ls, BigNumber: ts, bigint: (e4) => ~e4, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), ws = "bitOr", vs = de(ws, ["typed", "matrix", "equalScalar", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 } = e3;
      const a2 = xa({ typed: t3 }), s2 = ba({ typed: t3, equalScalar: r2 }), u2 = wa({ typed: t3, DenseMatrix: i2 }), c2 = ga({ typed: t3, matrix: n2, concat: o2 });
      return t3(ws, { "number, number": fs, "BigNumber, BigNumber": ns, "bigint, bigint": (e4, t4) => e4 | t4 }, c2({ SS: s2, DS: a2, Ss: u2 }));
    }), Ns = de("matAlgo07xSSf", ["typed", "SparseMatrix"], (e3) => {
      let { typed: t3, SparseMatrix: n2 } = e3;
      return function(e4, i2, o2) {
        const a2 = e4._size, s2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), u2 = i2._size, c2 = i2._datatype || void 0 === i2._data ? i2._datatype : i2.getDataType();
        if (a2.length !== u2.length) throw new xr(a2.length, u2.length);
        if (a2[0] !== u2[0] || a2[1] !== u2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + a2 + ") must match Matrix B (" + u2 + ")");
        const l2 = a2[0], f2 = a2[1];
        let p2, m2 = 0, d2 = o2;
        "string" == typeof s2 && s2 === c2 && "mixed" !== s2 && (p2 = s2, m2 = t3.convert(0, p2), d2 = t3.find(o2, [p2, p2]));
        const h2 = [], g2 = [], y2 = new Array(f2 + 1).fill(0), x2 = [], b2 = [], w2 = [], v2 = [];
        for (let t4 = 0; t4 < f2; t4++) {
          const n3 = t4 + 1;
          let o3 = 0;
          r2(e4, t4, w2, x2, n3), r2(i2, t4, v2, b2, n3);
          for (let e5 = 0; e5 < l2; e5++) {
            const t5 = d2(w2[e5] === n3 ? x2[e5] : m2, v2[e5] === n3 ? b2[e5] : m2);
            0 !== t5 && false !== t5 && (g2.push(e5), h2.push(t5), o3++);
          }
          y2[t4 + 1] = y2[t4] + o3;
        }
        return new n2({ values: h2, index: g2, ptr: y2, size: [l2, f2], datatype: s2 === e4._datatype && c2 === i2._datatype ? p2 : void 0 });
      };
      function r2(e4, t4, n3, r3, i2) {
        const o2 = e4._values, a2 = e4._index, s2 = e4._ptr;
        for (let e5 = s2[t4], u2 = s2[t4 + 1]; e5 < u2; e5++) {
          const t5 = a2[e5];
          n3[t5] = i2, r3[t5] = o2[e5];
        }
      }
    }), Es = "bitXor", As = de(Es, ["typed", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, DenseMatrix: r2, concat: i2, SparseMatrix: o2 } = e3;
      const a2 = pa({ typed: t3 }), s2 = Ns({ typed: t3, SparseMatrix: o2 }), u2 = Ho({ typed: t3, DenseMatrix: r2 }), c2 = ga({ typed: t3, matrix: n2, concat: i2 });
      return t3(Es, { "number, number": ps, "BigNumber, BigNumber": os, "bigint, bigint": (e4, t4) => e4 ^ t4 }, c2({ SS: s2, DS: a2, Ss: u2 }));
    }), Ss = de("arg", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("arg", { number: function(e4) {
        return Math.atan2(0, e4);
      }, BigNumber: function(e4) {
        return e4.constructor.atan2(0, e4);
      }, Complex: function(e4) {
        return e4.arg();
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Ms = "conj", Cs = de(Ms, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Ms, { "number | BigNumber | Fraction": (e4) => e4, Complex: (e4) => e4.conjugate(), Unit: t3.referToSelf((e4) => (t4) => new t4.constructor(e4(t4.toNumeric()), t4.formatUnits())), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Ts = de("im", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("im", { number: () => 0, "BigNumber | Fraction": (e4) => e4.mul(0), Complex: (e4) => e4.im, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Bs = de("re", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("re", { "number | BigNumber | Fraction": (e4) => e4, Complex: (e4) => e4.re, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Fs = "number, number";
    function Ds(e3) {
      return !e3;
    }
    function Os(e3, t3) {
      return !(!e3 && !t3);
    }
    function _s(e3, t3) {
      return !!e3 != !!t3;
    }
    function zs(e3, t3) {
      return !(!e3 || !t3);
    }
    Ds.signature = "number", Os.signature = Fs, _s.signature = Fs, zs.signature = Fs;
    const Is = de("not", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("not", { "null | undefined": () => true, number: Ds, Complex: function(e4) {
        return 0 === e4.re && 0 === e4.im;
      }, BigNumber: function(e4) {
        return e4.isZero() || e4.isNaN();
      }, bigint: (e4) => !e4, Unit: t3.referToSelf((e4) => (n2) => t3.find(e4, n2.valueType())(n2.value)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), qs = "nullish", ks = de(qs, ["typed", "matrix", "size", "flatten", "deepEqual"], (e3) => {
      let { typed: t3, matrix: n2, size: r2, flatten: i2, deepEqual: o2 } = e3;
      const a2 = pa({ typed: t3 }), s2 = Go({ typed: t3 }), u2 = da({ typed: t3 });
      return t3(qs, { "number|bigint|Complex|BigNumber|Fraction|Unit|string|boolean|SparseMatrix, any": (e4, t4) => e4, "null, any": (e4, t4) => t4, "undefined, any": (e4, t4) => t4, "SparseMatrix, Array | Matrix": (e4, t4) => {
        const n3 = r2(e4), i3 = r2(t4);
        if (o2(n3, i3)) return e4;
        throw new xr(n3, i3);
      }, "DenseMatrix, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => u2(t4, n3, e4)), "DenseMatrix, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => a2(t4, n3, e4, false)), "DenseMatrix, Array": t3.referToSelf((e4) => (t4, r3) => u2(t4, n2(r3), e4)), "DenseMatrix, any": t3.referToSelf((e4) => (t4, n3) => s2(t4, n3, e4, false)), "Array, Array": t3.referToSelf((e4) => (t4, r3) => u2(n2(t4), n2(r3), e4).valueOf()), "Array, DenseMatrix": t3.referToSelf((e4) => (t4, r3) => u2(n2(t4), r3, e4)), "Array, SparseMatrix": t3.referToSelf((e4) => (t4, r3) => a2(n2(t4), r3, e4, false)), "Array, any": t3.referToSelf((e4) => (t4, r3) => s2(n2(t4), r3, e4, false).valueOf()) });
    }), Rs = de("or", ["typed", "matrix", "equalScalar", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 } = e3;
      const a2 = pa({ typed: t3 }), s2 = ma({ typed: t3, equalScalar: r2 }), u2 = Ho({ typed: t3, DenseMatrix: i2 }), c2 = ga({ typed: t3, matrix: n2, concat: o2 });
      return t3("or", { "number, number": Os, "Complex, Complex": function(e4, t4) {
        return 0 !== e4.re || 0 !== e4.im || 0 !== t4.re || 0 !== t4.im;
      }, "BigNumber, BigNumber": function(e4, t4) {
        return !e4.isZero() && !e4.isNaN() || !t4.isZero() && !t4.isNaN();
      }, "bigint, bigint": Os, "Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4.value || 0, n3.value || 0)) }, c2({ SS: s2, DS: a2, Ss: u2 }));
    }), Ps = de("xor", ["typed", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, DenseMatrix: r2, concat: i2, SparseMatrix: o2 } = e3;
      const a2 = pa({ typed: t3 }), s2 = Ns({ typed: t3, SparseMatrix: o2 }), u2 = Ho({ typed: t3, DenseMatrix: r2 }), c2 = ga({ typed: t3, matrix: n2, concat: i2 });
      return t3("xor", { "number, number": _s, "Complex, Complex": function(e4, t4) {
        return (0 !== e4.re || 0 !== e4.im) != (0 !== t4.re || 0 !== t4.im);
      }, "bigint, bigint": _s, "BigNumber, BigNumber": function(e4, t4) {
        return (!e4.isZero() && !e4.isNaN()) != (!t4.isZero() && !t4.isNaN());
      }, "Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4.value || 0, n3.value || 0)) }, c2({ SS: s2, DS: a2, Ss: u2 }));
    }), Us = "concat", js = de(Us, ["typed", "matrix", "isInteger"], (e3) => {
      let { typed: t3, matrix: n2, isInteger: r2 } = e3;
      return t3(Us, { "...Array | Matrix | number | BigNumber": function(e4) {
        let t4;
        const i2 = e4.length;
        let o2, a2 = -1, s2 = false;
        const u2 = [];
        for (t4 = 0; t4 < i2; t4++) {
          const n3 = e4[t4];
          if (E(n3) && (s2 = true), h(n3) || g(n3)) {
            if (t4 !== i2 - 1) throw new Error("Dimension must be specified as last argument");
            if (o2 = a2, a2 = n3.valueOf(), !r2(a2)) throw new TypeError("Integer number expected for dimension");
            if (a2 < 0 || t4 > 0 && a2 > o2) throw new br(a2, o2 + 1);
          } else {
            const e5 = ae(n3).valueOf(), r3 = wr(e5);
            if (u2[t4] = e5, o2 = a2, a2 = r3.length - 1, t4 > 0 && a2 !== o2) throw new xr(o2 + 1, a2 + 1);
          }
        }
        if (0 === u2.length) throw new SyntaxError("At least one matrix expected");
        let c2 = u2.shift();
        for (; u2.length; ) c2 = Gr(c2, u2.shift(), a2);
        return s2 ? n2(c2) : c2;
      }, "...string": function(e4) {
        return e4.join("");
      } });
    }), Ls = "column", $s = de(Ls, ["typed", "Index", "matrix", "range"], (e3) => {
      let { typed: t3, Index: n2, matrix: r2, range: i2 } = e3;
      return t3(Ls, { "Matrix, number": o2, "Array, number": function(e4, t4) {
        return o2(r2(ae(e4)), t4).valueOf();
      } });
      function o2(e4, t4) {
        if (2 !== e4.size().length) throw new Error("Only two dimensional matrix is supported");
        Ar(t4, e4.size()[1]);
        const o3 = i2(0, e4.size()[0]), a2 = new n2(o3, [t4]), s2 = e4.subset(a2);
        return E(s2) ? s2 : r2([[s2]]);
      }
    }), Hs = "count", Gs = de(Hs, ["typed", "size", "prod"], (e3) => {
      let { typed: t3, size: n2, prod: r2 } = e3;
      return t3(Hs, { string: function(e4) {
        return e4.length;
      }, "Matrix | Array": function(e4) {
        return r2(n2(e4));
      } });
    }), Zs = "cross", Vs = de(Zs, ["typed", "matrix", "subtract", "multiply"], (e3) => {
      let { typed: t3, matrix: n2, subtract: r2, multiply: i2 } = e3;
      return t3(Zs, { "Matrix, Matrix": function(e4, t4) {
        return n2(o2(e4.toArray(), t4.toArray()));
      }, "Matrix, Array": function(e4, t4) {
        return n2(o2(e4.toArray(), t4));
      }, "Array, Matrix": function(e4, t4) {
        return n2(o2(e4, t4.toArray()));
      }, "Array, Array": o2 });
      function o2(e4, t4) {
        const n3 = Math.max(wr(e4).length, wr(t4).length);
        e4 = Dr(e4), t4 = Dr(t4);
        const o3 = wr(e4), a2 = wr(t4);
        if (1 !== o3.length || 1 !== a2.length || 3 !== o3[0] || 3 !== a2[0]) throw new RangeError("Vectors with length 3 expected (Size A = [" + o3.join(", ") + "], B = [" + a2.join(", ") + "])");
        const s2 = [r2(i2(e4[1], t4[2]), i2(e4[2], t4[1])), r2(i2(e4[2], t4[0]), i2(e4[0], t4[2])), r2(i2(e4[0], t4[1]), i2(e4[1], t4[0]))];
        return n3 > 1 ? [s2] : s2;
      }
    }), Ws = "diag", Ys = de(Ws, ["typed", "matrix", "DenseMatrix", "SparseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, DenseMatrix: r2, SparseMatrix: i2 } = e3;
      return t3(Ws, { Array: function(e4) {
        return o2(e4, 0, wr(e4), null);
      }, "Array, number": function(e4, t4) {
        return o2(e4, t4, wr(e4), null);
      }, "Array, BigNumber": function(e4, t4) {
        return o2(e4, t4.toNumber(), wr(e4), null);
      }, "Array, string": function(e4, t4) {
        return o2(e4, 0, wr(e4), t4);
      }, "Array, number, string": function(e4, t4, n3) {
        return o2(e4, t4, wr(e4), n3);
      }, "Array, BigNumber, string": function(e4, t4, n3) {
        return o2(e4, t4.toNumber(), wr(e4), n3);
      }, Matrix: function(e4) {
        return o2(e4, 0, e4.size(), e4.storage());
      }, "Matrix, number": function(e4, t4) {
        return o2(e4, t4, e4.size(), e4.storage());
      }, "Matrix, BigNumber": function(e4, t4) {
        return o2(e4, t4.toNumber(), e4.size(), e4.storage());
      }, "Matrix, string": function(e4, t4) {
        return o2(e4, 0, e4.size(), t4);
      }, "Matrix, number, string": function(e4, t4, n3) {
        return o2(e4, t4, e4.size(), n3);
      }, "Matrix, BigNumber, string": function(e4, t4, n3) {
        return o2(e4, t4.toNumber(), e4.size(), n3);
      } });
      function o2(e4, t4, o3, a2) {
        if (!ye(t4)) throw new TypeError("Second parameter in function diag must be an integer");
        const s2 = t4 > 0 ? t4 : 0, u2 = t4 < 0 ? -t4 : 0;
        switch (o3.length) {
          case 1:
            return function(e5, t5, n3, o4, a3, s3) {
              const u3 = [o4 + a3, o4 + s3];
              if (n3 && "sparse" !== n3 && "dense" !== n3) throw new TypeError(`Unknown matrix type ${n3}"`);
              const c2 = "sparse" === n3 ? i2.diagonal(u3, e5, t5) : r2.diagonal(u3, e5, t5);
              return null !== n3 ? c2 : c2.valueOf();
            }(e4, t4, a2, o3[0], u2, s2);
          case 2:
            return function(e5, t5, r3, i3, o4, a3) {
              if (E(e5)) {
                const i4 = e5.diagonal(t5);
                return null !== r3 ? r3 !== i4.storage() ? n2(i4, r3) : i4 : i4.valueOf();
              }
              const s3 = Math.min(i3[0] - o4, i3[1] - a3), u3 = [];
              for (let t6 = 0; t6 < s3; t6++) u3[t6] = e5[t6 + o4][t6 + a3];
              return null !== r3 ? n2(u3) : u3;
            }(e4, t4, a2, o3, u2, s2);
        }
        throw new RangeError("Matrix for function diag must be 2 dimensional");
      }
    }), Js = de("filter", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("filter", { "Array, function": Xs, "Matrix, function": function(e4, t4) {
        return e4.create(Xs(e4.valueOf(), t4), e4.datatype());
      }, "Array, RegExp": Pr, "Matrix, RegExp": function(e4, t4) {
        return e4.create(Pr(e4.valueOf(), t4), e4.datatype());
      } });
    });
    function Xs(e3, t3) {
      const n2 = Kr(t3, e3, "filter");
      return n2.isUnary ? Rr(e3, n2.fn) : Rr(e3, function(e4, t4, r2) {
        return n2.fn(e4, [t4], r2);
      });
    }
    const Qs = "flatten", Ks = de(Qs, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Qs, { Array: function(e4) {
        return Ir(e4);
      }, DenseMatrix: function(e4) {
        return e4.create(Ir(e4.valueOf(), true), e4.datatype());
      }, SparseMatrix: function(e4) {
        throw new TypeError("SparseMatrix is not supported by function flatten because it does not support 1D vectors. Convert to a DenseMatrix or Array first. Example: flatten(x.toArray())");
      } });
    }), eu = "forEach", tu = de(eu, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(eu, { "Array, function": nu, "Matrix, function": function(e4, t4) {
        e4.forEach(t4);
      } });
    });
    function nu(e3, t3) {
      const n2 = Kr(t3, e3, eu);
      Qr(e3, n2.fn, n2.isUnary);
    }
    const ru = "getMatrixDataType", iu = de(ru, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(ru, { Array: function(e4) {
        return $r(e4, oe);
      }, Matrix: function(e4) {
        return e4.getDataType();
      } });
    }), ou = "identity", au = de(ou, ["typed", "config", "matrix", "BigNumber", "DenseMatrix", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, BigNumber: i2, DenseMatrix: o2, SparseMatrix: a2 } = e3;
      return t3(ou, { "": function() {
        return "Matrix" === n2.matrix ? r2([]) : [];
      }, string: function(e4) {
        return r2(e4);
      }, "number | BigNumber": function(e4) {
        return u2(e4, e4, "Matrix" === n2.matrix ? "dense" : void 0);
      }, "number | BigNumber, string": function(e4, t4) {
        return u2(e4, e4, t4);
      }, "number | BigNumber, number | BigNumber": function(e4, t4) {
        return u2(e4, t4, "Matrix" === n2.matrix ? "dense" : void 0);
      }, "number | BigNumber, number | BigNumber, string": function(e4, t4, n3) {
        return u2(e4, t4, n3);
      }, Array: function(e4) {
        return s2(e4);
      }, "Array, string": function(e4, t4) {
        return s2(e4, t4);
      }, Matrix: function(e4) {
        return s2(e4.valueOf(), e4.storage());
      }, "Matrix, string": function(e4, t4) {
        return s2(e4.valueOf(), t4);
      } });
      function s2(e4, t4) {
        switch (e4.length) {
          case 0:
            return t4 ? r2(t4) : [];
          case 1:
            return u2(e4[0], e4[0], t4);
          case 2:
            return u2(e4[0], e4[1], t4);
          default:
            throw new Error("Vector containing two values expected");
        }
      }
      function u2(e4, t4, n3) {
        const r3 = g(e4) || g(t4) ? i2 : null;
        if (g(e4) && (e4 = e4.toNumber()), g(t4) && (t4 = t4.toNumber()), !ye(e4) || e4 < 1) throw new Error("Parameters in function identity must be positive integers");
        if (!ye(t4) || t4 < 1) throw new Error("Parameters in function identity must be positive integers");
        const s3 = r3 ? new i2(1) : 1, u3 = r3 ? new r3(0) : 0, c2 = [e4, t4];
        if (n3) {
          if ("sparse" === n3) return a2.diagonal(c2, s3, 0, u3);
          if ("dense" === n3) return o2.diagonal(c2, s3, 0, u3);
          throw new TypeError(`Unknown matrix type "${n3}"`);
        }
        const l2 = Mr([], c2, u3), f2 = e4 < t4 ? e4 : t4;
        for (let e5 = 0; e5 < f2; e5++) l2[e5][e5] = s3;
        return l2;
      }
    }), su = "kron", uu = de(su, ["typed", "matrix", "multiplyScalar"], (e3) => {
      let { typed: t3, matrix: n2, multiplyScalar: r2 } = e3;
      return t3(su, { "Matrix, Matrix": function(e4, t4) {
        return n2(i2(e4.toArray(), t4.toArray()));
      }, "Matrix, Array": function(e4, t4) {
        return n2(i2(e4.toArray(), t4));
      }, "Array, Matrix": function(e4, t4) {
        return n2(i2(e4, t4.toArray()));
      }, "Array, Array": i2 });
      function i2(e4, t4) {
        let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (n3 < 0) {
          let r3 = wr(e4).length, i3 = wr(t4).length;
          for (n3 = Math.max(r3, i3); r3++ < n3; ) e4 = [e4];
          for (; i3++ < n3; ) t4 = [t4];
        }
        return 1 === n3 ? function(e5, t5) {
          return e5.flatMap((e6) => t5.map((t6) => r2(e6, t6)));
        }(e4, t4) : e4.flatMap((e5) => t4.map((t5) => i2(e5, t5, n3 - 1)));
      }
    }), cu = "map", lu = de(cu, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(cu, { "Array, function": r2, "Matrix, function": function(e4, t4) {
        return e4.map(t4);
      }, "Array|Matrix, Array|Matrix, ...Array|Matrix|function": (e4, i2, o2) => function(e5, i3) {
        if ("function" != typeof i3) throw new Error("Last argument must be a callback function");
        const o3 = e5[0].isMatrix, a2 = e5.map((e6) => e6.isMatrix ? e6.size() : wr(e6)), s2 = Zr(...a2), u2 = e5.length, c2 = o3 ? (e6, t4) => e6.get(t4) : Jr, l2 = e5.map((e6, t4) => {
          const n3 = a2[t4].map(() => 0);
          return e6.isMatrix ? e6.get(n3) : Jr(e6, n3);
        }), f2 = t3.isTypedFunction(i3) ? function(e6, n3, r3, i4) {
          return null !== t3.resolve(e6, [...n3, r3, ...i4]) ? 2 : null !== t3.resolve(e6, [...n3, r3]) ? 1 : (t3.resolve(e6, n3), 0);
        }(i3, l2, s2.map(() => 0), e5) : function(e6, t4) {
          const n3 = e6.toString();
          if (/arguments/.test(n3)) return 2;
          const r3 = n3.match(/\(.*?\)/);
          return /\.\.\./.test(r3) || e6.length > t4 + 1 ? 2 : e6.length === t4 + 1 ? 1 : 0;
        }(i3, u2);
        if (f2 < 2) {
          const t4 = n2(f2, i3, null);
          return function(e6, t5) {
            const n3 = e6[0], r3 = e6.map((e7) => e7.isMatrix ? e7.valueOf() : e7), i4 = e6.map((e7) => e7.isMatrix ? e7.size() : wr(e7)), o4 = Zr(...i4), a3 = i4.map((e7) => o4.length - e7.length), s3 = o4.length - 1, u3 = t5.length > 1 ? [] : null, c3 = function e7(n4) {
              let r4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
              const i5 = o4[r4], c4 = Array(i5);
              if (r4 < s3) for (let t6 = 0; t6 < i5; t6++) u3 && (u3[r4] = t6), c4[t6] = e7(n4.map((e8, n5) => a3[n5] > r4 ? e8 : 1 === e8.length ? e8[0] : e8[t6]), r4 + 1);
              else for (let e8 = 0; e8 < i5; e8++) u3 && (u3[r4] = e8), c4[e8] = t5(n4.map((t6) => 1 === t6.length ? t6[0] : t6[e8]), u3 ? u3.slice() : void 0);
              return c4;
            }(r3, 0);
            if (n3.isMatrix) {
              const e7 = n3.create();
              return e7._data = c3, e7._size = o4, e7;
            }
            return c3;
          }(e5, t4);
        }
        const p2 = o3 ? e5.map((t4) => t4.isMatrix ? t4.create(Wr(t4.toArray(), s2), t4.datatype()) : e5[0].create(Wr(t4.valueOf(), s2))) : e5.map((e6) => e6.isMatrix ? Wr(e6.toArray(), s2) : Wr(e6, s2)), m2 = n2(f2, i3, p2), d2 = (e6, t4) => m2([e6, ...p2.slice(1).map((e7) => c2(e7, t4))], t4);
        return o3 ? p2[0].map(d2) : r2(p2[0], d2);
      }([e4, i2, ...o2.slice(0, o2.length - 1)], o2[o2.length - 1]) });
      function n2(e4, t4, n3) {
        switch (e4) {
          case 0:
            return (e5) => t4(...e5);
          case 1:
            return (e5, n4) => t4(...e5, n4);
          case 2:
            return (e5, r3) => t4(...e5, r3, ...n3);
        }
      }
      function r2(e4, t4) {
        const n3 = Kr(t4, e4, cu);
        return Xr(e4, n3.fn, n3.isUnary);
      }
    }), fu = "diff", pu = de(fu, ["typed", "matrix", "subtract", "number"], (e3) => {
      let { typed: t3, matrix: n2, subtract: r2, number: i2 } = e3;
      return t3(fu, { "Array | Matrix": function(e4) {
        return E(e4) ? n2(a2(e4.toArray())) : a2(e4);
      }, "Array | Matrix, number": function(e4, t4) {
        if (!ye(t4)) throw new RangeError("Dimension must be a whole number");
        return E(e4) ? n2(o2(e4.toArray(), t4)) : o2(e4, t4);
      }, "Array, BigNumber": t3.referTo("Array,number", (e4) => (t4, n3) => e4(t4, i2(n3))), "Matrix, BigNumber": t3.referTo("Matrix,number", (e4) => (t4, n3) => e4(t4, i2(n3))) });
      function o2(e4, t4) {
        if (E(e4) && (e4 = e4.toArray()), !Array.isArray(e4)) throw RangeError("Array/Matrix does not have that many dimensions");
        if (t4 > 0) {
          const n3 = [];
          return e4.forEach((e5) => {
            n3.push(o2(e5, t4 - 1));
          }), n3;
        }
        if (0 === t4) return a2(e4);
        throw RangeError("Cannot have negative dimension");
      }
      function a2(e4) {
        const t4 = [], n3 = e4.length;
        for (let r3 = 1; r3 < n3; r3++) t4.push(s2(e4[r3 - 1], e4[r3]));
        return t4;
      }
      function s2(e4, t4) {
        E(e4) && (e4 = e4.toArray()), E(t4) && (t4 = t4.toArray());
        const n3 = Array.isArray(e4), i3 = Array.isArray(t4);
        if (n3 && i3) return function(e5, t5) {
          if (e5.length !== t5.length) throw RangeError("Not all sub-arrays have the same length");
          const n4 = [], r3 = e5.length;
          for (let i4 = 0; i4 < r3; i4++) n4.push(s2(e5[i4], t5[i4]));
          return n4;
        }(e4, t4);
        if (!n3 && !i3) return r2(t4, e4);
        throw TypeError("Cannot calculate difference between 1 array and 1 non-array");
      }
    }), mu = de("ones", ["typed", "config", "matrix", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, BigNumber: i2 } = e3;
      return t3("ones", { "": function() {
        return "Array" === n2.matrix ? o2([]) : o2([], "default");
      }, "...number | BigNumber | string": function(e4) {
        if ("string" == typeof e4[e4.length - 1]) {
          const t4 = e4.pop();
          return o2(e4, t4);
        }
        return "Array" === n2.matrix ? o2(e4) : o2(e4, "default");
      }, Array: o2, Matrix: function(e4) {
        const t4 = e4.storage();
        return o2(e4.valueOf(), t4);
      }, "Array | Matrix, string": function(e4, t4) {
        return o2(e4.valueOf(), t4);
      } });
      function o2(e4, t4) {
        const n3 = function(e5) {
          let t5 = false;
          return e5.forEach(function(e6, n4, r3) {
            g(e6) && (t5 = true, r3[n4] = e6.toNumber());
          }), t5;
        }(e4), o3 = n3 ? new i2(1) : 1;
        if (function(e5) {
          e5.forEach(function(e6) {
            if ("number" != typeof e6 || !ye(e6) || e6 < 0) throw new Error("Parameters in function ones must be positive integers");
          });
        }(e4), t4) {
          const n4 = r2(t4);
          return e4.length > 0 ? n4.resize(e4, o3) : n4;
        }
        {
          const t5 = [];
          return e4.length > 0 ? Mr(t5, e4, o3) : t5;
        }
      }
    });
    function du() {
      throw new Error('No "bignumber" implementation available');
    }
    function hu() {
      throw new Error('No "fraction" implementation available');
    }
    const gu = "range", yu = de(gu, ["typed", "config", "?matrix", "?bignumber", "equal", "smaller", "smallerEq", "larger", "largerEq", "add", "isZero", "isPositive"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, bignumber: i2, smaller: o2, smallerEq: a2, larger: s2, largerEq: u2, add: c2, isZero: l2, isPositive: f2 } = e3;
      return t3(gu, { string: m2, "string, boolean": m2, number: function(e4) {
        throw new TypeError(`Too few arguments to function range(): ${e4}`);
      }, boolean: function(e4) {
        throw new TypeError(`Unexpected type of argument 1 to function range(): ${e4}, number|bigint|BigNumber|Fraction`);
      }, "number, number": function(e4, t4) {
        return p2(d2(e4, t4, 1, false));
      }, "number, number, number": function(e4, t4, n3) {
        return p2(d2(e4, t4, n3, false));
      }, "number, number, boolean": function(e4, t4, n3) {
        return p2(d2(e4, t4, 1, n3));
      }, "number, number, number, boolean": function(e4, t4, n3, r3) {
        return p2(d2(e4, t4, n3, r3));
      }, "bigint, bigint|number": function(e4, t4) {
        return p2(d2(e4, t4, 1n, false));
      }, "number, bigint": function(e4, t4) {
        return p2(d2(BigInt(e4), t4, 1n, false));
      }, "bigint, bigint|number, bigint|number": function(e4, t4, n3) {
        return p2(d2(e4, t4, BigInt(n3), false));
      }, "number, bigint, bigint|number": function(e4, t4, n3) {
        return p2(d2(BigInt(e4), t4, BigInt(n3), false));
      }, "bigint, bigint|number, boolean": function(e4, t4, n3) {
        return p2(d2(e4, t4, 1n, n3));
      }, "number, bigint, boolean": function(e4, t4, n3) {
        return p2(d2(BigInt(e4), t4, 1n, n3));
      }, "bigint, bigint|number, bigint|number, boolean": function(e4, t4, n3, r3) {
        return p2(d2(e4, t4, BigInt(n3), r3));
      }, "number, bigint, bigint|number, boolean": function(e4, t4, n3, r3) {
        return p2(d2(BigInt(e4), t4, BigInt(n3), r3));
      }, "BigNumber, BigNumber": function(e4, t4) {
        return p2(d2(e4, t4, new (0, e4.constructor)(1), false));
      }, "BigNumber, BigNumber, BigNumber": function(e4, t4, n3) {
        return p2(d2(e4, t4, n3, false));
      }, "BigNumber, BigNumber, boolean": function(e4, t4, n3) {
        return p2(d2(e4, t4, new (0, e4.constructor)(1), n3));
      }, "BigNumber, BigNumber, BigNumber, boolean": function(e4, t4, n3, r3) {
        return p2(d2(e4, t4, n3, r3));
      }, "Fraction, Fraction": function(e4, t4) {
        return p2(d2(e4, t4, 1, false));
      }, "Fraction, Fraction, Fraction": function(e4, t4, n3) {
        return p2(d2(e4, t4, n3, false));
      }, "Fraction, Fraction, boolean": function(e4, t4, n3) {
        return p2(d2(e4, t4, 1, n3));
      }, "Fraction, Fraction, Fraction, boolean": function(e4, t4, n3, r3) {
        return p2(d2(e4, t4, n3, r3));
      }, "Unit, Unit, Unit": function(e4, t4, n3) {
        return p2(d2(e4, t4, n3, false));
      }, "Unit, Unit, Unit, boolean": function(e4, t4, n3, r3) {
        return p2(d2(e4, t4, n3, r3));
      } });
      function p2(e4) {
        return "Matrix" === n2.matrix ? r2 ? r2(e4) : function() {
          throw new Error('No "matrix" implementation available');
        }() : e4;
      }
      function m2(e4, t4) {
        const r3 = function(e5) {
          const t5 = e5.split(":").map(function(e6) {
            return Number(e6);
          });
          if (t5.some(function(e6) {
            return isNaN(e6);
          })) return null;
          switch (t5.length) {
            case 2:
              return { start: t5[0], end: t5[1], step: 1 };
            case 3:
              return { start: t5[0], end: t5[2], step: t5[1] };
            default:
              return null;
          }
        }(e4);
        if (!r3) throw new SyntaxError('String "' + e4 + '" is no valid range');
        return "BigNumber" === n2.number ? (void 0 === i2 && du(), p2(d2(i2(r3.start), i2(r3.end), i2(r3.step)))) : p2(d2(r3.start, r3.end, r3.step, t4));
      }
      function d2(e4, t4, n3, r3) {
        const i3 = [];
        if (l2(n3)) throw new Error("Step must be non-zero");
        const p3 = f2(n3) ? r3 ? a2 : o2 : r3 ? u2 : s2;
        let m3 = e4;
        for (; p3(m3, t4); ) i3.push(m3), m3 = c2(m3, n3);
        return i3;
      }
    }), xu = "reshape", bu = de(xu, ["typed", "isInteger", "matrix"], (e3) => {
      let { typed: t3, isInteger: n2 } = e3;
      return t3(xu, { "Matrix, Array": function(e4, t4) {
        return e4.reshape(t4, true);
      }, "Array, Array": function(e4, t4) {
        return t4.forEach(function(e5) {
          if (!n2(e5)) throw new TypeError("Invalid size for dimension: " + e5);
        }), Tr(e4, t4);
      } });
    }), wu = de("resize", ["config", "matrix"], (e3) => {
      let { config: t3, matrix: n2 } = e3;
      return function(e4, r2, i2) {
        if (2 !== arguments.length && 3 !== arguments.length) throw new va("resize", arguments.length, 2, 3);
        if (E(r2) && (r2 = r2.valueOf()), g(r2[0]) && (r2 = r2.map(function(e5) {
          return g(e5) ? e5.toNumber() : e5;
        })), E(e4)) return e4.resize(r2, i2, true);
        if ("string" == typeof e4) return function(e5, t4, n3) {
          if (void 0 !== n3) {
            if ("string" != typeof n3 || 1 !== n3.length) throw new TypeError("Single character expected as defaultValue");
          } else n3 = " ";
          if (1 !== t4.length) throw new xr(t4.length, 1);
          const r3 = t4[0];
          if ("number" != typeof r3 || !ye(r3)) throw new TypeError("Invalid size, must contain positive integers (size: " + pr(t4) + ")");
          if (e5.length > r3) return e5.substring(0, r3);
          if (e5.length < r3) {
            let t5 = e5;
            for (let i3 = 0, o3 = r3 - e5.length; i3 < o3; i3++) t5 += n3;
            return t5;
          }
          return e5;
        }(e4, r2, i2);
        const o2 = !Array.isArray(e4) && "Array" !== t3.matrix;
        if (0 === r2.length) {
          for (; Array.isArray(e4); ) e4 = e4[0];
          return ae(e4);
        }
        {
          Array.isArray(e4) || (e4 = [e4]);
          const t4 = Mr(e4 = ae(e4), r2, i2);
          return o2 ? n2(t4) : t4;
        }
      };
    }), vu = "rotate", Nu = de(vu, ["typed", "multiply", "rotationMatrix"], (e3) => {
      let { typed: t3, multiply: n2, rotationMatrix: r2 } = e3;
      return t3(vu, { "Array , number | BigNumber | Complex | Unit": function(e4, t4) {
        return i2(e4, 2), n2(r2(t4), e4).toArray();
      }, "Matrix , number | BigNumber | Complex | Unit": function(e4, t4) {
        return i2(e4, 2), n2(r2(t4), e4);
      }, "Array, number | BigNumber | Complex | Unit, Array | Matrix": function(e4, t4, o2) {
        return i2(e4, 3), n2(r2(t4, o2), e4);
      }, "Matrix, number | BigNumber | Complex | Unit, Array | Matrix": function(e4, t4, o2) {
        return i2(e4, 3), n2(r2(t4, o2), e4);
      } });
      function i2(e4, t4) {
        const n3 = Array.isArray(e4) ? wr(e4) : e4.size();
        if (n3.length > 2) throw new RangeError(`Vector must be of dimensions 1x${t4}`);
        if (2 === n3.length && 1 !== n3[1]) throw new RangeError(`Vector must be of dimensions 1x${t4}`);
        if (n3[0] !== t4) throw new RangeError(`Vector must be of dimensions 1x${t4}`);
      }
    }), Eu = "rotationMatrix", Au = de(Eu, ["typed", "config", "multiplyScalar", "addScalar", "unaryMinus", "norm", "matrix", "BigNumber", "DenseMatrix", "SparseMatrix", "cos", "sin"], (e3) => {
      let { typed: t3, config: n2, multiplyScalar: r2, addScalar: i2, unaryMinus: o2, norm: a2, BigNumber: s2, matrix: u2, DenseMatrix: c2, SparseMatrix: l2, cos: f2, sin: p2 } = e3;
      return t3(Eu, { "": function() {
        return "Matrix" === n2.matrix ? u2([]) : [];
      }, string: function(e4) {
        return u2(e4);
      }, "number | BigNumber | Complex | Unit": function(e4) {
        return m2(e4, "Matrix" === n2.matrix ? "dense" : void 0);
      }, "number | BigNumber | Complex | Unit, string": function(e4, t4) {
        return m2(e4, t4);
      }, "number | BigNumber | Complex | Unit, Array": function(e4, t4) {
        const n3 = u2(t4);
        return d2(n3), x2(e4, n3, void 0);
      }, "number | BigNumber | Complex | Unit, Matrix": function(e4, t4) {
        d2(t4);
        const r3 = t4.storage() || ("Matrix" === n2.matrix ? "dense" : void 0);
        return x2(e4, t4, r3);
      }, "number | BigNumber | Complex | Unit, Array, string": function(e4, t4, n3) {
        const r3 = u2(t4);
        return d2(r3), x2(e4, r3, n3);
      }, "number | BigNumber | Complex | Unit, Matrix, string": function(e4, t4, n3) {
        return d2(t4), x2(e4, t4, n3);
      } });
      function m2(e4, t4) {
        const n3 = g(e4) ? new s2(-1) : -1, i3 = f2(e4), o3 = p2(e4);
        return y2([[i3, r2(n3, o3)], [o3, i3]], t4);
      }
      function d2(e4) {
        const t4 = e4.size();
        if (t4.length < 1 || 3 !== t4[0]) throw new RangeError("Vector must be of dimensions 1x3");
      }
      function h2(e4) {
        return e4.reduce((e5, t4) => r2(e5, t4));
      }
      function y2(e4, t4) {
        if (t4) {
          if ("sparse" === t4) return new l2(e4);
          if ("dense" === t4) return new c2(e4);
          throw new TypeError(`Unknown matrix type "${t4}"`);
        }
        return e4;
      }
      function x2(e4, t4, n3) {
        const r3 = a2(t4);
        if (0 === r3) throw new RangeError("Rotation around zero vector");
        const u3 = g(e4) ? s2 : null, c3 = u3 ? new u3(1) : 1, l3 = u3 ? new u3(-1) : -1, m3 = u3 ? new u3(t4.get([0]) / r3) : t4.get([0]) / r3, d3 = u3 ? new u3(t4.get([1]) / r3) : t4.get([1]) / r3, x3 = u3 ? new u3(t4.get([2]) / r3) : t4.get([2]) / r3, b2 = f2(e4), w2 = i2(c3, o2(b2)), v2 = p2(e4);
        return y2([[i2(b2, h2([m3, m3, w2])), i2(h2([m3, d3, w2]), h2([l3, x3, v2])), i2(h2([m3, x3, w2]), h2([d3, v2]))], [i2(h2([m3, d3, w2]), h2([x3, v2])), i2(b2, h2([d3, d3, w2])), i2(h2([d3, x3, w2]), h2([l3, m3, v2]))], [i2(h2([m3, x3, w2]), h2([l3, d3, v2])), i2(h2([d3, x3, w2]), h2([m3, v2])), i2(b2, h2([x3, x3, w2]))]], n3);
      }
    }), Su = de("row", ["typed", "Index", "matrix", "range"], (e3) => {
      let { typed: t3, Index: n2, matrix: r2, range: i2 } = e3;
      return t3("row", { "Matrix, number": o2, "Array, number": function(e4, t4) {
        return o2(r2(ae(e4)), t4).valueOf();
      } });
      function o2(e4, t4) {
        if (2 !== e4.size().length) throw new Error("Only two dimensional matrix is supported");
        Ar(t4, e4.size()[0]);
        const o3 = i2(0, e4.size()[1]), a2 = new n2([t4], o3), s2 = e4.subset(a2);
        return E(s2) ? s2 : r2([[s2]]);
      }
    }), Mu = "size", Cu = de(Mu, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Mu, { Matrix: (e4) => e4.size(), Array: wr, string: (e4) => [e4.length], "number | Complex | BigNumber | Unit | boolean | null": (e4) => [] });
    }), Tu = "squeeze", Bu = de(Tu, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Tu, { Array: function(e4) {
        return Dr(ae(e4));
      }, Matrix: function(e4) {
        const t4 = Dr(e4.toArray());
        return Array.isArray(t4) ? e4.create(t4, e4.datatype()) : t4;
      }, any: function(e4) {
        return ae(e4);
      } });
    }), Fu = "subset", Du = de(Fu, ["typed", "matrix", "zeros", "add"], (e3) => {
      let { typed: t3, matrix: n2, zeros: r2, add: i2 } = e3;
      return t3(Fu, { "Matrix, Index": function(e4, t4) {
        return Sr(t4) ? n2() : (Er(e4, t4), e4.subset(t4));
      }, "Array, Index": t3.referTo("Matrix, Index", function(e4) {
        return function(t4, r3) {
          const i3 = e4(n2(t4), r3);
          return r3.isScalar() ? i3 : i3.valueOf();
        };
      }), "Object, Index": zu, "string, Index": Ou, "Matrix, Index, any, any": function(e4, t4, n3, o2) {
        return Sr(t4) ? e4 : (Er(e4, t4), e4.clone().subset(t4, function(e5, t5) {
          if ("string" == typeof e5) throw new Error("can't boradcast a string");
          if (t5.isScalar()) return e5;
          const n4 = t5.size();
          if (!n4.every((e6) => e6 > 0)) return e5;
          try {
            return i2(e5, r2(n4));
          } catch (t6) {
            return e5;
          }
        }(n3, t4), o2));
      }, "Array, Index, any, any": t3.referTo("Matrix, Index, any, any", function(e4) {
        return function(t4, r3, i3, o2) {
          const a2 = e4(n2(t4), r3, i3, o2);
          return a2.isMatrix ? a2.valueOf() : a2;
        };
      }), "Array, Index, any": t3.referTo("Matrix, Index, any, any", function(e4) {
        return function(t4, r3, i3) {
          return e4(n2(t4), r3, i3, void 0).valueOf();
        };
      }), "Matrix, Index, any": t3.referTo("Matrix, Index, any, any", function(e4) {
        return function(t4, n3, r3) {
          return e4(t4, n3, r3, void 0);
        };
      }), "string, Index, string": _u, "string, Index, string, string": _u, "Object, Index, any": Iu });
    });
    function Ou(e3, t3) {
      if (!T(t3)) throw new TypeError("Index expected");
      if (Sr(t3)) return "";
      if (Er(Array.from(e3), t3), 1 !== t3.size().length) throw new xr(t3.size().length, 1);
      const n2 = e3.length;
      Ar(t3.min()[0], n2), Ar(t3.max()[0], n2);
      const r2 = t3.dimension(0);
      let i2 = "";
      function o2(t4) {
        i2 += e3.charAt(t4);
      }
      return Number.isInteger(r2) ? o2(r2) : r2.forEach(o2), i2;
    }
    function _u(e3, t3, n2, r2) {
      if (!t3 || true !== t3.isIndex) throw new TypeError("Index expected");
      if (Sr(t3)) return e3;
      if (Er(Array.from(e3), t3), 1 !== t3.size().length) throw new xr(t3.size().length, 1);
      if (void 0 !== r2) {
        if ("string" != typeof r2 || 1 !== r2.length) throw new TypeError("Single character expected as defaultValue");
      } else r2 = " ";
      const i2 = t3.dimension(0);
      if ((Number.isInteger(i2) ? 1 : i2.size()[0]) !== n2.length) throw new xr(i2.size()[0], n2.length);
      const o2 = e3.length;
      Ar(t3.min()[0]), Ar(t3.max()[0]);
      const a2 = [];
      for (let t4 = 0; t4 < o2; t4++) a2[t4] = e3.charAt(t4);
      function s2(e4, t4) {
        a2[e4] = n2.charAt(t4[0]);
      }
      if (Number.isInteger(i2) ? s2(i2, [0]) : i2.forEach(s2), a2.length > o2) for (let e4 = o2 - 1, t4 = a2.length; e4 < t4; e4++) a2[e4] || (a2[e4] = r2);
      return a2.join("");
    }
    function zu(e3, t3) {
      if (Sr(t3)) return;
      if (1 !== t3.size().length) throw new xr(t3.size(), 1);
      const n2 = t3.dimension(0);
      if ("string" != typeof n2) throw new TypeError("String expected as index to retrieve an object property");
      return i(e3, n2);
    }
    function Iu(e3, t3, n2) {
      if (Sr(t3)) return e3;
      if (1 !== t3.size().length) throw new xr(t3.size(), 1);
      const r2 = t3.dimension(0);
      if ("string" != typeof r2) throw new TypeError("String expected as index to retrieve an object property");
      const i2 = ae(e3);
      return o(i2, r2, n2), i2;
    }
    const qu = "transpose", ku = de(qu, ["typed", "matrix"], (e3) => {
      let { typed: t3, matrix: n2 } = e3;
      return t3(qu, { Array: (e4) => r2(n2(e4)).valueOf(), Matrix: r2, any: ae });
      function r2(e4) {
        const t4 = e4.size();
        let n3;
        switch (t4.length) {
          case 1:
            n3 = e4.clone();
            break;
          case 2:
            {
              const r3 = t4[0], i2 = t4[1];
              if (0 === i2) throw new RangeError("Cannot transpose a 2D matrix with no columns (size: " + pr(t4) + ")");
              switch (e4.storage()) {
                case "dense":
                  n3 = function(e5, t5, n4) {
                    const r4 = e5._data, i3 = [];
                    let o2;
                    for (let e6 = 0; e6 < n4; e6++) {
                      o2 = i3[e6] = [];
                      for (let n5 = 0; n5 < t5; n5++) o2[n5] = ae(r4[n5][e6]);
                    }
                    return e5.createDenseMatrix({ data: i3, size: [n4, t5], datatype: e5._datatype });
                  }(e4, r3, i2);
                  break;
                case "sparse":
                  n3 = function(e5, t5, n4) {
                    const r4 = e5._values, i3 = e5._index, o2 = e5._ptr, a2 = r4 ? [] : void 0, s2 = [], u2 = [], c2 = [];
                    for (let e6 = 0; e6 < t5; e6++) c2[e6] = 0;
                    let l2, f2, p2;
                    for (l2 = 0, f2 = i3.length; l2 < f2; l2++) c2[i3[l2]]++;
                    let m2 = 0;
                    for (let e6 = 0; e6 < t5; e6++) u2.push(m2), m2 += c2[e6], c2[e6] = u2[e6];
                    for (u2.push(m2), p2 = 0; p2 < n4; p2++) for (let e6 = o2[p2], t6 = o2[p2 + 1], n5 = e6; n5 < t6; n5++) {
                      const e7 = c2[i3[n5]]++;
                      s2[e7] = p2, r4 && (a2[e7] = ae(r4[n5]));
                    }
                    return e5.createSparseMatrix({ values: a2, index: s2, ptr: u2, size: [n4, t5], datatype: e5._datatype });
                  }(e4, r3, i2);
              }
            }
            break;
          default:
            throw new RangeError("Matrix must be a vector or two dimensional (size: " + pr(t4) + ")");
        }
        return n3;
      }
    }), Ru = "ctranspose", Pu = de(Ru, ["typed", "transpose", "conj"], (e3) => {
      let { typed: t3, transpose: n2, conj: r2 } = e3;
      return t3(Ru, { any: function(e4) {
        return r2(n2(e4));
      } });
    }), Uu = "zeros", ju = de(Uu, ["typed", "config", "matrix", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, BigNumber: i2 } = e3;
      return t3(Uu, { "": function() {
        return "Array" === n2.matrix ? o2([]) : o2([], "default");
      }, "...number | BigNumber | string": function(e4) {
        if ("string" == typeof e4[e4.length - 1]) {
          const t4 = e4.pop();
          return o2(e4, t4);
        }
        return "Array" === n2.matrix ? o2(e4) : o2(e4, "default");
      }, Array: o2, Matrix: function(e4) {
        const t4 = e4.storage();
        return o2(e4.valueOf(), t4);
      }, "Array | Matrix, string": function(e4, t4) {
        return o2(e4.valueOf(), t4);
      } });
      function o2(e4, t4) {
        const n3 = function(e5) {
          let t5 = false;
          return e5.forEach(function(e6, n4, r3) {
            g(e6) && (t5 = true, r3[n4] = e6.toNumber());
          }), t5;
        }(e4), o3 = n3 ? new i2(0) : 0;
        if (function(e5) {
          e5.forEach(function(e6) {
            if ("number" != typeof e6 || !ye(e6) || e6 < 0) throw new Error("Parameters in function zeros must be positive integers");
          });
        }(e4), t4) {
          const n4 = r2(t4);
          return e4.length > 0 ? n4.resize(e4, o3) : n4;
        }
        {
          const t5 = [];
          return e4.length > 0 ? Mr(t5, e4, o3) : t5;
        }
      }
    }), Lu = de("fft", ["typed", "matrix", "addScalar", "multiplyScalar", "divideScalar", "exp", "tau", "i", "dotDivide", "conj", "pow", "ceil", "log2"], (e3) => {
      let { typed: t3, matrix: n2, addScalar: r2, multiplyScalar: i2, divideScalar: o2, exp: a2, tau: s2, i: u2, dotDivide: c2, conj: l2, pow: f2, ceil: p2, log2: m2 } = e3;
      return t3("fft", { Array: d2, Matrix: function(e4) {
        return e4.create(d2(e4.valueOf()), e4.datatype());
      } });
      function d2(e4) {
        const t4 = wr(e4);
        return 1 === t4.length ? g2(e4, t4[0]) : h2(e4.map((e5) => d2(e5, t4.slice(1))), 0);
      }
      function h2(e4, t4) {
        const n3 = wr(e4);
        if (0 !== t4) return new Array(n3[0]).fill(0).map((n4, r4) => h2(e4[r4], t4 - 1));
        if (1 === n3.length) return g2(e4);
        function r3(e5) {
          const t5 = wr(e5);
          return new Array(t5[1]).fill(0).map((n4, r4) => new Array(t5[0]).fill(0).map((t6, n5) => e5[n5][r4]));
        }
        return r3(h2(r3(e4), 1));
      }
      function g2(e4) {
        const t4 = e4.length;
        if (1 === t4) return [e4[0]];
        if (t4 % 2 == 0) {
          const n3 = [...g2(e4.filter((e5, t5) => t5 % 2 == 0)), ...g2(e4.filter((e5, t5) => t5 % 2 == 1))];
          for (let e5 = 0; e5 < t4 / 2; e5++) {
            const c3 = n3[e5], l3 = i2(n3[e5 + t4 / 2], a2(i2(i2(s2, u2), o2(-e5, t4))));
            n3[e5] = r2(c3, l3), n3[e5 + t4 / 2] = r2(c3, i2(-1, l3));
          }
          return n3;
        }
        return function(e5) {
          const t5 = e5.length, n3 = a2(o2(i2(-1, i2(u2, s2)), t5)), r3 = [];
          for (let e6 = 1 - t5; e6 < t5; e6++) r3.push(f2(n3, o2(f2(e6, 2), 2)));
          const h3 = f2(2, p2(m2(t5 + t5 - 1))), y2 = [...new Array(t5).fill(0).map((n4, o3) => i2(e5[o3], r3[t5 - 1 + o3])), ...new Array(h3 - t5).fill(0)], x2 = [...new Array(t5 + t5 - 1).fill(0).map((e6, t6) => o2(1, r3[t6])), ...new Array(h3 - (t5 + t5 - 1)).fill(0)], b2 = g2(y2), w2 = g2(x2), v2 = new Array(h3).fill(0).map((e6, t6) => i2(b2[t6], w2[t6])), N2 = c2(l2(d2(l2(v2))), h3), E2 = [];
          for (let e6 = t5 - 1; e6 < t5 + t5 - 1; e6++) E2.push(i2(N2[e6], r3[e6]));
          return E2;
        }(e4);
      }
    }), $u = "ifft", Hu = de($u, ["typed", "fft", "dotDivide", "conj"], (e3) => {
      let { typed: t3, fft: n2, dotDivide: r2, conj: i2 } = e3;
      return t3($u, { "Array | Matrix": function(e4) {
        const t4 = E(e4) ? e4.size() : wr(e4);
        return r2(i2(n2(i2(e4))), t4.reduce((e5, t5) => e5 * t5, 1));
      } });
    }), Gu = de("solveODE", ["typed", "add", "subtract", "multiply", "divide", "max", "map", "abs", "isPositive", "isNegative", "larger", "smaller", "matrix", "bignumber", "unaryMinus"], (e3) => {
      let { typed: t3, add: n2, subtract: r2, multiply: i2, divide: o2, max: a2, map: s2, abs: u2, isPositive: c2, isNegative: l2, larger: f2, smaller: p2, matrix: m2, bignumber: d2, unaryMinus: y2 } = e3;
      function x2(e4) {
        return function(t4, m3, h2, x3) {
          if (2 !== m3.length || !m3.every(E2) && !m3.every(w)) throw new Error('"tspan" must be an Array of two numeric values or two units [tStart, tEnd]');
          const b3 = m3[0], v3 = m3[1], N3 = f2(v3, b3), A3 = x3.firstStep;
          if (void 0 !== A3 && !c2(A3)) throw new Error('"firstStep" must be positive');
          const S2 = x3.maxStep;
          if (void 0 !== S2 && !c2(S2)) throw new Error('"maxStep" must be positive');
          const M2 = x3.minStep;
          if (M2 && l2(M2)) throw new Error('"minStep" must be positive or zero');
          const C2 = [b3, v3, A3, M2, S2].filter((e5) => void 0 !== e5);
          if (!C2.every(E2) && !C2.every(w)) throw new Error('Inconsistent type of "t" dependant variables');
          const T2 = x3.tol ? x3.tol : 1e-4, B2 = x3.minDelta ? x3.minDelta : 0.2, F2 = x3.maxDelta ? x3.maxDelta : 5, D2 = x3.maxIter ? x3.maxIter : 1e4, O2 = [b3, v3, ...h2, S2, M2].some(g), [_2, z2, I2, q2] = O2 ? [d2(e4.a), d2(e4.c), d2(e4.b), d2(e4.bp)] : [e4.a, e4.c, e4.b, e4.bp];
          let k2 = A3 ? N3 ? A3 : y2(A3) : o2(r2(v3, b3), 1);
          const R2 = [b3], P2 = [h2], U2 = r2(I2, q2);
          let j2 = 0, L2 = 0;
          const $2 = /* @__PURE__ */ function(e5) {
            return e5 ? p2 : f2;
          }(N3), H2 = /* @__PURE__ */ function(e5) {
            const t5 = e5 ? f2 : p2;
            return function(e6, i3, o3) {
              const a3 = n2(e6, o3);
              return t5(a3, i3) ? r2(i3, e6) : o3;
            };
          }(N3);
          for (; $2(R2[j2], v3); ) {
            const e5 = [];
            k2 = H2(R2[j2], v3, k2), e5.push(t4(R2[j2], P2[j2]));
            for (let r4 = 1; r4 < z2.length; ++r4) e5.push(t4(n2(R2[j2], i2(z2[r4], k2)), n2(P2[j2], i2(k2, _2[r4], e5))));
            const r3 = a2(u2(s2(i2(U2, e5), (e6) => w(e6) ? e6.value : e6)));
            r3 < T2 && T2 / r3 > 1 / 4 && (R2.push(n2(R2[j2], k2)), P2.push(n2(P2[j2], i2(k2, I2, e5))), j2++);
            let o3 = 0.84 * (T2 / r3) ** 0.2;
            if (p2(o3, B2) ? o3 = B2 : f2(o3, F2) && (o3 = F2), o3 = O2 ? d2(o3) : o3, k2 = i2(k2, o3), S2 && f2(u2(k2), S2) ? k2 = N3 ? S2 : y2(S2) : M2 && p2(u2(k2), M2) && (k2 = N3 ? M2 : y2(M2)), L2++, L2 > D2) throw new Error("Maximum number of iterations reached, try changing options");
          }
          return { t: R2, y: P2 };
        };
      }
      function b2(e4, t4, n3, r3) {
        return x2({ a: [[], [0.5], [0, 3 / 4], [2 / 9, 1 / 3, 4 / 9]], c: [null, 0.5, 3 / 4, 1], b: [2 / 9, 1 / 3, 4 / 9, 0], bp: [7 / 24, 1 / 4, 1 / 3, 1 / 8] })(e4, t4, n3, r3);
      }
      function v2(e4, t4, n3, r3) {
        return x2({ a: [[], [0.2], [3 / 40, 9 / 40], [44 / 45, -56 / 15, 32 / 9], [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729], [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656], [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84]], c: [null, 0.2, 0.3, 0.8, 8 / 9, 1, 1], b: [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84, 0], bp: [5179 / 57600, 0, 7571 / 16695, 393 / 640, -92097 / 339200, 187 / 2100, 1 / 40] })(e4, t4, n3, r3);
      }
      function N2(e4, t4, n3, r3) {
        const i3 = r3.method ? r3.method : "RK45", o3 = { RK23: b2, RK45: v2 };
        if (i3.toUpperCase() in o3) {
          const a3 = { ...r3 };
          return delete a3.method, o3[i3.toUpperCase()](e4, t4, n3, a3);
        }
        {
          const e5 = Object.keys(o3).map((e6) => `"${e6}"`), t5 = `${e5.slice(0, -1).join(", ")} and ${e5.slice(-1)}`;
          throw new Error(`Unavailable method "${i3}". Available methods are ${t5}`);
        }
      }
      function E2(e4) {
        return g(e4) || h(e4);
      }
      function A2(e4, t4, n3, r3) {
        const i3 = N2(e4, t4.toArray(), n3.toArray(), r3);
        return { t: m2(i3.t), y: m2(i3.y) };
      }
      return t3("solveODE", { "function, Array, Array, Object": N2, "function, Matrix, Matrix, Object": A2, "function, Array, Array": (e4, t4, n3) => N2(e4, t4, n3, {}), "function, Matrix, Matrix": (e4, t4, n3) => A2(e4, t4, n3, {}), "function, Array, number | BigNumber | Unit": (e4, t4, n3) => {
        const r3 = N2(e4, t4, [n3], {});
        return { t: r3.t, y: r3.y.map((e5) => e5[0]) };
      }, "function, Matrix, number | BigNumber | Unit": (e4, t4, n3) => {
        const r3 = N2(e4, t4.toArray(), [n3], {});
        return { t: m2(r3.t), y: m2(r3.y.map((e5) => e5[0])) };
      }, "function, Array, number | BigNumber | Unit, Object": (e4, t4, n3, r3) => {
        const i3 = N2(e4, t4, [n3], r3);
        return { t: i3.t, y: i3.y.map((e5) => e5[0]) };
      }, "function, Matrix, number | BigNumber | Unit, Object": (e4, t4, n3, r3) => {
        const i3 = N2(e4, t4.toArray(), [n3], r3);
        return { t: m2(i3.t), y: m2(i3.y.map((e5) => e5[0])) };
      } });
    }), Zu = de("erf", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("name", { number: function(e4) {
        const t4 = Math.abs(e4);
        return t4 >= Xu ? be(e4) : t4 <= Vu ? be(e4) * function(e5) {
          const t5 = e5 * e5;
          let n2, r2 = Yu[0][4] * t5, i2 = t5;
          for (n2 = 0; n2 < 3; n2 += 1) r2 = (r2 + Yu[0][n2]) * t5, i2 = (i2 + Ju[0][n2]) * t5;
          return e5 * (r2 + Yu[0][3]) / (i2 + Ju[0][3]);
        }(t4) : t4 <= 4 ? be(e4) * (1 - function(e5) {
          let t5, n2 = Yu[1][8] * e5, r2 = e5;
          for (t5 = 0; t5 < 7; t5 += 1) n2 = (n2 + Yu[1][t5]) * e5, r2 = (r2 + Ju[1][t5]) * e5;
          const i2 = (n2 + Yu[1][7]) / (r2 + Ju[1][7]), o2 = parseInt(16 * e5) / 16, a2 = (e5 - o2) * (e5 + o2);
          return Math.exp(-o2 * o2) * Math.exp(-a2) * i2;
        }(t4)) : be(e4) * (1 - function(e5) {
          let t5, n2 = 1 / (e5 * e5), r2 = Yu[2][5] * n2, i2 = n2;
          for (t5 = 0; t5 < 4; t5 += 1) r2 = (r2 + Yu[2][t5]) * n2, i2 = (i2 + Ju[2][t5]) * n2;
          let o2 = n2 * (r2 + Yu[2][4]) / (i2 + Ju[2][4]);
          o2 = (Wu - o2) / e5, n2 = parseInt(16 * e5) / 16;
          const a2 = (e5 - n2) * (e5 + n2);
          return Math.exp(-n2 * n2) * Math.exp(-a2) * o2;
        }(t4));
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Vu = 0.46875, Wu = 0.5641895835477563, Yu = [[3.1611237438705655, 113.86415415105016, 377.485237685302, 3209.3775891384694, 0.18577770618460315], [0.5641884969886701, 8.883149794388377, 66.11919063714163, 298.6351381974001, 881.952221241769, 1712.0476126340707, 2051.0783778260716, 1230.3393547979972, 21531153547440383e-24], [0.30532663496123236, 0.36034489994980445, 0.12578172611122926, 0.016083785148742275, 6587491615298378e-19, 0.016315387137302097]], Ju = [[23.601290952344122, 244.02463793444417, 1282.6165260773723, 2844.236833439171], [15.744926110709835, 117.6939508913125, 537.1811018620099, 1621.3895745666903, 3290.7992357334597, 4362.619090143247, 3439.3676741437216, 1230.3393548037495], [2.568520192289822, 1.8729528499234604, 0.5279051029514285, 0.06051834131244132, 0.0023352049762686918]], Xu = Math.pow(2, 53), Qu = "zeta", Ku = de(Qu, ["typed", "config", "multiply", "pow", "divide", "factorial", "equal", "smallerEq", "isBounded", "isNegative", "gamma", "sin", "subtract", "add", "?Complex", "?BigNumber", "pi"], (e3) => {
      let { typed: t3, config: n2, multiply: r2, pow: i2, divide: o2, factorial: a2, equal: s2, smallerEq: u2, isBounded: c2, isNegative: l2, gamma: f2, sin: p2, subtract: m2, add: d2, Complex: h2, BigNumber: g2, pi: y2 } = e3;
      return t3(Qu, { number: (e4) => x2(e4, (e5) => e5, () => 20), BigNumber: (e4) => x2(e4, (e5) => new g2(e5), () => Math.abs(Math.log10(n2.relTol))), Complex: function(e4) {
        return 0 === e4.re && 0 === e4.im ? new h2(-0.5) : 1 === e4.re ? new h2(NaN, NaN) : e4.re === 1 / 0 && 0 === e4.im ? new h2(1) : e4.im === 1 / 0 || e4.re === -1 / 0 ? new h2(NaN, NaN) : b2(e4, (e5) => e5, (e5) => Math.round(19.5 + 0.9 * Math.abs(e5.im)), (e5) => e5.re);
      } });
      function x2(e4, t4, n3) {
        return s2(e4, 0) ? t4(-0.5) : s2(e4, 1) ? t4(NaN) : c2(e4) ? b2(e4, t4, n3, (e5) => e5) : l2(e4) ? t4(NaN) : t4(1);
      }
      function b2(e4, t4, n3, a3) {
        const s3 = n3(e4);
        if (a3(e4) > -(s3 - 1) / 2) return function(e5, t5, n4) {
          const a4 = o2(1, r2(w2(n4(0), t5), m2(1, i2(2, m2(1, e5)))));
          let s4 = n4(0);
          for (let a5 = n4(1); u2(a5, t5); a5 = d2(a5, 1)) s4 = d2(s4, o2(r2((-1) ** (a5 - 1), w2(a5, t5)), i2(a5, e5)));
          return r2(a4, s4);
        }(e4, t4(s3), t4);
        {
          let s4 = r2(i2(2, e4), i2(t4(y2), m2(e4, 1)));
          return s4 = r2(s4, p2(r2(o2(t4(y2), 2), e4))), s4 = r2(s4, f2(m2(1, e4))), r2(s4, b2(m2(1, e4), t4, n3, a3));
        }
      }
      function w2(e4, t4) {
        let n3 = e4;
        for (let s3 = e4; u2(s3, t4); s3 = d2(s3, 1)) {
          const e5 = o2(r2(a2(d2(t4, m2(s3, 1))), i2(4, s3)), r2(a2(m2(t4, s3)), a2(r2(2, s3))));
          n3 = d2(n3, e5);
        }
        return r2(t4, n3);
      }
    }), ec = "mode", tc = de(ec, ["typed", "isNaN", "isNumeric"], (e3) => {
      let { typed: t3, isNaN: n2, isNumeric: r2 } = e3;
      return t3(ec, { "Array | Matrix": i2, "...": function(e4) {
        return i2(e4);
      } });
      function i2(e4) {
        if (0 === (e4 = Ir(e4.valueOf())).length) throw new Error("Cannot calculate mode of an empty array");
        const t4 = {};
        let i3 = [], o2 = 0;
        for (let a2 = 0; a2 < e4.length; a2++) {
          const s2 = e4[a2];
          if (r2(s2) && n2(s2)) throw new Error("Cannot calculate mode of an array containing NaN values");
          s2 in t4 || (t4[s2] = 0), t4[s2]++, t4[s2] === o2 ? i3.push(s2) : t4[s2] > o2 && (o2 = t4[s2], i3 = [s2]);
        }
        return i3;
      }
    });
    function nc(e3, t3, n2) {
      let r2;
      return String(e3).includes("Unexpected type") ? (r2 = arguments.length > 2 ? " (type: " + oe(n2) + ", value: " + JSON.stringify(n2) + ")" : " (type: " + e3.data.actual + ")", new TypeError("Cannot calculate " + t3 + ", unexpected type of argument" + r2)) : String(e3).includes("complex numbers") ? (r2 = arguments.length > 2 ? " (type: " + oe(n2) + ", value: " + JSON.stringify(n2) + ")" : "", new TypeError("Cannot calculate " + t3 + ", no ordering relation is defined for complex numbers" + r2)) : e3;
    }
    const rc = "prod", ic = de(rc, ["typed", "config", "multiplyScalar", "numeric"], (e3) => {
      let { typed: t3, config: n2, multiplyScalar: r2, numeric: i2 } = e3;
      return t3(rc, { "Array | Matrix": o2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        throw new Error("prod(A, dim) is not yet supported");
      }, "...": function(e4) {
        return o2(e4);
      } });
      function o2(e4) {
        let t4;
        if (si(e4, function(e5) {
          try {
            t4 = void 0 === t4 ? e5 : r2(t4, e5);
          } catch (t5) {
            throw nc(t5, "prod", e5);
          }
        }), "string" == typeof t4 && (t4 = i2(t4, xe(t4, n2))), void 0 === t4) throw new Error("Cannot calculate prod of an empty array");
        return t4;
      }
    }), oc = "format", ac = de(oc, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(oc, { any: pr, "any, Object | function | number | BigNumber": pr });
    }), sc = de("bin", ["typed", "format"], (e3) => {
      let { typed: t3, format: n2 } = e3;
      return t3("bin", { "number | BigNumber": function(e4) {
        return n2(e4, { notation: "bin" });
      }, "number | BigNumber, number | BigNumber": function(e4, t4) {
        return n2(e4, { notation: "bin", wordSize: t4 });
      } });
    }), uc = de("oct", ["typed", "format"], (e3) => {
      let { typed: t3, format: n2 } = e3;
      return t3("oct", { "number | BigNumber": function(e4) {
        return n2(e4, { notation: "oct" });
      }, "number | BigNumber, number | BigNumber": function(e4, t4) {
        return n2(e4, { notation: "oct", wordSize: t4 });
      } });
    }), cc = de("hex", ["typed", "format"], (e3) => {
      let { typed: t3, format: n2 } = e3;
      return t3("hex", { "number | BigNumber": function(e4) {
        return n2(e4, { notation: "hex" });
      }, "number | BigNumber, number | BigNumber": function(e4, t4) {
        return n2(e4, { notation: "hex", wordSize: t4 });
      } });
    }), lc = /\$([\w.]+)/g, fc = "print", pc = de(fc, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(fc, { "string, Object | Array": mc, "string, Object | Array, number | Object": mc });
    });
    function mc(e3, t3, n2) {
      return e3.replace(lc, function(e4, r2) {
        const i2 = r2.split(".");
        let o2 = t3[i2.shift()];
        for (void 0 !== o2 && o2.isMatrix && (o2 = o2.toArray()); i2.length && void 0 !== o2; ) {
          const e5 = i2.shift();
          o2 = e5 ? o2[e5] : o2 + ".";
        }
        return void 0 !== o2 ? v(o2) ? o2 : pr(o2, n2) : e4;
      });
    }
    const dc = de("to", ["typed", "matrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, concat: r2 } = e3;
      return t3("to", { "Unit, Unit | string": (e4, t4) => e4.to(t4) }, ga({ typed: t3, matrix: n2, concat: r2 })({ Ds: true }));
    }), hc = "toBest", gc = de(hc, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(hc, { Unit: (e4) => e4.toBest(), "Unit, string": (e4, t4) => e4.toBest(t4.split(",")), "Unit, string, Object": (e4, t4, n2) => e4.toBest(t4.split(","), n2), "Unit, Array": (e4, t4) => e4.toBest(t4), "Unit, Array, Object": (e4, t4, n2) => e4.toBest(t4, n2) });
    }), yc = "isPrime", xc = de(yc, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(yc, { number: function(e4) {
        if (e4 <= 3) return e4 > 1;
        if (e4 % 2 == 0 || e4 % 3 == 0) return false;
        for (let t4 = 5; t4 * t4 <= e4; t4 += 6) if (e4 % t4 === 0 || e4 % (t4 + 2) === 0) return false;
        return true;
      }, bigint: function(e4) {
        if (e4 <= 3n) return e4 > 1n;
        if (e4 % 2n == 0n || e4 % 3n == 0n) return false;
        for (let t4 = 5n; t4 * t4 <= e4; t4 += 6n) if (e4 % t4 === 0n || e4 % (t4 + 2n) === 0n) return false;
        return true;
      }, BigNumber: function(e4) {
        if (e4.lte(3)) return e4.gt(1);
        if (e4.mod(2).eq(0) || e4.mod(3).eq(0)) return false;
        if (e4.lt(Math.pow(2, 32))) {
          const t5 = e4.toNumber();
          for (let e5 = 5; e5 * e5 <= t5; e5 += 6) if (t5 % e5 === 0 || t5 % (e5 + 2) === 0) return false;
          return true;
        }
        function t4(e5, t5, n3) {
          let r3 = 1;
          for (; !t5.eq(0); ) t5.mod(2).eq(0) ? (t5 = t5.div(2), e5 = e5.mul(e5).mod(n3)) : (t5 = t5.sub(1), r3 = e5.mul(r3).mod(n3));
          return r3;
        }
        const n2 = e4.constructor.clone({ precision: 2 * e4.toFixed(0).length });
        let r2 = 0, i2 = (e4 = new n2(e4)).sub(1);
        for (; i2.mod(2).eq(0); ) i2 = i2.div(2), r2 += 1;
        let o2 = null;
        if (e4.lt("3317044064679887385961981")) o2 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41].filter((t5) => t5 < e4);
        else {
          const t5 = Math.min(e4.toNumber() - 2, Math.floor(2 * Math.pow(e4.toFixed(0).length * Math.log(10), 2)));
          o2 = [];
          for (let e5 = 2; e5 <= t5; e5 += 1) o2.push(t5);
        }
        for (let n3 = 0; n3 < o2.length; n3 += 1) {
          const a2 = o2[n3], s2 = t4(e4.sub(e4).add(a2), i2, e4);
          if (!s2.eq(1)) {
            for (let t5 = 0, n4 = s2; !n4.eq(e4.sub(1)); t5 += 1, n4 = n4.mul(n4).mod(e4)) if (t5 === r2 - 1) return false;
          }
        }
        return true;
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), bc = de("numeric", ["number", "?bignumber", "?fraction"], (e3) => {
      let { number: t3, bignumber: n2, fraction: r2 } = e3;
      const i2 = { string: true, number: true, BigNumber: true, Fraction: true }, o2 = { number: (e4) => t3(e4), BigNumber: n2 ? (e4) => n2(e4) : du, bigint: (e4) => BigInt(e4), Fraction: r2 ? (e4) => r2(e4) : hu };
      return function(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "number";
        if (void 0 !== (arguments.length > 2 ? arguments[2] : void 0)) throw new SyntaxError("numeric() takes one or two arguments");
        const n3 = oe(e4);
        if (!(n3 in i2)) throw new TypeError("Cannot convert " + e4 + ' of type "' + n3 + '"; valid input types are ' + Object.keys(i2).join(", "));
        if (!(t4 in o2)) throw new TypeError("Cannot convert " + e4 + ' to type "' + t4 + '"; valid output types are ' + Object.keys(o2).join(", "));
        return t4 === n3 ? e4 : o2[t4](e4);
      };
    }), wc = "divideScalar", vc = de(wc, ["typed", "numeric"], (e3) => {
      let { typed: t3, numeric: n2 } = e3;
      return t3(wc, { "number, number": function(e4, t4) {
        return e4 / t4;
      }, "Complex, Complex": function(e4, t4) {
        return e4.div(t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return e4.div(t4);
      }, "bigint, bigint": function(e4, t4) {
        return e4 / t4;
      }, "Fraction, Fraction": function(e4, t4) {
        return e4.div(t4);
      }, "Unit, number | Complex | Fraction | BigNumber | Unit": (e4, t4) => e4.divide(t4), "number | Fraction | Complex | BigNumber, Unit": (e4, t4) => t4.divideInto(e4) });
    }), Nc = de("pow", ["typed", "config", "identity", "multiply", "matrix", "inv", "fraction", "number", "Complex"], (e3) => {
      let { typed: t3, config: n2, identity: r2, multiply: i2, matrix: o2, inv: a2, number: s2, fraction: u2, Complex: c2 } = e3;
      return t3("pow", { "number, number": l2, "Complex, Complex": function(e4, t4) {
        return e4.pow(t4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return t4.isInteger() || e4 >= 0 || n2.predictable ? e4.pow(t4) : new c2(e4.toNumber(), 0).pow(t4.toNumber(), 0);
      }, "bigint, bigint": (e4, t4) => e4 ** t4, "Fraction, Fraction": function(e4, t4) {
        const r3 = e4.pow(t4);
        if (null != r3) return r3;
        if (n2.predictable) throw new Error("Result of pow is non-rational and cannot be expressed as a fraction");
        return l2(e4.valueOf(), t4.valueOf());
      }, "Array, number": f2, "Array, BigNumber": function(e4, t4) {
        return f2(e4, t4.toNumber());
      }, "Matrix, number": p2, "Matrix, BigNumber": function(e4, t4) {
        return p2(e4, t4.toNumber());
      }, "Unit, number | BigNumber": function(e4, t4) {
        return e4.pow(t4);
      } });
      function l2(e4, t4) {
        if (n2.predictable && !ye(t4) && e4 < 0) try {
          const n3 = u2(t4), r3 = s2(n3);
          if ((t4 === r3 || Math.abs((t4 - r3) / t4) < 1e-14) && n3.d % 2n == 1n) return (n3.n % 2n == 0n ? 1 : -1) * Math.pow(-e4, t4);
        } catch (e5) {
        }
        return n2.predictable && (e4 < -1 && t4 === 1 / 0 || e4 > -1 && e4 < 0 && t4 === -1 / 0) ? NaN : ye(t4) || e4 >= 0 || n2.predictable ? Co(e4, t4) : e4 * e4 < 1 && t4 === 1 / 0 || e4 * e4 > 1 && t4 === -1 / 0 ? 0 : new c2(e4, 0).pow(t4, 0);
      }
      function f2(e4, t4) {
        if (!ye(t4)) throw new TypeError("For A^b, b must be an integer (value is " + t4 + ")");
        const n3 = wr(e4);
        if (2 !== n3.length) throw new Error("For A^b, A must be 2 dimensional (A has " + n3.length + " dimensions)");
        if (n3[0] !== n3[1]) throw new Error("For A^b, A must be square (size is " + n3[0] + "x" + n3[1] + ")");
        if (t4 < 0) try {
          return f2(a2(e4), -t4);
        } catch (e5) {
          if ("Cannot calculate inverse, determinant is zero" === e5.message) throw new TypeError("For A^b, when A is not invertible, b must be a positive integer (value is " + t4 + ")");
          throw e5;
        }
        let o3 = r2(n3[0]).valueOf(), s3 = e4;
        for (; t4 >= 1; ) 1 & ~t4 || (o3 = i2(s3, o3)), t4 >>= 1, s3 = i2(s3, s3);
        return o3;
      }
      function p2(e4, t4) {
        return o2(f2(e4.valueOf(), t4));
      }
    }), Ec = "Number of decimals in function round must be an integer", Ac = "round", Sc = de(Ac, ["typed", "config", "matrix", "equalScalar", "zeros", "BigNumber", "DenseMatrix"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, equalScalar: i2, zeros: o2, BigNumber: a2, DenseMatrix: s2 } = e3;
      const u2 = $o({ typed: t3, equalScalar: i2 }), c2 = Ho({ typed: t3, DenseMatrix: s2 }), l2 = Go({ typed: t3 });
      function f2(e4) {
        return Math.abs(Te(e4).exponent);
      }
      return t3(Ac, { number: function(e4) {
        const t4 = To(e4, f2(n2.relTol));
        return To(_e(e4, t4, n2.relTol, n2.absTol) ? t4 : e4);
      }, "number, number": function(e4, t4) {
        const r3 = f2(n2.relTol);
        if (t4 >= r3) return To(e4, t4);
        const i3 = To(e4, r3);
        return To(_e(e4, i3, n2.relTol, n2.absTol) ? i3 : e4, t4);
      }, "number, BigNumber": function(e4, t4) {
        if (!t4.isInteger()) throw new TypeError(Ec);
        return new a2(e4).toDecimalPlaces(t4.toNumber());
      }, Complex: function(e4) {
        return e4.round();
      }, "Complex, number": function(e4, t4) {
        if (t4 % 1) throw new TypeError(Ec);
        return e4.round(t4);
      }, "Complex, BigNumber": function(e4, t4) {
        if (!t4.isInteger()) throw new TypeError(Ec);
        const n3 = t4.toNumber();
        return e4.round(n3);
      }, BigNumber: function(e4) {
        const t4 = new a2(e4).toDecimalPlaces(f2(n2.relTol));
        return (xi(e4, t4, n2.relTol, n2.absTol) ? t4 : e4).toDecimalPlaces(0);
      }, "BigNumber, BigNumber": function(e4, t4) {
        if (!t4.isInteger()) throw new TypeError(Ec);
        const r3 = f2(n2.relTol);
        if (t4 >= r3) return e4.toDecimalPlaces(t4.toNumber());
        const i3 = e4.toDecimalPlaces(r3);
        return (xi(e4, i3, n2.relTol, n2.absTol) ? i3 : e4).toDecimalPlaces(t4.toNumber());
      }, bigint: (e4) => e4, "bigint, number": (e4, t4) => e4, "bigint, BigNumber": (e4, t4) => e4, Fraction: function(e4) {
        return e4.round();
      }, "Fraction, number": function(e4, t4) {
        if (t4 % 1) throw new TypeError(Ec);
        return e4.round(t4);
      }, "Fraction, BigNumber": function(e4, t4) {
        if (!t4.isInteger()) throw new TypeError(Ec);
        return e4.round(t4.toNumber());
      }, "Unit, number, Unit": t3.referToSelf((e4) => function(t4, n3, r3) {
        const i3 = t4.toNumeric(r3);
        return r3.multiply(e4(i3, n3));
      }), "Unit, BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => e4(t4, n3.toNumber(), r3)), "Array | Matrix, number | BigNumber, Unit": t3.referToSelf((e4) => (t4, n3, r3) => ui(t4, (t5) => e4(t5, n3, r3), true)), "Array | Matrix | Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4, 0, n3)), "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4, true)), "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => u2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => l2(t4, n3, e4, false)), "Array, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => l2(r2(t4), n3, e4, false).valueOf()), "number | Complex | BigNumber | Fraction, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => i2(t4, 0) ? o2(n3.size(), n3.storage()) : c2(n3, t4, e4, true)), "number | Complex | BigNumber | Fraction, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => i2(t4, 0) ? o2(n3.size(), n3.storage()) : l2(n3, t4, e4, true)), "number | Complex | BigNumber | Fraction, Array": t3.referToSelf((e4) => (t4, n3) => l2(r2(n3), t4, e4, true).valueOf()) });
    }), Mc = ["config", "typed", "typeOf", "divideScalar", "Complex"], Cc = Math.log(16), Tc = de("log", Mc, (e3) => {
      let { typed: t3, typeOf: n2, config: r2, divideScalar: i2, Complex: o2 } = e3;
      function a2(e4) {
        return e4.log();
      }
      function s2(e4) {
        return a2(new o2(e4, 0));
      }
      return t3("log", { number: function(e4) {
        return e4 >= 0 || r2.predictable ? wo(e4) : s2(e4);
      }, bigint: Ta(Cc, wo, r2, s2), Complex: a2, BigNumber: function(e4) {
        return !e4.isNegative() || r2.predictable ? e4.ln() : s2(e4.toNumber());
      }, "any, any": t3.referToSelf((e4) => (t4, r3) => {
        if ("Fraction" === n2(t4) && "Fraction" === n2(r3)) {
          const e5 = t4.log(r3);
          if (null !== e5) return e5;
        }
        return i2(e4(t4), e4(r3));
      }) });
    }), Bc = "log1p", Fc = de(Bc, ["typed", "config", "divideScalar", "log", "Complex"], (e3) => {
      let { typed: t3, config: n2, divideScalar: r2, log: i2, Complex: o2 } = e3;
      return t3(Bc, { number: function(e4) {
        return e4 >= -1 || n2.predictable ? Ne(e4) : a2(new o2(e4, 0));
      }, Complex: a2, BigNumber: function(e4) {
        const t4 = e4.plus(1);
        return !t4.isNegative() || n2.predictable ? t4.ln() : a2(new o2(e4.toNumber(), 0));
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)), "any, any": t3.referToSelf((e4) => (t4, n3) => r2(e4(t4), i2(n3))) });
      function a2(e4) {
        const t4 = e4.re + 1;
        return new o2(Math.log(Math.sqrt(t4 * t4 + e4.im * e4.im)), Math.atan2(e4.im, t4));
      }
    }), Dc = "nthRoots", Oc = de(Dc, ["config", "typed", "divideScalar", "Complex"], (e3) => {
      let { typed: t3, config: n2, divideScalar: r2, Complex: i2 } = e3;
      const o2 = [function(e4) {
        return new i2(e4, 0);
      }, function(e4) {
        return new i2(0, e4);
      }, function(e4) {
        return new i2(-e4, 0);
      }, function(e4) {
        return new i2(0, -e4);
      }];
      function a2(e4, t4) {
        if (t4 < 0) throw new Error("Root must be greater than zero");
        if (0 === t4) throw new Error("Root must be non-zero");
        if (t4 % 1 != 0) throw new Error("Root must be an integer");
        if (0 === e4 || 0 === e4.abs()) return [new i2(0, 0)];
        const n3 = "number" == typeof e4;
        let r3;
        (n3 || 0 === e4.re || 0 === e4.im) && (r3 = n3 ? 2 * +(e4 < 0) : 0 === e4.im ? 2 * +(e4.re < 0) : 2 * +(e4.im < 0) + 1);
        const a3 = e4.arg(), s2 = e4.abs(), u2 = [], c2 = Math.pow(s2, 1 / t4);
        for (let e5 = 0; e5 < t4; e5++) {
          const n4 = (r3 + 4 * e5) / t4;
          n4 !== Math.round(n4) ? u2.push(new i2({ r: c2, phi: (a3 + 2 * Math.PI * e5) / t4 })) : u2.push(o2[n4 % 4](c2));
        }
        return u2;
      }
      return t3(Dc, { Complex: function(e4) {
        return a2(e4, 2);
      }, "Complex, number": a2 });
    }), _c = "dotPow", zc = de(_c, ["typed", "equalScalar", "matrix", "pow", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, equalScalar: n2, matrix: r2, pow: i2, DenseMatrix: o2, concat: a2, SparseMatrix: s2 } = e3;
      const u2 = pa({ typed: t3 }), c2 = Ns({ typed: t3, SparseMatrix: s2 }), l2 = $o({ typed: t3, equalScalar: n2 }), f2 = Ho({ typed: t3, DenseMatrix: o2 }), p2 = ga({ typed: t3, matrix: r2, concat: a2 }), m2 = {};
      for (const e4 in i2.signatures) Object.prototype.hasOwnProperty.call(i2.signatures, e4) && (e4.includes("Matrix") || e4.includes("Array") || (m2[e4] = i2.signatures[e4]));
      const d2 = t3(m2);
      return t3(_c, p2({ elop: d2, SS: c2, DS: u2, Ss: l2, sS: f2 }));
    }), Ic = "dotDivide", qc = de(Ic, ["typed", "matrix", "equalScalar", "divideScalar", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, divideScalar: i2, DenseMatrix: o2, concat: a2, SparseMatrix: s2 } = e3;
      const u2 = fa({ typed: t3, equalScalar: r2 }), c2 = pa({ typed: t3 }), l2 = Ns({ typed: t3, SparseMatrix: s2 }), f2 = $o({ typed: t3, equalScalar: r2 }), p2 = Ho({ typed: t3, DenseMatrix: o2 }), m2 = ga({ typed: t3, matrix: n2, concat: a2 });
      return t3(Ic, m2({ elop: i2, SS: l2, DS: c2, SD: u2, Ss: f2, sS: p2 }));
    });
    function kc(e3) {
      let { DenseMatrix: t3 } = e3;
      return function(e4, n2, r2) {
        const i2 = e4.size();
        if (2 !== i2.length) throw new RangeError("Matrix must be two dimensional (size: " + pr(i2) + ")");
        const o2 = i2[0];
        if (o2 !== i2[1]) throw new RangeError("Matrix must be square (size: " + pr(i2) + ")");
        let a2 = [];
        if (E(n2)) {
          const e5 = n2.size(), i3 = n2._data;
          if (1 === e5.length) {
            if (e5[0] !== o2) throw new RangeError("Dimension mismatch. Matrix columns must match vector length.");
            for (let e6 = 0; e6 < o2; e6++) a2[e6] = [i3[e6]];
            return new t3({ data: a2, size: [o2, 1], datatype: n2._datatype });
          }
          if (2 === e5.length) {
            if (e5[0] !== o2 || 1 !== e5[1]) throw new RangeError("Dimension mismatch. Matrix columns must match vector length.");
            if (S(n2)) {
              if (r2) {
                a2 = [];
                for (let e6 = 0; e6 < o2; e6++) a2[e6] = [i3[e6][0]];
                return new t3({ data: a2, size: [o2, 1], datatype: n2._datatype });
              }
              return n2;
            }
            if (M(n2)) {
              for (let e7 = 0; e7 < o2; e7++) a2[e7] = [0];
              const e6 = n2._values, r3 = n2._index, i4 = n2._ptr;
              for (let t4 = i4[1], n3 = i4[0]; n3 < t4; n3++) a2[r3[n3]][0] = e6[n3];
              return new t3({ data: a2, size: [o2, 1], datatype: n2._datatype });
            }
          }
          throw new RangeError("Dimension mismatch. The right side has to be either 1- or 2-dimensional vector.");
        }
        if (N(n2)) {
          const e5 = wr(n2);
          if (1 === e5.length) {
            if (e5[0] !== o2) throw new RangeError("Dimension mismatch. Matrix columns must match vector length.");
            for (let e6 = 0; e6 < o2; e6++) a2[e6] = [n2[e6]];
            return new t3({ data: a2, size: [o2, 1] });
          }
          if (2 === e5.length) {
            if (e5[0] !== o2 || 1 !== e5[1]) throw new RangeError("Dimension mismatch. Matrix columns must match vector length.");
            for (let e6 = 0; e6 < o2; e6++) a2[e6] = [n2[e6][0]];
            return new t3({ data: a2, size: [o2, 1] });
          }
          throw new RangeError("Dimension mismatch. The right side has to be either 1- or 2-dimensional vector.");
        }
      };
    }
    const Rc = "lsolve", Pc = de(Rc, ["typed", "matrix", "divideScalar", "multiplyScalar", "subtractScalar", "equalScalar", "DenseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, divideScalar: r2, multiplyScalar: i2, subtractScalar: o2, equalScalar: a2, DenseMatrix: s2 } = e3;
      const u2 = kc({ DenseMatrix: s2 });
      return t3(Rc, { "SparseMatrix, Array | Matrix": function(e4, t4) {
        return function(e5, t5) {
          const n3 = (t5 = u2(e5, t5, true))._data, c3 = e5._size[0], l2 = e5._size[1], f2 = e5._values, p2 = e5._index, m2 = e5._ptr, d2 = [];
          for (let e6 = 0; e6 < l2; e6++) {
            const t6 = n3[e6][0] || 0;
            if (a2(t6, 0)) d2[e6] = [0];
            else {
              let s3 = 0;
              const u3 = [], c4 = [], l3 = m2[e6], h2 = m2[e6 + 1];
              for (let t7 = l3; t7 < h2; t7++) {
                const n4 = p2[t7];
                n4 === e6 ? s3 = f2[t7] : n4 > e6 && (u3.push(f2[t7]), c4.push(n4));
              }
              if (a2(s3, 0)) throw new Error("Linear system cannot be solved since matrix is singular");
              const g2 = r2(t6, s3);
              for (let e7 = 0, t7 = c4.length; e7 < t7; e7++) {
                const t8 = c4[e7];
                n3[t8] = [o2(n3[t8][0] || 0, i2(g2, u3[e7]))];
              }
              d2[e6] = [g2];
            }
          }
          return new s2({ data: d2, size: [c3, 1] });
        }(e4, t4);
      }, "DenseMatrix, Array | Matrix": function(e4, t4) {
        return c2(e4, t4);
      }, "Array, Array | Matrix": function(e4, t4) {
        return c2(n2(e4), t4).valueOf();
      } });
      function c2(e4, t4) {
        const n3 = (t4 = u2(e4, t4, true))._data, c3 = e4._size[0], l2 = e4._size[1], f2 = [], p2 = e4._data;
        for (let e5 = 0; e5 < l2; e5++) {
          const t5 = n3[e5][0] || 0;
          let s3;
          if (a2(t5, 0)) s3 = 0;
          else {
            const u3 = p2[e5][e5];
            if (a2(u3, 0)) throw new Error("Linear system cannot be solved since matrix is singular");
            s3 = r2(t5, u3);
            for (let t6 = e5 + 1; t6 < c3; t6++) n3[t6] = [o2(n3[t6][0] || 0, i2(s3, p2[t6][e5]))];
          }
          f2[e5] = [s3];
        }
        return new s2({ data: f2, size: [c3, 1] });
      }
    }), Uc = "usolve", jc = de(Uc, ["typed", "matrix", "divideScalar", "multiplyScalar", "subtractScalar", "equalScalar", "DenseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, divideScalar: r2, multiplyScalar: i2, subtractScalar: o2, equalScalar: a2, DenseMatrix: s2 } = e3;
      const u2 = kc({ DenseMatrix: s2 });
      return t3(Uc, { "SparseMatrix, Array | Matrix": function(e4, t4) {
        return function(e5, t5) {
          const n3 = (t5 = u2(e5, t5, true))._data, c3 = e5._size[0], l2 = e5._size[1], f2 = e5._values, p2 = e5._index, m2 = e5._ptr, d2 = [];
          for (let e6 = l2 - 1; e6 >= 0; e6--) {
            const t6 = n3[e6][0] || 0;
            if (a2(t6, 0)) d2[e6] = [0];
            else {
              let s3 = 0;
              const u3 = [], c4 = [], l3 = m2[e6];
              for (let t7 = m2[e6 + 1] - 1; t7 >= l3; t7--) {
                const n4 = p2[t7];
                n4 === e6 ? s3 = f2[t7] : n4 < e6 && (u3.push(f2[t7]), c4.push(n4));
              }
              if (a2(s3, 0)) throw new Error("Linear system cannot be solved since matrix is singular");
              const h2 = r2(t6, s3);
              for (let e7 = 0, t7 = c4.length; e7 < t7; e7++) {
                const t8 = c4[e7];
                n3[t8] = [o2(n3[t8][0], i2(h2, u3[e7]))];
              }
              d2[e6] = [h2];
            }
          }
          return new s2({ data: d2, size: [c3, 1] });
        }(e4, t4);
      }, "DenseMatrix, Array | Matrix": function(e4, t4) {
        return c2(e4, t4);
      }, "Array, Array | Matrix": function(e4, t4) {
        return c2(n2(e4), t4).valueOf();
      } });
      function c2(e4, t4) {
        const n3 = (t4 = u2(e4, t4, true))._data, c3 = e4._size[0], l2 = e4._size[1], f2 = [], p2 = e4._data;
        for (let e5 = l2 - 1; e5 >= 0; e5--) {
          const t5 = n3[e5][0] || 0;
          let s3;
          if (a2(t5, 0)) s3 = 0;
          else {
            const u3 = p2[e5][e5];
            if (a2(u3, 0)) throw new Error("Linear system cannot be solved since matrix is singular");
            s3 = r2(t5, u3);
            for (let t6 = e5 - 1; t6 >= 0; t6--) n3[t6] = [o2(n3[t6][0] || 0, i2(s3, p2[t6][e5]))];
          }
          f2[e5] = [s3];
        }
        return new s2({ data: f2, size: [c3, 1] });
      }
    }), Lc = "lsolveAll", $c = de(Lc, ["typed", "matrix", "divideScalar", "multiplyScalar", "subtractScalar", "equalScalar", "DenseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, divideScalar: r2, multiplyScalar: i2, subtractScalar: o2, equalScalar: a2, DenseMatrix: s2 } = e3;
      const u2 = kc({ DenseMatrix: s2 });
      return t3(Lc, { "SparseMatrix, Array | Matrix": function(e4, t4) {
        return function(e5, t5) {
          const n3 = [u2(e5, t5, true)._data.map((e6) => e6[0])], c3 = e5._size[0], l2 = e5._size[1], f2 = e5._values, p2 = e5._index, m2 = e5._ptr;
          for (let e6 = 0; e6 < l2; e6++) {
            let t6 = n3.length;
            for (let s3 = 0; s3 < t6; s3++) {
              const u3 = n3[s3], c4 = [], l3 = [], d2 = m2[e6], h2 = m2[e6 + 1];
              let g2 = 0;
              for (let t7 = d2; t7 < h2; t7++) {
                const n4 = p2[t7];
                n4 === e6 ? g2 = f2[t7] : n4 > e6 && (c4.push(f2[t7]), l3.push(n4));
              }
              if (a2(g2, 0)) if (a2(u3[e6], 0)) {
                if (0 === s3) {
                  const t7 = [...u3];
                  t7[e6] = 1;
                  for (let e7 = 0, n4 = l3.length; e7 < n4; e7++) {
                    const n5 = l3[e7];
                    t7[n5] = o2(t7[n5], c4[e7]);
                  }
                  n3.push(t7);
                }
              } else {
                if (0 === s3) return [];
                n3.splice(s3, 1), s3 -= 1, t6 -= 1;
              }
              else {
                u3[e6] = r2(u3[e6], g2);
                for (let t7 = 0, n4 = l3.length; t7 < n4; t7++) {
                  const n5 = l3[t7];
                  u3[n5] = o2(u3[n5], i2(u3[e6], c4[t7]));
                }
              }
            }
          }
          return n3.map((e6) => new s2({ data: e6.map((e7) => [e7]), size: [c3, 1] }));
        }(e4, t4);
      }, "DenseMatrix, Array | Matrix": function(e4, t4) {
        return c2(e4, t4);
      }, "Array, Array | Matrix": function(e4, t4) {
        return c2(n2(e4), t4).map((e5) => e5.valueOf());
      } });
      function c2(e4, t4) {
        const n3 = [u2(e4, t4, true)._data.map((e5) => e5[0])], c3 = e4._data, l2 = e4._size[0], f2 = e4._size[1];
        for (let e5 = 0; e5 < f2; e5++) {
          let t5 = n3.length;
          for (let s3 = 0; s3 < t5; s3++) {
            const u3 = n3[s3];
            if (a2(c3[e5][e5], 0)) if (a2(u3[e5], 0)) {
              if (0 === s3) {
                const t6 = [...u3];
                t6[e5] = 1;
                for (let n4 = e5 + 1; n4 < f2; n4++) t6[n4] = o2(t6[n4], c3[n4][e5]);
                n3.push(t6);
              }
            } else {
              if (0 === s3) return [];
              n3.splice(s3, 1), s3 -= 1, t5 -= 1;
            }
            else {
              u3[e5] = r2(u3[e5], c3[e5][e5]);
              for (let t6 = e5 + 1; t6 < f2; t6++) u3[t6] = o2(u3[t6], i2(u3[e5], c3[t6][e5]));
            }
          }
        }
        return n3.map((e5) => new s2({ data: e5.map((e6) => [e6]), size: [l2, 1] }));
      }
    }), Hc = "usolveAll", Gc = de(Hc, ["typed", "matrix", "divideScalar", "multiplyScalar", "subtractScalar", "equalScalar", "DenseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, divideScalar: r2, multiplyScalar: i2, subtractScalar: o2, equalScalar: a2, DenseMatrix: s2 } = e3;
      const u2 = kc({ DenseMatrix: s2 });
      return t3(Hc, { "SparseMatrix, Array | Matrix": function(e4, t4) {
        return function(e5, t5) {
          const n3 = [u2(e5, t5, true)._data.map((e6) => e6[0])], c3 = e5._size[0], l2 = e5._size[1], f2 = e5._values, p2 = e5._index, m2 = e5._ptr;
          for (let e6 = l2 - 1; e6 >= 0; e6--) {
            let t6 = n3.length;
            for (let s3 = 0; s3 < t6; s3++) {
              const u3 = n3[s3], c4 = [], l3 = [], d2 = m2[e6];
              let h2 = 0;
              for (let t7 = m2[e6 + 1] - 1; t7 >= d2; t7--) {
                const n4 = p2[t7];
                n4 === e6 ? h2 = f2[t7] : n4 < e6 && (c4.push(f2[t7]), l3.push(n4));
              }
              if (a2(h2, 0)) if (a2(u3[e6], 0)) {
                if (0 === s3) {
                  const t7 = [...u3];
                  t7[e6] = 1;
                  for (let e7 = 0, n4 = l3.length; e7 < n4; e7++) {
                    const n5 = l3[e7];
                    t7[n5] = o2(t7[n5], c4[e7]);
                  }
                  n3.push(t7);
                }
              } else {
                if (0 === s3) return [];
                n3.splice(s3, 1), s3 -= 1, t6 -= 1;
              }
              else {
                u3[e6] = r2(u3[e6], h2);
                for (let t7 = 0, n4 = l3.length; t7 < n4; t7++) {
                  const n5 = l3[t7];
                  u3[n5] = o2(u3[n5], i2(u3[e6], c4[t7]));
                }
              }
            }
          }
          return n3.map((e6) => new s2({ data: e6.map((e7) => [e7]), size: [c3, 1] }));
        }(e4, t4);
      }, "DenseMatrix, Array | Matrix": function(e4, t4) {
        return c2(e4, t4);
      }, "Array, Array | Matrix": function(e4, t4) {
        return c2(n2(e4), t4).map((e5) => e5.valueOf());
      } });
      function c2(e4, t4) {
        const n3 = [u2(e4, t4, true)._data.map((e5) => e5[0])], c3 = e4._data, l2 = e4._size[0];
        for (let t5 = e4._size[1] - 1; t5 >= 0; t5--) {
          let e5 = n3.length;
          for (let s3 = 0; s3 < e5; s3++) {
            const u3 = n3[s3];
            if (a2(c3[t5][t5], 0)) if (a2(u3[t5], 0)) {
              if (0 === s3) {
                const e6 = [...u3];
                e6[t5] = 1;
                for (let n4 = t5 - 1; n4 >= 0; n4--) e6[n4] = o2(e6[n4], c3[n4][t5]);
                n3.push(e6);
              }
            } else {
              if (0 === s3) return [];
              n3.splice(s3, 1), s3 -= 1, e5 -= 1;
            }
            else {
              u3[t5] = r2(u3[t5], c3[t5][t5]);
              for (let e6 = t5 - 1; e6 >= 0; e6--) u3[e6] = o2(u3[e6], i2(u3[t5], c3[e6][t5]));
            }
          }
        }
        return n3.map((e5) => new s2({ data: e5.map((e6) => [e6]), size: [l2, 1] }));
      }
    }), Zc = de("matAlgo08xS0Sid", ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return function(e4, r2, i2) {
        const o2 = e4._values, a2 = e4._index, s2 = e4._ptr, u2 = e4._size, c2 = e4._datatype || void 0 === e4._data ? e4._datatype : e4.getDataType(), l2 = r2._values, f2 = r2._index, p2 = r2._ptr, m2 = r2._size, d2 = r2._datatype || void 0 === r2._data ? r2._datatype : r2.getDataType();
        if (u2.length !== m2.length) throw new xr(u2.length, m2.length);
        if (u2[0] !== m2[0] || u2[1] !== m2[1]) throw new RangeError("Dimension mismatch. Matrix A (" + u2 + ") must match Matrix B (" + m2 + ")");
        if (!o2 || !l2) throw new Error("Cannot perform operation on Pattern Sparse Matrices");
        const h2 = u2[0], g2 = u2[1];
        let y2, x2 = n2, b2 = 0, w2 = i2;
        "string" == typeof c2 && c2 === d2 && "mixed" !== c2 && (y2 = c2, x2 = t3.find(n2, [y2, y2]), b2 = t3.convert(0, y2), w2 = t3.find(i2, [y2, y2]));
        const v2 = [], N2 = [], E2 = [], A2 = [], S2 = [];
        let M2, C2, T2, B2;
        for (let e5 = 0; e5 < g2; e5++) {
          E2[e5] = N2.length;
          const t4 = e5 + 1;
          for (C2 = s2[e5], T2 = s2[e5 + 1], M2 = C2; M2 < T2; M2++) B2 = a2[M2], S2[B2] = t4, A2[B2] = o2[M2], N2.push(B2);
          for (C2 = p2[e5], T2 = p2[e5 + 1], M2 = C2; M2 < T2; M2++) B2 = f2[M2], S2[B2] === t4 && (A2[B2] = w2(A2[B2], l2[M2]));
          for (M2 = E2[e5]; M2 < N2.length; ) {
            B2 = N2[M2];
            const e6 = A2[B2];
            x2(e6, b2) ? N2.splice(M2, 1) : (v2.push(e6), M2++);
          }
        }
        return E2[g2] = N2.length, e4.createSparseMatrix({ values: v2, index: N2, ptr: E2, size: [h2, g2], datatype: c2 === e4._datatype && d2 === r2._datatype ? y2 : void 0 });
      };
    }), Vc = de("useMatrixForArrayScalar", ["typed", "matrix"], (e3) => {
      let { typed: t3, matrix: n2 } = e3;
      return { "Array, number": t3.referTo("DenseMatrix, number", (e4) => (t4, r2) => e4(n2(t4), r2).valueOf()), "Array, BigNumber": t3.referTo("DenseMatrix, BigNumber", (e4) => (t4, r2) => e4(n2(t4), r2).valueOf()), "number, Array": t3.referTo("number, DenseMatrix", (e4) => (t4, r2) => e4(t4, n2(r2)).valueOf()), "BigNumber, Array": t3.referTo("BigNumber, DenseMatrix", (e4) => (t4, r2) => e4(t4, n2(r2)).valueOf()) };
    }), Wc = "leftShift", Yc = de(Wc, ["typed", "matrix", "equalScalar", "zeros", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, DenseMatrix: o2, concat: a2 } = e3;
      const s2 = xa({ typed: t3 }), u2 = fa({ typed: t3, equalScalar: r2 }), c2 = Zc({ typed: t3, equalScalar: r2 }), l2 = wa({ typed: t3, DenseMatrix: o2 }), f2 = $o({ typed: t3, equalScalar: r2 }), p2 = Go({ typed: t3 }), m2 = ga({ typed: t3, matrix: n2, concat: a2 }), d2 = Vc({ typed: t3, matrix: n2 });
      return t3(Wc, { "number, number": ms, "BigNumber, BigNumber": as, "bigint, bigint": (e4, t4) => e4 << t4, "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : f2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : p2(t4, n3, e4, false)), "number | BigNumber, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : l2(n3, t4, e4, true)), "number | BigNumber, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : p2(n3, t4, e4, true)) }, d2, m2({ SS: c2, DS: s2, SD: u2 }));
    }), Jc = "rightArithShift", Xc = de(Jc, ["typed", "matrix", "equalScalar", "zeros", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, DenseMatrix: o2, concat: a2 } = e3;
      const s2 = xa({ typed: t3 }), u2 = fa({ typed: t3, equalScalar: r2 }), c2 = Zc({ typed: t3, equalScalar: r2 }), l2 = wa({ typed: t3, DenseMatrix: o2 }), f2 = $o({ typed: t3, equalScalar: r2 }), p2 = Go({ typed: t3 }), m2 = ga({ typed: t3, matrix: n2, concat: a2 }), d2 = Vc({ typed: t3, matrix: n2 });
      return t3(Jc, { "number, number": ds, "BigNumber, BigNumber": ss, "bigint, bigint": (e4, t4) => e4 >> t4, "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : f2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : p2(t4, n3, e4, false)), "number | BigNumber, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : l2(n3, t4, e4, true)), "number | BigNumber, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : p2(n3, t4, e4, true)) }, d2, m2({ SS: c2, DS: s2, SD: u2 }));
    }), Qc = "rightLogShift", Kc = de(Qc, ["typed", "matrix", "equalScalar", "zeros", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, DenseMatrix: o2, concat: a2 } = e3;
      const s2 = xa({ typed: t3 }), u2 = fa({ typed: t3, equalScalar: r2 }), c2 = Zc({ typed: t3, equalScalar: r2 }), l2 = wa({ typed: t3, DenseMatrix: o2 }), f2 = $o({ typed: t3, equalScalar: r2 }), p2 = Go({ typed: t3 }), m2 = ga({ typed: t3, matrix: n2, concat: a2 }), d2 = Vc({ typed: t3, matrix: n2 });
      return t3(Qc, { "number, number": hs, "SparseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : f2(t4, n3, e4, false)), "DenseMatrix, number | BigNumber": t3.referToSelf((e4) => (t4, n3) => r2(n3, 0) ? t4.clone() : p2(t4, n3, e4, false)), "number | BigNumber, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : l2(n3, t4, e4, true)), "number | BigNumber, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => r2(t4, 0) ? i2(n3.size(), n3.storage()) : p2(n3, t4, e4, true)) }, d2, m2({ SS: c2, DS: s2, SD: u2 }));
    }), el = de("and", ["typed", "matrix", "equalScalar", "zeros", "not", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, not: o2, concat: a2 } = e3;
      const s2 = fa({ typed: t3, equalScalar: r2 }), u2 = Ma({ typed: t3, equalScalar: r2 }), c2 = $o({ typed: t3, equalScalar: r2 }), l2 = Go({ typed: t3 }), f2 = ga({ typed: t3, matrix: n2, concat: a2 });
      return t3("and", { "number, number": zs, "Complex, Complex": function(e4, t4) {
        return !(0 === e4.re && 0 === e4.im || 0 === t4.re && 0 === t4.im);
      }, "BigNumber, BigNumber": function(e4, t4) {
        return !(e4.isZero() || t4.isZero() || e4.isNaN() || t4.isNaN());
      }, "bigint, bigint": zs, "Unit, Unit": t3.referToSelf((e4) => (t4, n3) => e4(t4.value || 0, n3.value || 0)), "SparseMatrix, any": t3.referToSelf((e4) => (t4, n3) => o2(n3) ? i2(t4.size(), t4.storage()) : c2(t4, n3, e4, false)), "DenseMatrix, any": t3.referToSelf((e4) => (t4, n3) => o2(n3) ? i2(t4.size(), t4.storage()) : l2(t4, n3, e4, false)), "any, SparseMatrix": t3.referToSelf((e4) => (t4, n3) => o2(t4) ? i2(t4.size(), t4.storage()) : c2(n3, t4, e4, true)), "any, DenseMatrix": t3.referToSelf((e4) => (t4, n3) => o2(t4) ? i2(t4.size(), t4.storage()) : l2(n3, t4, e4, true)), "Array, any": t3.referToSelf((e4) => (t4, r3) => e4(n2(t4), r3).valueOf()), "any, Array": t3.referToSelf((e4) => (t4, r3) => e4(t4, n2(r3)).valueOf()) }, f2({ SS: u2, DS: s2 }));
    }), tl = "compare", nl = de(tl, ["typed", "config", "matrix", "equalScalar", "BigNumber", "Fraction", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, config: n2, equalScalar: r2, matrix: i2, BigNumber: o2, Fraction: a2, DenseMatrix: s2, concat: u2 } = e3;
      const c2 = pa({ typed: t3 }), l2 = ma({ typed: t3, equalScalar: r2 }), f2 = Ho({ typed: t3, DenseMatrix: s2 }), p2 = ga({ typed: t3, matrix: i2, concat: u2 }), m2 = ki({ typed: t3 });
      return t3(tl, rl({ typed: t3, config: n2 }), { "boolean, boolean": function(e4, t4) {
        return e4 === t4 ? 0 : e4 > t4 ? 1 : -1;
      }, "BigNumber, BigNumber": function(e4, t4) {
        return xi(e4, t4, n2.relTol, n2.absTol) ? new o2(0) : new o2(e4.cmp(t4));
      }, "bigint, bigint": function(e4, t4) {
        return e4 === t4 ? 0n : e4 > t4 ? 1n : -1n;
      }, "Fraction, Fraction": function(e4, t4) {
        return new a2(e4.compare(t4));
      }, "Complex, Complex": function() {
        throw new TypeError("No ordering relation is defined for complex numbers");
      } }, m2, p2({ SS: l2, DS: c2, Ss: f2 }));
    }), rl = de(tl, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(tl, { "number, number": function(e4, t4) {
        return _e(e4, t4, n2.relTol, n2.absTol) ? 0 : e4 > t4 ? 1 : -1;
      } });
    });
    var il = n(880);
    const ol = "compareNatural", al = de(ol, ["typed", "compare"], (e3) => {
      let { typed: t3, compare: n2 } = e3;
      const r2 = n2.signatures["boolean,boolean"];
      return t3(ol, { "any, any": function e4(t4, a2) {
        const s2 = oe(t4), u2 = oe(a2);
        let c2;
        if (!("number" !== s2 && "BigNumber" !== s2 && "Fraction" !== s2 && "bigint" !== s2 || "number" !== u2 && "BigNumber" !== u2 && "Fraction" !== u2 && "bigint" !== u2)) return c2 = n2(t4, a2), "0" !== c2.toString() ? c2 > 0 ? 1 : -1 : il(s2, u2);
        const l2 = ["Array", "DenseMatrix", "SparseMatrix"];
        if (l2.includes(s2) || l2.includes(u2)) return c2 = i2(e4, t4, a2), 0 !== c2 ? c2 : il(s2, u2);
        if (s2 !== u2) return il(s2, u2);
        if ("Complex" === s2) return function(e5, t5) {
          return e5.re > t5.re ? 1 : e5.re < t5.re ? -1 : e5.im > t5.im ? 1 : e5.im < t5.im ? -1 : 0;
        }(t4, a2);
        if ("Unit" === s2) return t4.equalBase(a2) ? e4(t4.value, a2.value) : o2(e4, t4.formatUnits(), a2.formatUnits());
        if ("boolean" === s2) return r2(t4, a2);
        if ("string" === s2) return il(t4, a2);
        if ("Object" === s2) return function(e5, t5, n3) {
          const r3 = Object.keys(t5), i3 = Object.keys(n3);
          r3.sort(il), i3.sort(il);
          const a3 = o2(e5, r3, i3);
          if (0 !== a3) return a3;
          for (let o3 = 0; o3 < r3.length; o3++) {
            const a4 = e5(t5[r3[o3]], n3[i3[o3]]);
            if (0 !== a4) return a4;
          }
          return 0;
        }(e4, t4, a2);
        if ("null" === s2) return 0;
        if ("undefined" === s2) return 0;
        throw new TypeError('Unsupported type of value "' + s2 + '"');
      } });
      function i2(e4, t4, n3) {
        return M(t4) && M(n3) ? o2(e4, t4.toJSON().values, n3.toJSON().values) : M(t4) ? i2(e4, t4.toArray(), n3) : M(n3) ? i2(e4, t4, n3.toArray()) : S(t4) ? i2(e4, t4.toJSON().data, n3) : S(n3) ? i2(e4, t4, n3.toJSON().data) : Array.isArray(t4) ? Array.isArray(n3) ? o2(e4, t4, n3) : i2(e4, t4, [n3]) : i2(e4, [t4], n3);
      }
      function o2(e4, t4, n3) {
        for (let r3 = 0, i3 = Math.min(t4.length, n3.length); r3 < i3; r3++) {
          const i4 = e4(t4[r3], n3[r3]);
          if (0 !== i4) return i4;
        }
        return t4.length > n3.length ? 1 : t4.length < n3.length ? -1 : 0;
      }
    }), sl = "compareText", ul = ["typed", "matrix", "concat"];
    yr.signature = "any, any";
    const cl = de(sl, ul, (e3) => {
      let { typed: t3, matrix: n2, concat: r2 } = e3;
      const i2 = ga({ typed: t3, matrix: n2, concat: r2 });
      return t3(sl, yr, i2({ elop: yr, Ds: true }));
    }), ll = "equal", fl = de(ll, ["typed", "matrix", "equalScalar", "DenseMatrix", "SparseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2, SparseMatrix: a2 } = e3;
      const s2 = pa({ typed: t3 }), u2 = Ns({ typed: t3, SparseMatrix: a2 }), c2 = Ho({ typed: t3, DenseMatrix: i2 }), l2 = ga({ typed: t3, matrix: n2 });
      return t3(ll, pl({ typed: t3, equalScalar: r2 }), l2({ elop: r2, SS: u2, DS: s2, Ss: c2 }));
    }), pl = de(ll, ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return t3(ll, { "any, any": function(e4, t4) {
        return null === e4 ? null === t4 : null === t4 ? null === e4 : void 0 === e4 ? void 0 === t4 : void 0 === t4 ? void 0 === e4 : n2(e4, t4);
      } });
    }), ml = "equalText", dl = de(ml, ["typed", "compareText", "isZero"], (e3) => {
      let { typed: t3, compareText: n2, isZero: r2 } = e3;
      return t3(ml, { "any, any": function(e4, t4) {
        return r2(n2(e4, t4));
      } });
    }), hl = "smaller", gl = de(hl, ["typed", "config", "bignumber", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, bignumber: r2, matrix: i2, DenseMatrix: o2, concat: a2, SparseMatrix: s2 } = e3;
      const u2 = pa({ typed: t3 }), c2 = Ns({ typed: t3, SparseMatrix: s2 }), l2 = Ho({ typed: t3, DenseMatrix: o2 }), f2 = ga({ typed: t3, matrix: i2, concat: a2 }), p2 = ki({ typed: t3 });
      function m2(e4, t4) {
        return e4.lt(t4) && !xi(e4, t4, n2.relTol, n2.absTol);
      }
      return t3(hl, yl({ typed: t3, config: n2 }), { "boolean, boolean": (e4, t4) => e4 < t4, "BigNumber, BigNumber": m2, "bigint, bigint": (e4, t4) => e4 < t4, "Fraction, Fraction": (e4, t4) => -1 === e4.compare(t4), "Fraction, BigNumber": function(e4, t4) {
        return m2(r2(e4), t4);
      }, "BigNumber, Fraction": function(e4, t4) {
        return m2(e4, r2(t4));
      }, "Complex, Complex": function(e4, t4) {
        throw new TypeError("No ordering relation is defined for complex numbers");
      } }, p2, f2({ SS: c2, DS: u2, Ss: l2 }));
    }), yl = de(hl, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(hl, { "number, number": function(e4, t4) {
        return e4 < t4 && !_e(e4, t4, n2.relTol, n2.absTol);
      } });
    }), xl = "smallerEq", bl = de(xl, ["typed", "config", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, DenseMatrix: i2, concat: o2, SparseMatrix: a2 } = e3;
      const s2 = pa({ typed: t3 }), u2 = Ns({ typed: t3, SparseMatrix: a2 }), c2 = Ho({ typed: t3, DenseMatrix: i2 }), l2 = ga({ typed: t3, matrix: r2, concat: o2 }), f2 = ki({ typed: t3 });
      return t3(xl, wl({ typed: t3, config: n2 }), { "boolean, boolean": (e4, t4) => e4 <= t4, "BigNumber, BigNumber": function(e4, t4) {
        return e4.lte(t4) || xi(e4, t4, n2.relTol, n2.absTol);
      }, "bigint, bigint": (e4, t4) => e4 <= t4, "Fraction, Fraction": (e4, t4) => 1 !== e4.compare(t4), "Complex, Complex": function() {
        throw new TypeError("No ordering relation is defined for complex numbers");
      } }, f2, l2({ SS: u2, DS: s2, Ss: c2 }));
    }), wl = de(xl, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(xl, { "number, number": function(e4, t4) {
        return e4 <= t4 || _e(e4, t4, n2.relTol, n2.absTol);
      } });
    }), vl = "larger", Nl = de(vl, ["typed", "config", "bignumber", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, bignumber: r2, matrix: i2, DenseMatrix: o2, concat: a2, SparseMatrix: s2 } = e3;
      const u2 = pa({ typed: t3 }), c2 = Ns({ typed: t3, SparseMatrix: s2 }), l2 = Ho({ typed: t3, DenseMatrix: o2 }), f2 = ga({ typed: t3, matrix: i2, concat: a2 }), p2 = ki({ typed: t3 });
      function m2(e4, t4) {
        return e4.gt(t4) && !xi(e4, t4, n2.relTol, n2.absTol);
      }
      return t3(vl, El({ typed: t3, config: n2 }), { "boolean, boolean": (e4, t4) => e4 > t4, "BigNumber, BigNumber": m2, "bigint, bigint": (e4, t4) => e4 > t4, "Fraction, Fraction": (e4, t4) => 1 === e4.compare(t4), "Fraction, BigNumber": function(e4, t4) {
        return m2(r2(e4), t4);
      }, "BigNumber, Fraction": function(e4, t4) {
        return m2(e4, r2(t4));
      }, "Complex, Complex": function() {
        throw new TypeError("No ordering relation is defined for complex numbers");
      } }, p2, f2({ SS: c2, DS: u2, Ss: l2 }));
    }), El = de(vl, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(vl, { "number, number": function(e4, t4) {
        return e4 > t4 && !_e(e4, t4, n2.relTol, n2.absTol);
      } });
    }), Al = "largerEq", Sl = de(Al, ["typed", "config", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, DenseMatrix: i2, concat: o2, SparseMatrix: a2 } = e3;
      const s2 = pa({ typed: t3 }), u2 = Ns({ typed: t3, SparseMatrix: a2 }), c2 = Ho({ typed: t3, DenseMatrix: i2 }), l2 = ga({ typed: t3, matrix: r2, concat: o2 }), f2 = ki({ typed: t3 });
      return t3(Al, Ml({ typed: t3, config: n2 }), { "boolean, boolean": (e4, t4) => e4 >= t4, "BigNumber, BigNumber": function(e4, t4) {
        return e4.gte(t4) || xi(e4, t4, n2.relTol, n2.absTol);
      }, "bigint, bigint": function(e4, t4) {
        return e4 >= t4;
      }, "Fraction, Fraction": (e4, t4) => -1 !== e4.compare(t4), "Complex, Complex": function() {
        throw new TypeError("No ordering relation is defined for complex numbers");
      } }, f2, l2({ SS: u2, DS: s2, Ss: c2 }));
    }), Ml = de(Al, ["typed", "config"], (e3) => {
      let { typed: t3, config: n2 } = e3;
      return t3(Al, { "number, number": function(e4, t4) {
        return e4 >= t4 || _e(e4, t4, n2.relTol, n2.absTol);
      } });
    }), Cl = "deepEqual", Tl = de(Cl, ["typed", "equal"], (e3) => {
      let { typed: t3, equal: n2 } = e3;
      return t3(Cl, { "any, any": function(e4, t4) {
        return r2(e4.valueOf(), t4.valueOf());
      } });
      function r2(e4, t4) {
        if (Array.isArray(e4)) {
          if (Array.isArray(t4)) {
            const n3 = e4.length;
            if (n3 !== t4.length) return false;
            for (let i2 = 0; i2 < n3; i2++) if (!r2(e4[i2], t4[i2])) return false;
            return true;
          }
          return false;
        }
        return !Array.isArray(t4) && n2(e4, t4);
      }
    }), Bl = "unequal", Fl = de(Bl, ["typed", "config", "equalScalar", "matrix", "DenseMatrix", "concat", "SparseMatrix"], (e3) => {
      let { typed: t3, config: n2, equalScalar: r2, matrix: i2, DenseMatrix: o2, concat: a2, SparseMatrix: s2 } = e3;
      const u2 = pa({ typed: t3 }), c2 = Ns({ typed: t3, SparseMatrix: s2 }), l2 = Ho({ typed: t3, DenseMatrix: o2 }), f2 = ga({ typed: t3, matrix: i2, concat: a2 });
      return t3(Bl, Dl({ typed: t3, equalScalar: r2 }), f2({ elop: function(e4, t4) {
        return !r2(e4, t4);
      }, SS: c2, DS: u2, Ss: l2 }));
    }), Dl = de(Bl, ["typed", "equalScalar"], (e3) => {
      let { typed: t3, equalScalar: n2 } = e3;
      return t3(Bl, { "any, any": function(e4, t4) {
        return null === e4 ? null !== t4 : null === t4 ? null !== e4 : void 0 === e4 ? void 0 !== t4 : void 0 === t4 ? void 0 !== e4 : !n2(e4, t4);
      } });
    }), Ol = "partitionSelect", _l = de(Ol, ["typed", "isNumeric", "isNaN", "compare"], (e3) => {
      let { typed: t3, isNumeric: n2, isNaN: r2, compare: i2 } = e3;
      const o2 = i2, a2 = (e4, t4) => -i2(e4, t4);
      return t3(Ol, { "Array | Matrix, number": function(e4, t4) {
        return s2(e4, t4, o2);
      }, "Array | Matrix, number, string": function(e4, t4, n3) {
        if ("asc" === n3) return s2(e4, t4, o2);
        if ("desc" === n3) return s2(e4, t4, a2);
        throw new Error('Compare string must be "asc" or "desc"');
      }, "Array | Matrix, number, function": s2 });
      function s2(e4, t4, n3) {
        if (!ye(t4) || t4 < 0) throw new Error("k must be a non-negative integer");
        if (E(e4)) {
          if (e4.size().length > 1) throw new Error("Only one dimensional matrices supported");
          return u2(e4.valueOf(), t4, n3);
        }
        if (Array.isArray(e4)) return u2(e4, t4, n3);
      }
      function u2(e4, t4, i3) {
        if (t4 >= e4.length) throw new Error("k out of bounds");
        for (let t5 = 0; t5 < e4.length; t5++) if (n2(e4[t5]) && r2(e4[t5])) return e4[t5];
        let o3 = 0, a3 = e4.length - 1;
        for (; o3 < a3; ) {
          let n3 = o3, r3 = a3;
          const s3 = e4[Math.floor(Math.random() * (a3 - o3 + 1)) + o3];
          for (; n3 < r3; ) if (i3(e4[n3], s3) >= 0) {
            const t5 = e4[r3];
            e4[r3] = e4[n3], e4[n3] = t5, --r3;
          } else ++n3;
          i3(e4[n3], s3) > 0 && --n3, t4 <= n3 ? a3 = n3 : o3 = n3 + 1;
        }
        return e4[t4];
      }
    }), zl = "sort", Il = de(zl, ["typed", "matrix", "compare", "compareNatural"], (e3) => {
      let { typed: t3, matrix: n2, compare: r2, compareNatural: i2 } = e3;
      const o2 = r2, a2 = (e4, t4) => -r2(e4, t4);
      return t3(zl, { Array: function(e4) {
        return u2(e4), e4.sort(o2);
      }, Matrix: function(e4) {
        return c2(e4), n2(e4.toArray().sort(o2), e4.storage());
      }, "Array, function": function(e4, t4) {
        return u2(e4), e4.sort(t4);
      }, "Matrix, function": function(e4, t4) {
        return c2(e4), n2(e4.toArray().sort(t4), e4.storage());
      }, "Array, string": function(e4, t4) {
        return u2(e4), e4.sort(s2(t4));
      }, "Matrix, string": function(e4, t4) {
        return c2(e4), n2(e4.toArray().sort(s2(t4)), e4.storage());
      } });
      function s2(e4) {
        if ("asc" === e4) return o2;
        if ("desc" === e4) return a2;
        if ("natural" === e4) return i2;
        throw new Error('String "asc", "desc", or "natural" expected');
      }
      function u2(e4) {
        if (1 !== wr(e4).length) throw new Error("One dimensional array expected");
      }
      function c2(e4) {
        if (1 !== e4.size().length) throw new Error("One dimensional matrix expected");
      }
    }), ql = de("max", ["typed", "config", "numeric", "larger", "isNaN"], (e3) => {
      let { typed: t3, config: n2, numeric: r2, larger: i2, isNaN: o2 } = e3;
      return t3("max", { "Array | Matrix": s2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        return ci(e4, t4.valueOf(), a2);
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("Scalar values expected in function max");
        return s2(e4);
      } });
      function a2(e4, t4) {
        try {
          return i2(e4, t4) ? e4 : t4;
        } catch (e5) {
          throw nc(e5, "max", t4);
        }
      }
      function s2(e4) {
        let t4;
        if (si(e4, function(e5) {
          try {
            (o2(e5) || void 0 === t4 || i2(e5, t4)) && (t4 = e5);
          } catch (t5) {
            throw nc(t5, "max", e5);
          }
        }), void 0 === t4) throw new Error("Cannot calculate max of an empty array");
        return "string" == typeof t4 && (t4 = r2(t4, xe(t4, n2))), t4;
      }
    }), kl = de("min", ["typed", "config", "numeric", "smaller", "isNaN"], (e3) => {
      let { typed: t3, config: n2, numeric: r2, smaller: i2, isNaN: o2 } = e3;
      return t3("min", { "Array | Matrix": s2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        return ci(e4, t4.valueOf(), a2);
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("Scalar values expected in function min");
        return s2(e4);
      } });
      function a2(e4, t4) {
        try {
          return i2(e4, t4) ? e4 : t4;
        } catch (e5) {
          throw nc(e5, "min", t4);
        }
      }
      function s2(e4) {
        let t4;
        if (si(e4, function(e5) {
          try {
            (o2(e5) || void 0 === t4 || i2(e5, t4)) && (t4 = e5);
          } catch (t5) {
            throw nc(t5, "min", e5);
          }
        }), void 0 === t4) throw new Error("Cannot calculate min of an empty array");
        return "string" == typeof t4 && (t4 = r2(t4, xe(t4, n2))), t4;
      }
    }), Rl = de("ImmutableDenseMatrix", ["smaller", "DenseMatrix"], (e3) => {
      let { smaller: t3, DenseMatrix: n2 } = e3;
      function r2(e4, t4) {
        if (!(this instanceof r2)) throw new SyntaxError("Constructor must be called with the new operator");
        if (t4 && !v(t4)) throw new Error("Invalid datatype: " + t4);
        if (E(e4) || N(e4)) {
          const r3 = new n2(e4, t4);
          this._data = r3._data, this._size = r3._size, this._datatype = r3._datatype, this._min = null, this._max = null;
        } else if (e4 && N(e4.data) && N(e4.size)) this._data = e4.data, this._size = e4.size, this._datatype = e4.datatype, this._min = void 0 !== e4.min ? e4.min : null, this._max = void 0 !== e4.max ? e4.max : null;
        else {
          if (e4) throw new TypeError("Unsupported type of data (" + oe(e4) + ")");
          this._data = [], this._size = [0], this._datatype = t4, this._min = null, this._max = null;
        }
      }
      return r2.prototype = new n2(), r2.prototype.type = "ImmutableDenseMatrix", r2.prototype.isImmutableDenseMatrix = true, r2.prototype.subset = function(e4) {
        switch (arguments.length) {
          case 1: {
            const t4 = n2.prototype.subset.call(this, e4);
            return E(t4) ? new r2({ data: t4._data, size: t4._size, datatype: t4._datatype }) : t4;
          }
          case 2:
          case 3:
            throw new Error("Cannot invoke set subset on an Immutable Matrix instance");
          default:
            throw new SyntaxError("Wrong number of arguments");
        }
      }, r2.prototype.set = function() {
        throw new Error("Cannot invoke set on an Immutable Matrix instance");
      }, r2.prototype.resize = function() {
        throw new Error("Cannot invoke resize on an Immutable Matrix instance");
      }, r2.prototype.reshape = function() {
        throw new Error("Cannot invoke reshape on an Immutable Matrix instance");
      }, r2.prototype.clone = function() {
        return new r2({ data: ae(this._data), size: ae(this._size), datatype: this._datatype });
      }, r2.prototype.toJSON = function() {
        return { mathjs: "ImmutableDenseMatrix", data: this._data, size: this._size, datatype: this._datatype };
      }, r2.fromJSON = function(e4) {
        return new r2(e4);
      }, r2.prototype.swapRows = function() {
        throw new Error("Cannot invoke swapRows on an Immutable Matrix instance");
      }, r2.prototype.min = function() {
        if (null === this._min) {
          let e4 = null;
          this.forEach(function(n3) {
            (null === e4 || t3(n3, e4)) && (e4 = n3);
          }), this._min = null !== e4 ? e4 : void 0;
        }
        return this._min;
      }, r2.prototype.max = function() {
        if (null === this._max) {
          let e4 = null;
          this.forEach(function(n3) {
            (null === e4 || t3(e4, n3)) && (e4 = n3);
          }), this._max = null !== e4 ? e4 : void 0;
        }
        return this._max;
      }, r2;
    }, { isClass: true }), Pl = de("Index", ["ImmutableDenseMatrix", "getMatrixDataType"], (e3) => {
      let { ImmutableDenseMatrix: t3, getMatrixDataType: n2 } = e3;
      function r2() {
        if (!(this instanceof r2)) throw new SyntaxError("Constructor must be called with the new operator");
        this._dimensions = [], this._sourceSize = [], this._isScalar = true;
        for (let e4 = 0, t4 = arguments.length; e4 < t4; e4++) {
          const t5 = e4 < 0 || arguments.length <= e4 ? void 0 : arguments[e4], r3 = N(t5), o2 = E(t5), a2 = typeof t5;
          let s2 = null;
          if (C(t5)) this._dimensions.push(t5), this._isScalar = false;
          else if (r3 || o2) {
            let e5;
            this._isScalar = false, "boolean" === n2(t5) ? (r3 && (e5 = i2(Ul(t5).valueOf())), o2 && (e5 = i2(Ul(t5._data).valueOf())), s2 = t5.valueOf().length) : e5 = i2(t5.valueOf()), this._dimensions.push(e5);
          } else if ("number" === a2) this._dimensions.push(t5);
          else if ("bigint" === a2) this._dimensions.push(Number(t5));
          else {
            if ("string" !== a2) throw new TypeError("Dimension must be an Array, Matrix, number, bigint, string, or Range");
            this._dimensions.push(t5);
          }
          this._sourceSize.push(s2);
        }
      }
      function i2(e4) {
        for (let t4 = 0, n4 = e4.length; t4 < n4; t4++) if (!h(e4[t4]) || !ye(e4[t4])) throw new TypeError("Index parameters must be positive integer numbers");
        const n3 = new t3();
        return n3._data = e4, n3._size = [e4.length], n3;
      }
      return r2.prototype.type = "Index", r2.prototype.isIndex = true, r2.prototype.clone = function() {
        const e4 = new r2();
        return e4._dimensions = ae(this._dimensions), e4._isScalar = this._isScalar, e4._sourceSize = this._sourceSize, e4;
      }, r2.create = function(e4) {
        const t4 = new r2();
        return r2.apply(t4, e4), t4;
      }, r2.prototype.size = function() {
        const e4 = [];
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) {
          const n4 = this._dimensions[t4];
          e4[t4] = v(n4) || h(n4) ? 1 : n4.size()[0];
        }
        return e4;
      }, r2.prototype.max = function() {
        const e4 = [];
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) {
          const n4 = this._dimensions[t4];
          e4[t4] = v(n4) || h(n4) ? n4 : n4.max();
        }
        return e4;
      }, r2.prototype.min = function() {
        const e4 = [];
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) {
          const n4 = this._dimensions[t4];
          e4[t4] = v(n4) || h(n4) ? n4 : n4.min();
        }
        return e4;
      }, r2.prototype.forEach = function(e4) {
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) e4(this._dimensions[t4], t4, this);
      }, r2.prototype.dimension = function(e4) {
        var t4;
        return h(e4) && null !== (t4 = this._dimensions[e4]) && void 0 !== t4 ? t4 : null;
      }, r2.prototype.isObjectProperty = function() {
        return 1 === this._dimensions.length && v(this._dimensions[0]);
      }, r2.prototype.getObjectProperty = function() {
        return this.isObjectProperty() ? this._dimensions[0] : null;
      }, r2.prototype.isScalar = function() {
        return this._isScalar;
      }, r2.prototype.toArray = function() {
        const e4 = [];
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) {
          const n4 = this._dimensions[t4];
          e4.push(v(n4) || h(n4) ? n4 : n4.toArray());
        }
        return e4;
      }, r2.prototype.valueOf = r2.prototype.toArray, r2.prototype.toString = function() {
        const e4 = [];
        for (let t4 = 0, n3 = this._dimensions.length; t4 < n3; t4++) {
          const n4 = this._dimensions[t4];
          v(n4) ? e4.push(JSON.stringify(n4)) : e4.push(n4.toString());
        }
        return "[" + e4.join(", ") + "]";
      }, r2.prototype.toJSON = function() {
        return { mathjs: "Index", dimensions: this._dimensions };
      }, r2.fromJSON = function(e4) {
        return r2.create(e4.dimensions);
      }, r2;
    }, { isClass: true });
    function Ul(e3) {
      const t3 = [];
      return e3.forEach((e4, n2) => {
        e4 && t3.push(n2);
      }), t3;
    }
    const jl = de("FibonacciHeap", ["smaller", "larger"], (e3) => {
      let { smaller: t3, larger: n2 } = e3;
      const r2 = 1 / Math.log((1 + Math.sqrt(5)) / 2);
      function i2() {
        if (!(this instanceof i2)) throw new SyntaxError("Constructor must be called with the new operator");
        this._minimum = null, this._size = 0;
      }
      function o2(e4, t4, n3) {
        t4.left.right = t4.right, t4.right.left = t4.left, n3.degree--, n3.child === t4 && (n3.child = t4.right), 0 === n3.degree && (n3.child = null), t4.left = e4, t4.right = e4.right, e4.right = t4, t4.right.left = t4, t4.parent = null, t4.mark = false;
      }
      function a2(e4, t4) {
        const n3 = t4.parent;
        n3 && (t4.mark ? (o2(e4, t4, n3), a2(n3)) : t4.mark = true);
      }
      i2.prototype.type = "FibonacciHeap", i2.prototype.isFibonacciHeap = true, i2.prototype.insert = function(e4, n3) {
        const r3 = { key: e4, value: n3, degree: 0 };
        if (this._minimum) {
          const n4 = this._minimum;
          r3.left = n4, r3.right = n4.right, n4.right = r3, r3.right.left = r3, t3(e4, n4.key) && (this._minimum = r3);
        } else r3.left = r3, r3.right = r3, this._minimum = r3;
        return this._size++, r3;
      }, i2.prototype.size = function() {
        return this._size;
      }, i2.prototype.clear = function() {
        this._minimum = null, this._size = 0;
      }, i2.prototype.isEmpty = function() {
        return 0 === this._size;
      }, i2.prototype.extractMinimum = function() {
        const e4 = this._minimum;
        if (null === e4) return e4;
        let i3 = this._minimum, o3 = e4.degree, a3 = e4.child;
        for (; o3 > 0; ) {
          const e5 = a3.right;
          a3.left.right = a3.right, a3.right.left = a3.left, a3.left = i3, a3.right = i3.right, i3.right = a3, a3.right.left = a3, a3.parent = null, a3 = e5, o3--;
        }
        return e4.left.right = e4.right, e4.right.left = e4.left, e4 === e4.right ? i3 = null : (i3 = e4.right, i3 = function(e5, i4) {
          const o4 = Math.floor(Math.log(i4) * r2) + 1, a4 = new Array(o4);
          let u2, c2 = 0, l2 = e5;
          if (l2) for (c2++, l2 = l2.right; l2 !== e5; ) c2++, l2 = l2.right;
          for (; c2 > 0; ) {
            let e6 = l2.degree;
            const t4 = l2.right;
            for (; u2 = a4[e6], u2; ) {
              if (n2(l2.key, u2.key)) {
                const e7 = u2;
                u2 = l2, l2 = e7;
              }
              s2(u2, l2), a4[e6] = null, e6++;
            }
            a4[e6] = l2, l2 = t4, c2--;
          }
          e5 = null;
          for (let n3 = 0; n3 < o4; n3++) u2 = a4[n3], u2 && (e5 ? (u2.left.right = u2.right, u2.right.left = u2.left, u2.left = e5, u2.right = e5.right, e5.right = u2, u2.right.left = u2, t3(u2.key, e5.key) && (e5 = u2)) : e5 = u2);
          return e5;
        }(i3, this._size)), this._size--, this._minimum = i3, e4;
      }, i2.prototype.remove = function(e4) {
        this._minimum = function(e5, n3) {
          n3.key = -1;
          const r3 = n3.parent;
          return r3 && t3(n3.key, r3.key) && (o2(e5, n3, r3), a2(e5, r3)), t3(n3.key, e5.key) && (e5 = n3), e5;
        }(this._minimum, e4), this.extractMinimum();
      };
      const s2 = function(e4, t4) {
        e4.left.right = e4.right, e4.right.left = e4.left, e4.parent = t4, t4.child ? (e4.left = t4.child, e4.right = t4.child.right, t4.child.right = e4, e4.right.left = e4) : (t4.child = e4, e4.right = e4, e4.left = e4), t4.degree++, e4.mark = false;
      };
      return i2;
    }, { isClass: true }), Ll = de("Spa", ["addScalar", "equalScalar", "FibonacciHeap"], (e3) => {
      let { addScalar: t3, equalScalar: n2, FibonacciHeap: r2 } = e3;
      function i2() {
        if (!(this instanceof i2)) throw new SyntaxError("Constructor must be called with the new operator");
        this._values = [], this._heap = new r2();
      }
      return i2.prototype.type = "Spa", i2.prototype.isSpa = true, i2.prototype.set = function(e4, t4) {
        if (this._values[e4]) this._values[e4].value = t4;
        else {
          const n3 = this._heap.insert(e4, t4);
          this._values[e4] = n3;
        }
      }, i2.prototype.get = function(e4) {
        const t4 = this._values[e4];
        return t4 ? t4.value : 0;
      }, i2.prototype.accumulate = function(e4, n3) {
        let r3 = this._values[e4];
        r3 ? r3.value = t3(r3.value, n3) : (r3 = this._heap.insert(e4, n3), this._values[e4] = r3);
      }, i2.prototype.forEach = function(e4, t4, r3) {
        const i3 = this._heap, o2 = this._values, a2 = [];
        let s2 = i3.extractMinimum();
        for (s2 && a2.push(s2); s2 && s2.key <= t4; ) s2.key >= e4 && (n2(s2.value, 0) || r3(s2.key, s2.value, this)), s2 = i3.extractMinimum(), s2 && a2.push(s2);
        for (let e5 = 0; e5 < a2.length; e5++) {
          const t5 = a2[e5];
          s2 = i3.insert(t5.key, t5.value), o2[s2.key] = s2;
        }
      }, i2.prototype.swap = function(e4, t4) {
        let n3 = this._values[e4], r3 = this._values[t4];
        if (!n3 && r3) n3 = this._heap.insert(e4, r3.value), this._heap.remove(r3), this._values[e4] = n3, this._values[t4] = void 0;
        else if (n3 && !r3) r3 = this._heap.insert(t4, n3.value), this._heap.remove(n3), this._values[t4] = r3, this._values[e4] = void 0;
        else if (n3 && r3) {
          const e5 = n3.value;
          n3.value = r3.value, r3.value = e5;
        }
      }, i2;
    }, { isClass: true });
    function $l(e3) {
      let t3 = 0, n2 = 1, r2 = /* @__PURE__ */ Object.create(null), i2 = /* @__PURE__ */ Object.create(null), o2 = 0;
      const a2 = function(e4) {
        const a3 = i2[e4];
        if (a3 && (delete r2[a3], delete i2[e4], --t3, n2 === a3)) {
          if (!t3) return o2 = 0, void (n2 = 1);
          for (; !Object.prototype.hasOwnProperty.call(r2, ++n2); ) ;
        }
      };
      return e3 = Math.abs(e3), { hit: function(s2) {
        const u2 = i2[s2], c2 = ++o2;
        if (r2[c2] = s2, i2[s2] = c2, !u2) {
          if (++t3, t3 <= e3) return;
          return s2 = r2[n2], a2(s2), s2;
        }
        if (delete r2[u2], n2 === u2) for (; !Object.prototype.hasOwnProperty.call(r2, ++n2); ) ;
      }, delete: a2, clear: function() {
        t3 = o2 = 0, n2 = 1, r2 = /* @__PURE__ */ Object.create(null), i2 = /* @__PURE__ */ Object.create(null);
      } };
    }
    function Hl(e3) {
      let { hasher: t3, limit: n2 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return n2 = null == n2 ? Number.POSITIVE_INFINITY : n2, t3 = null == t3 ? JSON.stringify : t3, function r2() {
        "object" != typeof r2.cache && (r2.cache = { values: /* @__PURE__ */ new Map(), lru: $l(n2 || Number.POSITIVE_INFINITY) });
        const i2 = [];
        for (let e4 = 0; e4 < arguments.length; e4++) i2[e4] = arguments[e4];
        const o2 = t3(i2);
        if (r2.cache.values.has(o2)) return r2.cache.lru.hit(o2), r2.cache.values.get(o2);
        const a2 = e3.apply(e3, i2);
        return r2.cache.values.set(o2, a2), r2.cache.values.delete(r2.cache.lru.hit(o2)), a2;
      };
    }
    const Gl = Hl(function(e3) {
      return new e3(1).exp();
    }, { hasher: Yl }), Zl = Hl(function(e3) {
      return new e3(1).plus(new e3(5).sqrt()).div(2);
    }, { hasher: Yl }), Vl = Hl(function(e3) {
      return e3.acos(-1);
    }, { hasher: Yl }), Wl = Hl(function(e3) {
      return Vl(e3).times(2);
    }, { hasher: Yl });
    function Yl(e3) {
      return e3[0].precision;
    }
    const Jl = de("Unit", ["?on", "config", "addScalar", "subtractScalar", "multiplyScalar", "divideScalar", "pow", "abs", "fix", "round", "equal", "isNumeric", "format", "number", "Complex", "BigNumber", "Fraction"], (e3) => {
      let { on: t3, config: n2, addScalar: r2, subtractScalar: i2, multiplyScalar: o2, divideScalar: a2, pow: s2, abs: u2, fix: c2, round: l2, equal: f2, isNumeric: p2, format: m2, number: d2, Complex: h2, BigNumber: g2, Fraction: y2 } = e3;
      const b2 = d2, v2 = false, N2 = true;
      function E2(e4, t4) {
        if (!(this instanceof E2)) throw new Error("Constructor must be called with the new operator");
        if (null != e4 && !p2(e4) && !x(e4)) throw new TypeError("First parameter in Unit constructor must be number, BigNumber, Fraction, Complex, or undefined");
        if (this.fixPrefix = v2, this.skipAutomaticSimplification = N2, void 0 === t4) this.units = [], this.dimensions = P2.map((e5) => 0);
        else if ("string" == typeof t4) {
          const e5 = E2.parse(t4);
          this.units = e5.units, this.dimensions = e5.dimensions;
        } else {
          if (!w(t4) || null !== t4.value) throw new TypeError("Second parameter in Unit constructor must be a string or valueless Unit");
          this.fixPrefix = t4.fixPrefix, this.skipAutomaticSimplification = t4.skipAutomaticSimplification, this.dimensions = t4.dimensions.slice(0), this.units = t4.units.map((e5) => sr({}, e5));
        }
        this.value = this._normalize(e4);
      }
      let A2, S2, M2;
      function C2() {
        for (; " " === M2 || "	" === M2; ) B2();
      }
      function T2(e4) {
        return e4 >= "0" && e4 <= "9";
      }
      function B2() {
        S2++, M2 = A2.charAt(S2);
      }
      function F2(e4) {
        S2 = e4, M2 = A2.charAt(S2);
      }
      function D2() {
        let e4 = "";
        const t4 = S2;
        if ("+" === M2 ? B2() : "-" === M2 && (e4 += M2, B2()), !function(e5) {
          return e5 >= "0" && e5 <= "9" || "." === e5;
        }(M2)) return F2(t4), null;
        if ("." === M2) {
          if (e4 += M2, B2(), !T2(M2)) return F2(t4), null;
        } else {
          for (; T2(M2); ) e4 += M2, B2();
          "." === M2 && (e4 += M2, B2());
        }
        for (; T2(M2); ) e4 += M2, B2();
        if ("E" === M2 || "e" === M2) {
          let t5 = "";
          const n3 = S2;
          if (t5 += M2, B2(), "+" !== M2 && "-" !== M2 || (t5 += M2, B2()), !T2(M2)) return F2(n3), e4;
          for (e4 += t5; T2(M2); ) e4 += M2, B2();
        }
        return e4;
      }
      function O2() {
        let e4 = "";
        for (; T2(M2) || E2.isValidAlpha(M2); ) e4 += M2, B2();
        const t4 = e4.charAt(0);
        return E2.isValidAlpha(t4) ? e4 : null;
      }
      function _2(e4) {
        return M2 === e4 ? (B2(), e4) : null;
      }
      Object.defineProperty(E2, "name", { value: "Unit" }), E2.prototype.constructor = E2, E2.prototype.type = "Unit", E2.prototype.isUnit = true, E2.parse = function(e4, t4) {
        if (t4 = t4 || {}, A2 = e4, S2 = -1, M2 = "", "string" != typeof A2) throw new TypeError("Invalid argument in Unit.parse, string expected");
        const r3 = new E2();
        r3.units = [];
        let i3 = 1, o3 = false;
        B2(), C2();
        const a3 = D2();
        let s3 = null;
        if (a3) {
          if ("BigNumber" === n2.number) s3 = new g2(a3);
          else if ("Fraction" === n2.number) try {
            s3 = new y2(a3);
          } catch (e5) {
            s3 = parseFloat(a3);
          }
          else s3 = parseFloat(a3);
          C2(), _2("*") ? (i3 = 1, o3 = true) : _2("/") && (i3 = -1, o3 = true);
        }
        const u3 = [];
        let c3 = 1;
        for (; ; ) {
          for (C2(); "(" === M2; ) u3.push(i3), c3 *= i3, i3 = 1, B2(), C2();
          let t5;
          if (!M2) break;
          {
            const e5 = M2;
            if (t5 = O2(), null === t5) throw new SyntaxError('Unexpected "' + e5 + '" in "' + A2 + '" at index ' + S2.toString());
          }
          const n3 = z2(t5);
          if (null === n3) throw new SyntaxError('Unit "' + t5 + '" not found.');
          let a4 = i3 * c3;
          if (C2(), _2("^")) {
            C2();
            const t6 = D2();
            if (null === t6) throw new SyntaxError('In "' + e4 + '", "^" must be followed by a floating-point number');
            a4 *= t6;
          }
          r3.units.push({ unit: n3.unit, prefix: n3.prefix, power: a4 });
          for (let e5 = 0; e5 < P2.length; e5++) r3.dimensions[e5] += (n3.unit.dimensions[e5] || 0) * a4;
          for (C2(); ")" === M2; ) {
            if (0 === u3.length) throw new SyntaxError('Unmatched ")" in "' + A2 + '" at index ' + S2.toString());
            c3 /= u3.pop(), B2(), C2();
          }
          if (o3 = false, _2("*") ? (i3 = 1, o3 = true) : _2("/") ? (i3 = -1, o3 = true) : i3 = 1, n3.unit.base) {
            const e5 = n3.unit.base.key;
            G2.auto[e5] = { unit: n3.unit, prefix: n3.prefix };
          }
        }
        if (C2(), M2) throw new SyntaxError('Could not parse: "' + e4 + '"');
        if (o3) throw new SyntaxError('Trailing characters: "' + e4 + '"');
        if (0 !== u3.length) throw new SyntaxError('Unmatched "(" in "' + A2 + '"');
        if (0 === r3.units.length && !t4.allowNoUnits) throw new SyntaxError('"' + e4 + '" contains no units');
        return r3.value = void 0 !== s3 ? r3._normalize(s3) : null, r3;
      }, E2.prototype.clone = function() {
        const e4 = new E2();
        e4.fixPrefix = this.fixPrefix, e4.skipAutomaticSimplification = this.skipAutomaticSimplification, e4.value = ae(this.value), e4.dimensions = this.dimensions.slice(0), e4.units = [];
        for (let t4 = 0; t4 < this.units.length; t4++) {
          e4.units[t4] = {};
          for (const n3 in this.units[t4]) me(this.units[t4], n3) && (e4.units[t4][n3] = this.units[t4][n3]);
        }
        return e4;
      }, E2.prototype.valueType = function() {
        return oe(this.value);
      }, E2.prototype._isDerived = function() {
        return 0 !== this.units.length && (this.units.length > 1 || Math.abs(this.units[0].power - 1) > 1e-15);
      }, E2.prototype._normalize = function(e4) {
        if (null == e4 || 0 === this.units.length) return e4;
        let t4 = e4;
        const n3 = E2._getNumberConverter(oe(e4));
        for (let e5 = 0; e5 < this.units.length; e5++) {
          const r3 = n3(this.units[e5].unit.value), i3 = n3(this.units[e5].prefix.value), a3 = n3(this.units[e5].power);
          t4 = o2(t4, s2(o2(r3, i3), a3));
        }
        return t4;
      }, E2.prototype._denormalize = function(e4, t4) {
        if (null == e4 || 0 === this.units.length) return e4;
        let n3 = e4;
        const r3 = E2._getNumberConverter(oe(e4));
        for (let e5 = 0; e5 < this.units.length; e5++) {
          const t5 = r3(this.units[e5].unit.value), i3 = r3(this.units[e5].prefix.value), u3 = r3(this.units[e5].power);
          n3 = a2(n3, s2(o2(t5, i3), u3));
        }
        return n3;
      };
      const z2 = Hl((e4) => {
        if (me(L2, e4)) {
          const t4 = L2[e4];
          return { unit: t4, prefix: t4.prefixes[""] };
        }
        for (const t4 in L2) if (me(L2, t4) && fr(e4, t4)) {
          const n3 = L2[t4], r3 = e4.length - t4.length, i3 = e4.substring(0, r3), o3 = me(n3.prefixes, i3) ? n3.prefixes[i3] : void 0;
          if (void 0 !== o3) return { unit: n3, prefix: o3 };
        }
        return null;
      }, { hasher: (e4) => e4[0], limit: 100 });
      function I2(e4) {
        return e4.equalBase(U2.NONE) && null !== e4.value && !n2.predictable ? e4.value : e4;
      }
      function q2(e4) {
        return E2._getNumberConverter(oe(e4))(1);
      }
      function k2(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const n3 = e4.skipAutomaticSimplification || null === e4.value ? e4.clone() : e4.simplify();
        !function(e5) {
          let t5 = false;
          void 0 !== e5.value && null !== e5.value && x(e5.value) && (t5 = Math.abs(e5.value.re) < 1e-14);
          for (const n4 in e5.units) me(e5.units, n4) && e5.units[n4].unit && ("VA" === e5.units[n4].unit.name && t5 ? e5.units[n4].unit = L2.VAR : "VAR" !== e5.units[n4].unit.name || t5 || (e5.units[n4].unit = L2.VA));
        }(n3), function(e5, t5) {
          1 !== e5.units.length || e5.fixPrefix || Math.abs(e5.units[0].power - Math.round(e5.units[0].power)) < 1e-14 && (e5.units[0].prefix = e5._bestPrefix(t5));
        }(n3, t4.offset);
        const r3 = n3._denormalize(n3.value), i3 = null !== n3.value ? m2(r3, t4 || {}) : "", o3 = n3.formatUnits();
        return { simp: n3, valueStr: i3, unitStr: o3 };
      }
      E2.isValuelessUnit = function(e4) {
        return null !== z2(e4);
      }, E2.prototype.hasBase = function(e4) {
        if ("string" == typeof e4 && (e4 = U2[e4]), !e4) return false;
        for (let t4 = 0; t4 < P2.length; t4++) if (Math.abs((this.dimensions[t4] || 0) - (e4.dimensions[t4] || 0)) > 1e-12) return false;
        return true;
      }, E2.prototype.equalBase = function(e4) {
        for (let t4 = 0; t4 < P2.length; t4++) if (Math.abs((this.dimensions[t4] || 0) - (e4.dimensions[t4] || 0)) > 1e-12) return false;
        return true;
      }, E2.prototype.equals = function(e4) {
        return this.equalBase(e4) && f2(this.value, e4.value);
      }, E2.prototype.multiply = function(e4) {
        const t4 = this.clone(), n3 = w(e4) ? e4 : new E2(e4);
        for (let e5 = 0; e5 < P2.length; e5++) t4.dimensions[e5] = (this.dimensions[e5] || 0) + (n3.dimensions[e5] || 0);
        for (let e5 = 0; e5 < n3.units.length; e5++) {
          const r3 = { ...n3.units[e5] };
          t4.units.push(r3);
        }
        if (null !== this.value || null !== n3.value) {
          const e5 = null === this.value ? this._normalize(q2(n3.value)) : this.value, r3 = null === n3.value ? n3._normalize(q2(this.value)) : n3.value;
          t4.value = o2(e5, r3);
        } else t4.value = null;
        return w(e4) && (t4.skipAutomaticSimplification = false), I2(t4);
      }, E2.prototype.divideInto = function(e4) {
        return new E2(e4).divide(this);
      }, E2.prototype.divide = function(e4) {
        const t4 = this.clone(), n3 = w(e4) ? e4 : new E2(e4);
        for (let e5 = 0; e5 < P2.length; e5++) t4.dimensions[e5] = (this.dimensions[e5] || 0) - (n3.dimensions[e5] || 0);
        for (let e5 = 0; e5 < n3.units.length; e5++) {
          const r3 = { ...n3.units[e5], power: -n3.units[e5].power };
          t4.units.push(r3);
        }
        if (null !== this.value || null !== n3.value) {
          const e5 = null === this.value ? this._normalize(q2(n3.value)) : this.value, r3 = null === n3.value ? n3._normalize(q2(this.value)) : n3.value;
          t4.value = a2(e5, r3);
        } else t4.value = null;
        return w(e4) && (t4.skipAutomaticSimplification = false), I2(t4);
      }, E2.prototype.pow = function(e4) {
        const t4 = this.clone();
        for (let n3 = 0; n3 < P2.length; n3++) t4.dimensions[n3] = (this.dimensions[n3] || 0) * e4;
        for (let n3 = 0; n3 < t4.units.length; n3++) t4.units[n3].power *= e4;
        return null !== t4.value ? t4.value = s2(t4.value, e4) : t4.value = null, t4.skipAutomaticSimplification = false, I2(t4);
      }, E2.prototype.abs = function() {
        const e4 = this.clone();
        if (null !== e4.value) if (e4._isDerived() || 0 === e4.units.length || 0 === e4.units[0].unit.offset) e4.value = u2(e4.value);
        else {
          const t4 = e4._numberConverter(), n3 = t4(e4.units[0].unit.value), a3 = t4(e4.units[0].unit.offset), s3 = o2(n3, a3);
          e4.value = i2(u2(r2(e4.value, s3)), s3);
        }
        for (const t4 in e4.units) "VA" !== e4.units[t4].unit.name && "VAR" !== e4.units[t4].unit.name || (e4.units[t4].unit = L2.W);
        return e4;
      }, E2.prototype.to = function(e4) {
        const t4 = null === this.value ? this._normalize(1) : this.value;
        let n3;
        if ("string" == typeof e4) n3 = E2.parse(e4);
        else {
          if (!w(e4)) throw new Error("String or Unit expected as parameter");
          n3 = e4.clone();
        }
        if (!this.equalBase(n3)) throw new Error(`Units do not match ('${n3.toString()}' != '${this.toString()}')`);
        if (null !== n3.value) throw new Error("Cannot convert to a unit with a value");
        if (null === this.value || this._isDerived() || 0 === this.units.length || 0 === n3.units.length || this.units[0].unit.offset === n3.units[0].unit.offset) n3.value = ae(t4);
        else {
          const e5 = E2._getNumberConverter(oe(t4)), a3 = this.units[0].unit.value, s3 = this.units[0].unit.offset, u3 = o2(a3, s3), c3 = n3.units[0].unit.value, l3 = n3.units[0].unit.offset, f3 = o2(c3, l3);
          n3.value = r2(t4, e5(i2(u3, f3)));
        }
        return n3.fixPrefix = true, n3.skipAutomaticSimplification = true, n3;
      }, E2.prototype.toNumber = function(e4) {
        return b2(this.toNumeric(e4));
      }, E2.prototype.toNumeric = function(e4) {
        let t4;
        return t4 = e4 ? this.to(e4) : this.clone(), t4._isDerived() || 0 === t4.units.length ? t4._denormalize(t4.value) : t4._denormalize(t4.value, t4.units[0].prefix.value);
      }, E2.prototype.toString = function() {
        return this.format();
      }, E2.prototype.toJSON = function() {
        return { mathjs: "Unit", value: this._denormalize(this.value), unit: this.units.length > 0 ? this.formatUnits() : null, fixPrefix: this.fixPrefix, skipSimp: this.skipAutomaticSimplification };
      }, E2.fromJSON = function(e4) {
        var t4, n3, r3;
        const i3 = new E2(e4.value, null !== (t4 = e4.unit) && void 0 !== t4 ? t4 : void 0);
        return i3.fixPrefix = null !== (n3 = e4.fixPrefix) && void 0 !== n3 ? n3 : v2, i3.skipAutomaticSimplification = null !== (r3 = e4.skipSimp) && void 0 !== r3 ? r3 : N2, i3;
      }, E2.prototype.valueOf = E2.prototype.toString, E2.prototype.simplify = function() {
        const e4 = this.clone(), t4 = [];
        let n3;
        for (const t5 in Z2) if (me(Z2, t5) && e4.hasBase(U2[t5])) {
          n3 = t5;
          break;
        }
        if ("NONE" === n3) e4.units = [];
        else {
          let r3;
          if (n3 && me(Z2, n3) && (r3 = Z2[n3]), r3) e4.units = [{ unit: r3.unit, prefix: r3.prefix, power: 1 }];
          else {
            let n4 = false;
            for (let r4 = 0; r4 < P2.length; r4++) {
              const i3 = P2[r4];
              Math.abs(e4.dimensions[r4] || 0) > 1e-12 && (me(Z2, i3) ? t4.push({ unit: Z2[i3].unit, prefix: Z2[i3].prefix, power: e4.dimensions[r4] || 0 }) : n4 = true);
            }
            t4.length < e4.units.length && !n4 && (e4.units = t4);
          }
        }
        return e4;
      }, E2.prototype.toSI = function() {
        const e4 = this.clone(), t4 = [];
        for (let n3 = 0; n3 < P2.length; n3++) {
          const r3 = P2[n3];
          if (Math.abs(e4.dimensions[n3] || 0) > 1e-12) {
            if (!me(G2.si, r3)) throw new Error("Cannot express custom unit " + r3 + " in SI units");
            t4.push({ unit: G2.si[r3].unit, prefix: G2.si[r3].prefix, power: e4.dimensions[n3] || 0 });
          }
        }
        return e4.units = t4, e4.fixPrefix = true, e4.skipAutomaticSimplification = true, null !== this.value ? (e4.value = null, this.to(e4)) : e4;
      }, E2.prototype.formatUnits = function() {
        let e4 = "", t4 = "", n3 = 0, r3 = 0;
        for (let t5 = 0; t5 < this.units.length; t5++) this.units[t5].power > 0 ? (n3++, e4 += " " + this.units[t5].prefix.name + this.units[t5].unit.name, Math.abs(this.units[t5].power - 1) > 1e-15 && (e4 += "^" + this.units[t5].power)) : this.units[t5].power < 0 && r3++;
        if (r3 > 0) for (let e5 = 0; e5 < this.units.length; e5++) this.units[e5].power < 0 && (n3 > 0 ? (t4 += " " + this.units[e5].prefix.name + this.units[e5].unit.name, Math.abs(this.units[e5].power + 1) > 1e-15 && (t4 += "^" + -this.units[e5].power)) : (t4 += " " + this.units[e5].prefix.name + this.units[e5].unit.name, t4 += "^" + this.units[e5].power));
        e4 = e4.substr(1), t4 = t4.substr(1), n3 > 1 && r3 > 0 && (e4 = "(" + e4 + ")"), r3 > 1 && n3 > 0 && (t4 = "(" + t4 + ")");
        let i3 = e4;
        return n3 > 0 && r3 > 0 && (i3 += " / "), i3 += t4, i3;
      }, E2.prototype.toBest = function() {
        let e4 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (e4 && !Array.isArray(e4)) throw new Error("Invalid unit type. Expected string or Unit.");
        const n3 = this.units[0].unit.prefixes;
        if (e4 && e4.length > 0) {
          const t5 = e4.map((e5) => {
            let t6 = null;
            if ("string" == typeof e5) {
              if (t6 = E2.parse(e5), !t6) throw new Error("Invalid unit type. Expected compatible string or Unit.");
            } else if (!w(e5)) throw new Error("Invalid unit type. Expected compatible string or Unit.");
            null === t6 && (t6 = e5.clone());
            try {
              return this.to(t6.formatUnits()), t6;
            } catch (e6) {
              throw new Error("Invalid unit type. Expected compatible string or Unit.");
            }
          }).map((e5) => e5.units[0].prefix);
          this.units[0].unit.prefixes = t5.reduce((e5, t6) => (e5[t6.name] = t6, e5), {}), this.units[0].prefix = t5[0];
        }
        const r3 = k2(this, t4).simp;
        return this.units[0].unit.prefixes = n3, r3.fixPrefix = true, r3;
      }, E2.prototype.format = function(e4) {
        const { simp: t4, valueStr: n3, unitStr: r3 } = k2(this, e4);
        let i3 = n3;
        return t4.value && x(t4.value) && (i3 = "(" + i3 + ")"), r3.length > 0 && i3.length > 0 && (i3 += " "), i3 += r3, i3;
      }, E2.prototype._bestPrefix = function() {
        let e4 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1.2;
        if (1 !== this.units.length) throw new Error("Can only compute the best prefix for single units with integer powers, like kg, s^2, N^-1, and so forth!");
        if (Math.abs(this.units[0].power - Math.round(this.units[0].power)) >= 1e-14) throw new Error("Can only compute the best prefix for single units with integer powers, like kg, s^2, N^-1, and so forth!");
        const t4 = null !== this.value ? u2(this.value) : 0, n3 = u2(this.units[0].unit.value);
        let r3 = this.units[0].prefix;
        if (0 === t4) return r3;
        const i3 = this.units[0].power;
        let o3 = Math.log(t4 / Math.pow(r3.value * n3, i3)) / Math.LN10 - e4;
        if (o3 > -2.200001 && o3 < 1.800001) return r3;
        o3 = Math.abs(o3);
        const a3 = this.units[0].unit.prefixes;
        for (const s3 in a3) if (me(a3, s3)) {
          const u3 = a3[s3];
          if (u3.scientific) {
            const a4 = Math.abs(Math.log(t4 / Math.pow(u3.value * n3, i3)) / Math.LN10 - e4);
            (a4 < o3 || a4 === o3 && u3.name.length < r3.name.length) && (r3 = u3, o3 = a4);
          }
        }
        return r3;
      }, E2.prototype.splitUnit = function(e4) {
        let t4 = this.clone();
        const n3 = [];
        for (let r3 = 0; r3 < e4.length && (t4 = t4.to(e4[r3]), r3 !== e4.length - 1); r3++) {
          const o4 = t4.toNumeric(), a3 = l2(o4);
          let s3;
          s3 = f2(a3, o4) ? a3 : c2(t4.toNumeric());
          const u3 = new E2(s3, e4[r3].toString());
          n3.push(u3), t4 = i2(t4, u3);
        }
        let o3 = 0;
        for (let e5 = 0; e5 < n3.length; e5++) o3 = r2(o3, n3[e5].value);
        return f2(o3, this.value) && (t4.value = 0), n3.push(t4), n3;
      };
      const R2 = { NONE: { "": { name: "", value: 1, scientific: true } }, SHORT: { "": { name: "", value: 1, scientific: true }, da: { name: "da", value: 10, scientific: false }, h: { name: "h", value: 100, scientific: false }, k: { name: "k", value: 1e3, scientific: true }, M: { name: "M", value: 1e6, scientific: true }, G: { name: "G", value: 1e9, scientific: true }, T: { name: "T", value: 1e12, scientific: true }, P: { name: "P", value: 1e15, scientific: true }, E: { name: "E", value: 1e18, scientific: true }, Z: { name: "Z", value: 1e21, scientific: true }, Y: { name: "Y", value: 1e24, scientific: true }, R: { name: "R", value: 1e27, scientific: true }, Q: { name: "Q", value: 1e30, scientific: true }, d: { name: "d", value: 0.1, scientific: false }, c: { name: "c", value: 0.01, scientific: false }, m: { name: "m", value: 1e-3, scientific: true }, u: { name: "u", value: 1e-6, scientific: true }, n: { name: "n", value: 1e-9, scientific: true }, p: { name: "p", value: 1e-12, scientific: true }, f: { name: "f", value: 1e-15, scientific: true }, a: { name: "a", value: 1e-18, scientific: true }, z: { name: "z", value: 1e-21, scientific: true }, y: { name: "y", value: 1e-24, scientific: true }, r: { name: "r", value: 1e-27, scientific: true }, q: { name: "q", value: 1e-30, scientific: true } }, LONG: { "": { name: "", value: 1, scientific: true }, deca: { name: "deca", value: 10, scientific: false }, hecto: { name: "hecto", value: 100, scientific: false }, kilo: { name: "kilo", value: 1e3, scientific: true }, mega: { name: "mega", value: 1e6, scientific: true }, giga: { name: "giga", value: 1e9, scientific: true }, tera: { name: "tera", value: 1e12, scientific: true }, peta: { name: "peta", value: 1e15, scientific: true }, exa: { name: "exa", value: 1e18, scientific: true }, zetta: { name: "zetta", value: 1e21, scientific: true }, yotta: { name: "yotta", value: 1e24, scientific: true }, ronna: { name: "ronna", value: 1e27, scientific: true }, quetta: { name: "quetta", value: 1e30, scientific: true }, deci: { name: "deci", value: 0.1, scientific: false }, centi: { name: "centi", value: 0.01, scientific: false }, milli: { name: "milli", value: 1e-3, scientific: true }, micro: { name: "micro", value: 1e-6, scientific: true }, nano: { name: "nano", value: 1e-9, scientific: true }, pico: { name: "pico", value: 1e-12, scientific: true }, femto: { name: "femto", value: 1e-15, scientific: true }, atto: { name: "atto", value: 1e-18, scientific: true }, zepto: { name: "zepto", value: 1e-21, scientific: true }, yocto: { name: "yocto", value: 1e-24, scientific: true }, ronto: { name: "ronto", value: 1e-27, scientific: true }, quecto: { name: "quecto", value: 1e-30, scientific: true } }, SQUARED: { "": { name: "", value: 1, scientific: true }, da: { name: "da", value: 100, scientific: false }, h: { name: "h", value: 1e4, scientific: false }, k: { name: "k", value: 1e6, scientific: true }, M: { name: "M", value: 1e12, scientific: true }, G: { name: "G", value: 1e18, scientific: true }, T: { name: "T", value: 1e24, scientific: true }, P: { name: "P", value: 1e30, scientific: true }, E: { name: "E", value: 1e36, scientific: true }, Z: { name: "Z", value: 1e42, scientific: true }, Y: { name: "Y", value: 1e48, scientific: true }, R: { name: "R", value: 1e54, scientific: true }, Q: { name: "Q", value: 1e60, scientific: true }, d: { name: "d", value: 0.01, scientific: false }, c: { name: "c", value: 1e-4, scientific: false }, m: { name: "m", value: 1e-6, scientific: true }, u: { name: "u", value: 1e-12, scientific: true }, n: { name: "n", value: 1e-18, scientific: true }, p: { name: "p", value: 1e-24, scientific: true }, f: { name: "f", value: 1e-30, scientific: true }, a: { name: "a", value: 1e-36, scientific: true }, z: { name: "z", value: 1e-42, scientific: true }, y: { name: "y", value: 1e-48, scientific: true }, r: { name: "r", value: 1e-54, scientific: true }, q: { name: "q", value: 1e-60, scientific: true } }, CUBIC: { "": { name: "", value: 1, scientific: true }, da: { name: "da", value: 1e3, scientific: false }, h: { name: "h", value: 1e6, scientific: false }, k: { name: "k", value: 1e9, scientific: true }, M: { name: "M", value: 1e18, scientific: true }, G: { name: "G", value: 1e27, scientific: true }, T: { name: "T", value: 1e36, scientific: true }, P: { name: "P", value: 1e45, scientific: true }, E: { name: "E", value: 1e54, scientific: true }, Z: { name: "Z", value: 1e63, scientific: true }, Y: { name: "Y", value: 1e72, scientific: true }, R: { name: "R", value: 1e81, scientific: true }, Q: { name: "Q", value: 1e90, scientific: true }, d: { name: "d", value: 1e-3, scientific: false }, c: { name: "c", value: 1e-6, scientific: false }, m: { name: "m", value: 1e-9, scientific: true }, u: { name: "u", value: 1e-18, scientific: true }, n: { name: "n", value: 1e-27, scientific: true }, p: { name: "p", value: 1e-36, scientific: true }, f: { name: "f", value: 1e-45, scientific: true }, a: { name: "a", value: 1e-54, scientific: true }, z: { name: "z", value: 1e-63, scientific: true }, y: { name: "y", value: 1e-72, scientific: true }, r: { name: "r", value: 1e-81, scientific: true }, q: { name: "q", value: 1e-90, scientific: true } }, BINARY_SHORT_SI: { "": { name: "", value: 1, scientific: true }, k: { name: "k", value: 1e3, scientific: true }, M: { name: "M", value: 1e6, scientific: true }, G: { name: "G", value: 1e9, scientific: true }, T: { name: "T", value: 1e12, scientific: true }, P: { name: "P", value: 1e15, scientific: true }, E: { name: "E", value: 1e18, scientific: true }, Z: { name: "Z", value: 1e21, scientific: true }, Y: { name: "Y", value: 1e24, scientific: true } }, BINARY_SHORT_IEC: { "": { name: "", value: 1, scientific: true }, Ki: { name: "Ki", value: 1024, scientific: true }, Mi: { name: "Mi", value: Math.pow(1024, 2), scientific: true }, Gi: { name: "Gi", value: Math.pow(1024, 3), scientific: true }, Ti: { name: "Ti", value: Math.pow(1024, 4), scientific: true }, Pi: { name: "Pi", value: Math.pow(1024, 5), scientific: true }, Ei: { name: "Ei", value: Math.pow(1024, 6), scientific: true }, Zi: { name: "Zi", value: Math.pow(1024, 7), scientific: true }, Yi: { name: "Yi", value: Math.pow(1024, 8), scientific: true } }, BINARY_LONG_SI: { "": { name: "", value: 1, scientific: true }, kilo: { name: "kilo", value: 1e3, scientific: true }, mega: { name: "mega", value: 1e6, scientific: true }, giga: { name: "giga", value: 1e9, scientific: true }, tera: { name: "tera", value: 1e12, scientific: true }, peta: { name: "peta", value: 1e15, scientific: true }, exa: { name: "exa", value: 1e18, scientific: true }, zetta: { name: "zetta", value: 1e21, scientific: true }, yotta: { name: "yotta", value: 1e24, scientific: true } }, BINARY_LONG_IEC: { "": { name: "", value: 1, scientific: true }, kibi: { name: "kibi", value: 1024, scientific: true }, mebi: { name: "mebi", value: Math.pow(1024, 2), scientific: true }, gibi: { name: "gibi", value: Math.pow(1024, 3), scientific: true }, tebi: { name: "tebi", value: Math.pow(1024, 4), scientific: true }, pebi: { name: "pebi", value: Math.pow(1024, 5), scientific: true }, exi: { name: "exi", value: Math.pow(1024, 6), scientific: true }, zebi: { name: "zebi", value: Math.pow(1024, 7), scientific: true }, yobi: { name: "yobi", value: Math.pow(1024, 8), scientific: true } }, BTU: { "": { name: "", value: 1, scientific: true }, MM: { name: "MM", value: 1e6, scientific: true } } };
      R2.SHORTLONG = sr({}, R2.SHORT, R2.LONG), R2.BINARY_SHORT = sr({}, R2.BINARY_SHORT_SI, R2.BINARY_SHORT_IEC), R2.BINARY_LONG = sr({}, R2.BINARY_LONG_SI, R2.BINARY_LONG_IEC);
      const P2 = ["MASS", "LENGTH", "TIME", "CURRENT", "TEMPERATURE", "LUMINOUS_INTENSITY", "AMOUNT_OF_SUBSTANCE", "ANGLE", "BIT"], U2 = { NONE: { dimensions: [0, 0, 0, 0, 0, 0, 0, 0, 0] }, MASS: { dimensions: [1, 0, 0, 0, 0, 0, 0, 0, 0] }, LENGTH: { dimensions: [0, 1, 0, 0, 0, 0, 0, 0, 0] }, TIME: { dimensions: [0, 0, 1, 0, 0, 0, 0, 0, 0] }, CURRENT: { dimensions: [0, 0, 0, 1, 0, 0, 0, 0, 0] }, TEMPERATURE: { dimensions: [0, 0, 0, 0, 1, 0, 0, 0, 0] }, LUMINOUS_INTENSITY: { dimensions: [0, 0, 0, 0, 0, 1, 0, 0, 0] }, AMOUNT_OF_SUBSTANCE: { dimensions: [0, 0, 0, 0, 0, 0, 1, 0, 0] }, FORCE: { dimensions: [1, 1, -2, 0, 0, 0, 0, 0, 0] }, SURFACE: { dimensions: [0, 2, 0, 0, 0, 0, 0, 0, 0] }, VOLUME: { dimensions: [0, 3, 0, 0, 0, 0, 0, 0, 0] }, ENERGY: { dimensions: [1, 2, -2, 0, 0, 0, 0, 0, 0] }, POWER: { dimensions: [1, 2, -3, 0, 0, 0, 0, 0, 0] }, PRESSURE: { dimensions: [1, -1, -2, 0, 0, 0, 0, 0, 0] }, ELECTRIC_CHARGE: { dimensions: [0, 0, 1, 1, 0, 0, 0, 0, 0] }, ELECTRIC_CAPACITANCE: { dimensions: [-1, -2, 4, 2, 0, 0, 0, 0, 0] }, ELECTRIC_POTENTIAL: { dimensions: [1, 2, -3, -1, 0, 0, 0, 0, 0] }, ELECTRIC_RESISTANCE: { dimensions: [1, 2, -3, -2, 0, 0, 0, 0, 0] }, ELECTRIC_INDUCTANCE: { dimensions: [1, 2, -2, -2, 0, 0, 0, 0, 0] }, ELECTRIC_CONDUCTANCE: { dimensions: [-1, -2, 3, 2, 0, 0, 0, 0, 0] }, MAGNETIC_FLUX: { dimensions: [1, 2, -2, -1, 0, 0, 0, 0, 0] }, MAGNETIC_FLUX_DENSITY: { dimensions: [1, 0, -2, -1, 0, 0, 0, 0, 0] }, FREQUENCY: { dimensions: [0, 0, -1, 0, 0, 0, 0, 0, 0] }, ANGLE: { dimensions: [0, 0, 0, 0, 0, 0, 0, 1, 0] }, BIT: { dimensions: [0, 0, 0, 0, 0, 0, 0, 0, 1] } };
      for (const e4 in U2) me(U2, e4) && (U2[e4].key = e4);
      const j2 = { name: "", base: {}, value: 1, offset: 0, dimensions: P2.map((e4) => 0) }, L2 = { meter: { name: "meter", base: U2.LENGTH, prefixes: R2.LONG, value: 1, offset: 0 }, inch: { name: "inch", base: U2.LENGTH, prefixes: R2.NONE, value: 0.0254, offset: 0 }, foot: { name: "foot", base: U2.LENGTH, prefixes: R2.NONE, value: 0.3048, offset: 0 }, yard: { name: "yard", base: U2.LENGTH, prefixes: R2.NONE, value: 0.9144, offset: 0 }, mile: { name: "mile", base: U2.LENGTH, prefixes: R2.NONE, value: 1609.344, offset: 0 }, link: { name: "link", base: U2.LENGTH, prefixes: R2.NONE, value: 0.201168, offset: 0 }, rod: { name: "rod", base: U2.LENGTH, prefixes: R2.NONE, value: 5.0292, offset: 0 }, chain: { name: "chain", base: U2.LENGTH, prefixes: R2.NONE, value: 20.1168, offset: 0 }, angstrom: { name: "angstrom", base: U2.LENGTH, prefixes: R2.NONE, value: 1e-10, offset: 0 }, m: { name: "m", base: U2.LENGTH, prefixes: R2.SHORT, value: 1, offset: 0 }, in: { name: "in", base: U2.LENGTH, prefixes: R2.NONE, value: 0.0254, offset: 0 }, ft: { name: "ft", base: U2.LENGTH, prefixes: R2.NONE, value: 0.3048, offset: 0 }, yd: { name: "yd", base: U2.LENGTH, prefixes: R2.NONE, value: 0.9144, offset: 0 }, mi: { name: "mi", base: U2.LENGTH, prefixes: R2.NONE, value: 1609.344, offset: 0 }, li: { name: "li", base: U2.LENGTH, prefixes: R2.NONE, value: 0.201168, offset: 0 }, rd: { name: "rd", base: U2.LENGTH, prefixes: R2.NONE, value: 5.02921, offset: 0 }, ch: { name: "ch", base: U2.LENGTH, prefixes: R2.NONE, value: 20.1168, offset: 0 }, mil: { name: "mil", base: U2.LENGTH, prefixes: R2.NONE, value: 254e-7, offset: 0 }, m2: { name: "m2", base: U2.SURFACE, prefixes: R2.SQUARED, value: 1, offset: 0 }, sqin: { name: "sqin", base: U2.SURFACE, prefixes: R2.NONE, value: 64516e-8, offset: 0 }, sqft: { name: "sqft", base: U2.SURFACE, prefixes: R2.NONE, value: 0.09290304, offset: 0 }, sqyd: { name: "sqyd", base: U2.SURFACE, prefixes: R2.NONE, value: 0.83612736, offset: 0 }, sqmi: { name: "sqmi", base: U2.SURFACE, prefixes: R2.NONE, value: 2589988110336e-6, offset: 0 }, sqrd: { name: "sqrd", base: U2.SURFACE, prefixes: R2.NONE, value: 25.29295, offset: 0 }, sqch: { name: "sqch", base: U2.SURFACE, prefixes: R2.NONE, value: 404.6873, offset: 0 }, sqmil: { name: "sqmil", base: U2.SURFACE, prefixes: R2.NONE, value: 64516e-14, offset: 0 }, acre: { name: "acre", base: U2.SURFACE, prefixes: R2.NONE, value: 4046.86, offset: 0 }, hectare: { name: "hectare", base: U2.SURFACE, prefixes: R2.NONE, value: 1e4, offset: 0 }, m3: { name: "m3", base: U2.VOLUME, prefixes: R2.CUBIC, value: 1, offset: 0 }, L: { name: "L", base: U2.VOLUME, prefixes: R2.SHORT, value: 1e-3, offset: 0 }, l: { name: "l", base: U2.VOLUME, prefixes: R2.SHORT, value: 1e-3, offset: 0 }, litre: { name: "litre", base: U2.VOLUME, prefixes: R2.LONG, value: 1e-3, offset: 0 }, cuin: { name: "cuin", base: U2.VOLUME, prefixes: R2.NONE, value: 16387064e-12, offset: 0 }, cuft: { name: "cuft", base: U2.VOLUME, prefixes: R2.NONE, value: 0.028316846592, offset: 0 }, cuyd: { name: "cuyd", base: U2.VOLUME, prefixes: R2.NONE, value: 0.764554857984, offset: 0 }, teaspoon: { name: "teaspoon", base: U2.VOLUME, prefixes: R2.NONE, value: 5e-6, offset: 0 }, tablespoon: { name: "tablespoon", base: U2.VOLUME, prefixes: R2.NONE, value: 15e-6, offset: 0 }, drop: { name: "drop", base: U2.VOLUME, prefixes: R2.NONE, value: 5e-8, offset: 0 }, gtt: { name: "gtt", base: U2.VOLUME, prefixes: R2.NONE, value: 5e-8, offset: 0 }, minim: { name: "minim", base: U2.VOLUME, prefixes: R2.NONE, value: 61611519921875e-21, offset: 0 }, fluiddram: { name: "fluiddram", base: U2.VOLUME, prefixes: R2.NONE, value: 36966911953125e-19, offset: 0 }, fluidounce: { name: "fluidounce", base: U2.VOLUME, prefixes: R2.NONE, value: 295735295625e-16, offset: 0 }, gill: { name: "gill", base: U2.VOLUME, prefixes: R2.NONE, value: 11829411825e-14, offset: 0 }, cc: { name: "cc", base: U2.VOLUME, prefixes: R2.NONE, value: 1e-6, offset: 0 }, cup: { name: "cup", base: U2.VOLUME, prefixes: R2.NONE, value: 2365882365e-13, offset: 0 }, pint: { name: "pint", base: U2.VOLUME, prefixes: R2.NONE, value: 473176473e-12, offset: 0 }, quart: { name: "quart", base: U2.VOLUME, prefixes: R2.NONE, value: 946352946e-12, offset: 0 }, gallon: { name: "gallon", base: U2.VOLUME, prefixes: R2.NONE, value: 0.003785411784, offset: 0 }, beerbarrel: { name: "beerbarrel", base: U2.VOLUME, prefixes: R2.NONE, value: 0.117347765304, offset: 0 }, oilbarrel: { name: "oilbarrel", base: U2.VOLUME, prefixes: R2.NONE, value: 0.158987294928, offset: 0 }, hogshead: { name: "hogshead", base: U2.VOLUME, prefixes: R2.NONE, value: 0.238480942392, offset: 0 }, g: { name: "g", base: U2.MASS, prefixes: R2.SHORT, value: 1e-3, offset: 0 }, gram: { name: "gram", base: U2.MASS, prefixes: R2.LONG, value: 1e-3, offset: 0 }, ton: { name: "ton", base: U2.MASS, prefixes: R2.SHORT, value: 907.18474, offset: 0 }, t: { name: "t", base: U2.MASS, prefixes: R2.SHORT, value: 1e3, offset: 0 }, tonne: { name: "tonne", base: U2.MASS, prefixes: R2.LONG, value: 1e3, offset: 0 }, grain: { name: "grain", base: U2.MASS, prefixes: R2.NONE, value: 6479891e-11, offset: 0 }, dram: { name: "dram", base: U2.MASS, prefixes: R2.NONE, value: 0.0017718451953125, offset: 0 }, ounce: { name: "ounce", base: U2.MASS, prefixes: R2.NONE, value: 0.028349523125, offset: 0 }, poundmass: { name: "poundmass", base: U2.MASS, prefixes: R2.NONE, value: 0.45359237, offset: 0 }, hundredweight: { name: "hundredweight", base: U2.MASS, prefixes: R2.NONE, value: 45.359237, offset: 0 }, stick: { name: "stick", base: U2.MASS, prefixes: R2.NONE, value: 0.115, offset: 0 }, stone: { name: "stone", base: U2.MASS, prefixes: R2.NONE, value: 6.35029318, offset: 0 }, gr: { name: "gr", base: U2.MASS, prefixes: R2.NONE, value: 6479891e-11, offset: 0 }, dr: { name: "dr", base: U2.MASS, prefixes: R2.NONE, value: 0.0017718451953125, offset: 0 }, oz: { name: "oz", base: U2.MASS, prefixes: R2.NONE, value: 0.028349523125, offset: 0 }, lbm: { name: "lbm", base: U2.MASS, prefixes: R2.NONE, value: 0.45359237, offset: 0 }, cwt: { name: "cwt", base: U2.MASS, prefixes: R2.NONE, value: 45.359237, offset: 0 }, s: { name: "s", base: U2.TIME, prefixes: R2.SHORT, value: 1, offset: 0 }, min: { name: "min", base: U2.TIME, prefixes: R2.NONE, value: 60, offset: 0 }, h: { name: "h", base: U2.TIME, prefixes: R2.NONE, value: 3600, offset: 0 }, second: { name: "second", base: U2.TIME, prefixes: R2.LONG, value: 1, offset: 0 }, sec: { name: "sec", base: U2.TIME, prefixes: R2.LONG, value: 1, offset: 0 }, minute: { name: "minute", base: U2.TIME, prefixes: R2.NONE, value: 60, offset: 0 }, hour: { name: "hour", base: U2.TIME, prefixes: R2.NONE, value: 3600, offset: 0 }, day: { name: "day", base: U2.TIME, prefixes: R2.NONE, value: 86400, offset: 0 }, week: { name: "week", base: U2.TIME, prefixes: R2.NONE, value: 604800, offset: 0 }, month: { name: "month", base: U2.TIME, prefixes: R2.NONE, value: 2629800, offset: 0 }, year: { name: "year", base: U2.TIME, prefixes: R2.NONE, value: 31557600, offset: 0 }, decade: { name: "decade", base: U2.TIME, prefixes: R2.NONE, value: 315576e3, offset: 0 }, century: { name: "century", base: U2.TIME, prefixes: R2.NONE, value: 315576e4, offset: 0 }, millennium: { name: "millennium", base: U2.TIME, prefixes: R2.NONE, value: 315576e5, offset: 0 }, hertz: { name: "Hertz", base: U2.FREQUENCY, prefixes: R2.LONG, value: 1, offset: 0, reciprocal: true }, Hz: { name: "Hz", base: U2.FREQUENCY, prefixes: R2.SHORT, value: 1, offset: 0, reciprocal: true }, rad: { name: "rad", base: U2.ANGLE, prefixes: R2.SHORT, value: 1, offset: 0 }, radian: { name: "radian", base: U2.ANGLE, prefixes: R2.LONG, value: 1, offset: 0 }, deg: { name: "deg", base: U2.ANGLE, prefixes: R2.SHORT, value: null, offset: 0 }, degree: { name: "degree", base: U2.ANGLE, prefixes: R2.LONG, value: null, offset: 0 }, grad: { name: "grad", base: U2.ANGLE, prefixes: R2.SHORT, value: null, offset: 0 }, gradian: { name: "gradian", base: U2.ANGLE, prefixes: R2.LONG, value: null, offset: 0 }, cycle: { name: "cycle", base: U2.ANGLE, prefixes: R2.NONE, value: null, offset: 0 }, arcsec: { name: "arcsec", base: U2.ANGLE, prefixes: R2.NONE, value: null, offset: 0 }, arcmin: { name: "arcmin", base: U2.ANGLE, prefixes: R2.NONE, value: null, offset: 0 }, A: { name: "A", base: U2.CURRENT, prefixes: R2.SHORT, value: 1, offset: 0 }, ampere: { name: "ampere", base: U2.CURRENT, prefixes: R2.LONG, value: 1, offset: 0 }, K: { name: "K", base: U2.TEMPERATURE, prefixes: R2.SHORT, value: 1, offset: 0 }, degC: { name: "degC", base: U2.TEMPERATURE, prefixes: R2.SHORT, value: 1, offset: 273.15 }, degF: { name: "degF", base: U2.TEMPERATURE, prefixes: R2.SHORT, value: new y2(5, 9), offset: 459.67 }, degR: { name: "degR", base: U2.TEMPERATURE, prefixes: R2.SHORT, value: new y2(5, 9), offset: 0 }, kelvin: { name: "kelvin", base: U2.TEMPERATURE, prefixes: R2.LONG, value: 1, offset: 0 }, celsius: { name: "celsius", base: U2.TEMPERATURE, prefixes: R2.LONG, value: 1, offset: 273.15 }, fahrenheit: { name: "fahrenheit", base: U2.TEMPERATURE, prefixes: R2.LONG, value: new y2(5, 9), offset: 459.67 }, rankine: { name: "rankine", base: U2.TEMPERATURE, prefixes: R2.LONG, value: new y2(5, 9), offset: 0 }, mol: { name: "mol", base: U2.AMOUNT_OF_SUBSTANCE, prefixes: R2.SHORT, value: 1, offset: 0 }, mole: { name: "mole", base: U2.AMOUNT_OF_SUBSTANCE, prefixes: R2.LONG, value: 1, offset: 0 }, cd: { name: "cd", base: U2.LUMINOUS_INTENSITY, prefixes: R2.SHORT, value: 1, offset: 0 }, candela: { name: "candela", base: U2.LUMINOUS_INTENSITY, prefixes: R2.LONG, value: 1, offset: 0 }, N: { name: "N", base: U2.FORCE, prefixes: R2.SHORT, value: 1, offset: 0 }, newton: { name: "newton", base: U2.FORCE, prefixes: R2.LONG, value: 1, offset: 0 }, dyn: { name: "dyn", base: U2.FORCE, prefixes: R2.SHORT, value: 1e-5, offset: 0 }, dyne: { name: "dyne", base: U2.FORCE, prefixes: R2.LONG, value: 1e-5, offset: 0 }, lbf: { name: "lbf", base: U2.FORCE, prefixes: R2.NONE, value: 4.4482216152605, offset: 0 }, poundforce: { name: "poundforce", base: U2.FORCE, prefixes: R2.NONE, value: 4.4482216152605, offset: 0 }, kip: { name: "kip", base: U2.FORCE, prefixes: R2.LONG, value: 4448.2216, offset: 0 }, kilogramforce: { name: "kilogramforce", base: U2.FORCE, prefixes: R2.NONE, value: 9.80665, offset: 0 }, J: { name: "J", base: U2.ENERGY, prefixes: R2.SHORT, value: 1, offset: 0 }, joule: { name: "joule", base: U2.ENERGY, prefixes: R2.LONG, value: 1, offset: 0 }, erg: { name: "erg", base: U2.ENERGY, prefixes: R2.SHORTLONG, value: 1e-7, offset: 0 }, Wh: { name: "Wh", base: U2.ENERGY, prefixes: R2.SHORT, value: 3600, offset: 0 }, BTU: { name: "BTU", base: U2.ENERGY, prefixes: R2.BTU, value: 1055.05585262, offset: 0 }, eV: { name: "eV", base: U2.ENERGY, prefixes: R2.SHORT, value: 1602176565e-28, offset: 0 }, electronvolt: { name: "electronvolt", base: U2.ENERGY, prefixes: R2.LONG, value: 1602176565e-28, offset: 0 }, W: { name: "W", base: U2.POWER, prefixes: R2.SHORT, value: 1, offset: 0 }, watt: { name: "watt", base: U2.POWER, prefixes: R2.LONG, value: 1, offset: 0 }, hp: { name: "hp", base: U2.POWER, prefixes: R2.NONE, value: 745.6998715386, offset: 0 }, VAR: { name: "VAR", base: U2.POWER, prefixes: R2.SHORT, value: h2.I, offset: 0 }, VA: { name: "VA", base: U2.POWER, prefixes: R2.SHORT, value: 1, offset: 0 }, Pa: { name: "Pa", base: U2.PRESSURE, prefixes: R2.SHORT, value: 1, offset: 0 }, psi: { name: "psi", base: U2.PRESSURE, prefixes: R2.NONE, value: 6894.75729276459, offset: 0 }, atm: { name: "atm", base: U2.PRESSURE, prefixes: R2.NONE, value: 101325, offset: 0 }, bar: { name: "bar", base: U2.PRESSURE, prefixes: R2.SHORTLONG, value: 1e5, offset: 0 }, torr: { name: "torr", base: U2.PRESSURE, prefixes: R2.NONE, value: 133.322, offset: 0 }, mmHg: { name: "mmHg", base: U2.PRESSURE, prefixes: R2.NONE, value: 133.322, offset: 0 }, mmH2O: { name: "mmH2O", base: U2.PRESSURE, prefixes: R2.NONE, value: 9.80665, offset: 0 }, cmH2O: { name: "cmH2O", base: U2.PRESSURE, prefixes: R2.NONE, value: 98.0665, offset: 0 }, coulomb: { name: "coulomb", base: U2.ELECTRIC_CHARGE, prefixes: R2.LONG, value: 1, offset: 0 }, C: { name: "C", base: U2.ELECTRIC_CHARGE, prefixes: R2.SHORT, value: 1, offset: 0 }, Ah: { name: "Ah", base: U2.ELECTRIC_CHARGE, prefixes: R2.SHORT, value: 3600, offset: 0 }, farad: { name: "farad", base: U2.ELECTRIC_CAPACITANCE, prefixes: R2.LONG, value: 1, offset: 0 }, F: { name: "F", base: U2.ELECTRIC_CAPACITANCE, prefixes: R2.SHORT, value: 1, offset: 0 }, volt: { name: "volt", base: U2.ELECTRIC_POTENTIAL, prefixes: R2.LONG, value: 1, offset: 0 }, V: { name: "V", base: U2.ELECTRIC_POTENTIAL, prefixes: R2.SHORT, value: 1, offset: 0 }, ohm: { name: "ohm", base: U2.ELECTRIC_RESISTANCE, prefixes: R2.SHORTLONG, value: 1, offset: 0 }, henry: { name: "henry", base: U2.ELECTRIC_INDUCTANCE, prefixes: R2.LONG, value: 1, offset: 0 }, H: { name: "H", base: U2.ELECTRIC_INDUCTANCE, prefixes: R2.SHORT, value: 1, offset: 0 }, siemens: { name: "siemens", base: U2.ELECTRIC_CONDUCTANCE, prefixes: R2.LONG, value: 1, offset: 0 }, S: { name: "S", base: U2.ELECTRIC_CONDUCTANCE, prefixes: R2.SHORT, value: 1, offset: 0 }, weber: { name: "weber", base: U2.MAGNETIC_FLUX, prefixes: R2.LONG, value: 1, offset: 0 }, Wb: { name: "Wb", base: U2.MAGNETIC_FLUX, prefixes: R2.SHORT, value: 1, offset: 0 }, tesla: { name: "tesla", base: U2.MAGNETIC_FLUX_DENSITY, prefixes: R2.LONG, value: 1, offset: 0 }, T: { name: "T", base: U2.MAGNETIC_FLUX_DENSITY, prefixes: R2.SHORT, value: 1, offset: 0 }, b: { name: "b", base: U2.BIT, prefixes: R2.BINARY_SHORT, value: 1, offset: 0 }, bits: { name: "bits", base: U2.BIT, prefixes: R2.BINARY_LONG, value: 1, offset: 0 }, B: { name: "B", base: U2.BIT, prefixes: R2.BINARY_SHORT, value: 8, offset: 0 }, bytes: { name: "bytes", base: U2.BIT, prefixes: R2.BINARY_LONG, value: 8, offset: 0 } }, $2 = { meters: "meter", inches: "inch", feet: "foot", yards: "yard", miles: "mile", links: "link", rods: "rod", chains: "chain", angstroms: "angstrom", lt: "l", litres: "litre", liter: "litre", liters: "litre", teaspoons: "teaspoon", tablespoons: "tablespoon", minims: "minim", fldr: "fluiddram", fluiddrams: "fluiddram", floz: "fluidounce", fluidounces: "fluidounce", gi: "gill", gills: "gill", cp: "cup", cups: "cup", pt: "pint", pints: "pint", qt: "quart", quarts: "quart", gal: "gallon", gallons: "gallon", bbl: "beerbarrel", beerbarrels: "beerbarrel", obl: "oilbarrel", oilbarrels: "oilbarrel", hogsheads: "hogshead", gtts: "gtt", grams: "gram", tons: "ton", tonnes: "tonne", grains: "grain", drams: "dram", ounces: "ounce", poundmasses: "poundmass", hundredweights: "hundredweight", sticks: "stick", lb: "lbm", lbs: "lbm", kips: "kip", kgf: "kilogramforce", acres: "acre", hectares: "hectare", sqfeet: "sqft", sqyard: "sqyd", sqmile: "sqmi", sqmiles: "sqmi", mmhg: "mmHg", mmh2o: "mmH2O", cmh2o: "cmH2O", seconds: "second", secs: "second", minutes: "minute", mins: "minute", hours: "hour", hr: "hour", hrs: "hour", days: "day", weeks: "week", months: "month", years: "year", decades: "decade", centuries: "century", millennia: "millennium", hertz: "hertz", radians: "radian", degrees: "degree", gradians: "gradian", cycles: "cycle", arcsecond: "arcsec", arcseconds: "arcsec", arcminute: "arcmin", arcminutes: "arcmin", BTUs: "BTU", watts: "watt", joules: "joule", amperes: "ampere", amps: "ampere", amp: "ampere", coulombs: "coulomb", volts: "volt", ohms: "ohm", farads: "farad", webers: "weber", teslas: "tesla", electronvolts: "electronvolt", moles: "mole", bit: "bits", byte: "bytes" };
      function H2(e4) {
        if ("BigNumber" === e4.number) {
          const e5 = Vl(g2);
          L2.rad.value = new g2(1), L2.deg.value = e5.div(180), L2.grad.value = e5.div(200), L2.cycle.value = e5.times(2), L2.arcsec.value = e5.div(648e3), L2.arcmin.value = e5.div(10800);
        } else L2.rad.value = 1, L2.deg.value = Math.PI / 180, L2.grad.value = Math.PI / 200, L2.cycle.value = 2 * Math.PI, L2.arcsec.value = Math.PI / 648e3, L2.arcmin.value = Math.PI / 10800;
        L2.radian.value = L2.rad.value, L2.degree.value = L2.deg.value, L2.gradian.value = L2.grad.value;
      }
      H2(n2), t3 && t3("config", function(e4, t4) {
        e4.number !== t4.number && H2(e4);
      });
      const G2 = { si: { NONE: { unit: j2, prefix: R2.NONE[""] }, LENGTH: { unit: L2.m, prefix: R2.SHORT[""] }, MASS: { unit: L2.g, prefix: R2.SHORT.k }, TIME: { unit: L2.s, prefix: R2.SHORT[""] }, CURRENT: { unit: L2.A, prefix: R2.SHORT[""] }, TEMPERATURE: { unit: L2.K, prefix: R2.SHORT[""] }, LUMINOUS_INTENSITY: { unit: L2.cd, prefix: R2.SHORT[""] }, AMOUNT_OF_SUBSTANCE: { unit: L2.mol, prefix: R2.SHORT[""] }, ANGLE: { unit: L2.rad, prefix: R2.SHORT[""] }, BIT: { unit: L2.bits, prefix: R2.SHORT[""] }, FORCE: { unit: L2.N, prefix: R2.SHORT[""] }, ENERGY: { unit: L2.J, prefix: R2.SHORT[""] }, POWER: { unit: L2.W, prefix: R2.SHORT[""] }, PRESSURE: { unit: L2.Pa, prefix: R2.SHORT[""] }, ELECTRIC_CHARGE: { unit: L2.C, prefix: R2.SHORT[""] }, ELECTRIC_CAPACITANCE: { unit: L2.F, prefix: R2.SHORT[""] }, ELECTRIC_POTENTIAL: { unit: L2.V, prefix: R2.SHORT[""] }, ELECTRIC_RESISTANCE: { unit: L2.ohm, prefix: R2.SHORT[""] }, ELECTRIC_INDUCTANCE: { unit: L2.H, prefix: R2.SHORT[""] }, ELECTRIC_CONDUCTANCE: { unit: L2.S, prefix: R2.SHORT[""] }, MAGNETIC_FLUX: { unit: L2.Wb, prefix: R2.SHORT[""] }, MAGNETIC_FLUX_DENSITY: { unit: L2.T, prefix: R2.SHORT[""] }, FREQUENCY: { unit: L2.Hz, prefix: R2.SHORT[""] } } };
      G2.cgs = JSON.parse(JSON.stringify(G2.si)), G2.cgs.LENGTH = { unit: L2.m, prefix: R2.SHORT.c }, G2.cgs.MASS = { unit: L2.g, prefix: R2.SHORT[""] }, G2.cgs.FORCE = { unit: L2.dyn, prefix: R2.SHORT[""] }, G2.cgs.ENERGY = { unit: L2.erg, prefix: R2.NONE[""] }, G2.us = JSON.parse(JSON.stringify(G2.si)), G2.us.LENGTH = { unit: L2.ft, prefix: R2.NONE[""] }, G2.us.MASS = { unit: L2.lbm, prefix: R2.NONE[""] }, G2.us.TEMPERATURE = { unit: L2.degF, prefix: R2.NONE[""] }, G2.us.FORCE = { unit: L2.lbf, prefix: R2.NONE[""] }, G2.us.ENERGY = { unit: L2.BTU, prefix: R2.BTU[""] }, G2.us.POWER = { unit: L2.hp, prefix: R2.NONE[""] }, G2.us.PRESSURE = { unit: L2.psi, prefix: R2.NONE[""] }, G2.auto = JSON.parse(JSON.stringify(G2.si));
      let Z2 = G2.auto;
      E2.setUnitSystem = function(e4) {
        if (!me(G2, e4)) throw new Error("Unit system " + e4 + " does not exist. Choices are: " + Object.keys(G2).join(", "));
        Z2 = G2[e4];
      }, E2.getUnitSystem = function() {
        for (const e4 in G2) if (me(G2, e4) && G2[e4] === Z2) return e4;
      }, E2.typeConverters = { BigNumber: function(e4) {
        return null != e4 && e4.isFraction ? new g2(String(e4.n)).div(String(e4.d)).times(String(e4.s)) : new g2(e4 + "");
      }, Fraction: function(e4) {
        return new y2(e4);
      }, Complex: function(e4) {
        return e4;
      }, number: function(e4) {
        return null != e4 && e4.isFraction ? d2(e4) : e4;
      } }, E2.prototype._numberConverter = function() {
        const e4 = E2.typeConverters[this.valueType()];
        if (e4) return e4;
        throw new TypeError('Unsupported Unit value type "' + this.valueType() + '"');
      }, E2._getNumberConverter = function(e4) {
        if (!E2.typeConverters[e4]) throw new TypeError('Unsupported type "' + e4 + '"');
        return E2.typeConverters[e4];
      };
      for (const e4 in L2) if (me(L2, e4)) {
        const t4 = L2[e4];
        t4.dimensions = t4.base.dimensions;
      }
      for (const e4 in $2) if (me($2, e4)) {
        const t4 = L2[$2[e4]], n3 = {};
        for (const e5 in t4) me(t4, e5) && (n3[e5] = t4[e5]);
        n3.name = e4, L2[e4] = n3;
      }
      return E2.isValidAlpha = function(e4) {
        return /^[a-zA-Z]$/.test(e4);
      }, E2.createUnit = function(e4, t4) {
        if ("object" != typeof e4) throw new TypeError("createUnit expects first parameter to be of type 'Object'");
        if (t4 && t4.override) {
          for (const t5 in e4) if (me(e4, t5) && E2.deleteUnit(t5), e4[t5].aliases) for (let n4 = 0; n4 < e4[t5].aliases.length; n4++) E2.deleteUnit(e4[t5].aliases[n4]);
        }
        let n3;
        for (const t5 in e4) me(e4, t5) && (n3 = E2.createUnitSingle(t5, e4[t5]));
        return n3;
      }, E2.createUnitSingle = function(e4, t4) {
        if (null == t4 && (t4 = {}), "string" != typeof e4) throw new TypeError("createUnitSingle expects first parameter to be of type 'string'");
        if (me(L2, e4)) throw new Error('Cannot create unit "' + e4 + '": a unit with that name already exists');
        !function(e5) {
          for (let t5 = 0; t5 < e5.length; t5++) {
            if (M2 = e5.charAt(t5), 0 === t5 && !E2.isValidAlpha(M2)) throw new Error('Invalid unit name (must begin with alpha character): "' + e5 + '"');
            if (t5 > 0 && !E2.isValidAlpha(M2) && !T2(M2)) throw new Error('Invalid unit name (only alphanumeric characters are allowed): "' + e5 + '"');
          }
        }(e4);
        let n3, r3, i3, o3 = null, a3 = [], s3 = 0;
        if (t4 && "Unit" === t4.type) o3 = t4.clone();
        else if ("string" == typeof t4) "" !== t4 && (n3 = t4);
        else {
          if ("object" != typeof t4) throw new TypeError('Cannot create unit "' + e4 + '" from "' + t4.toString() + '": expecting "string" or "Unit" or "Object"');
          n3 = t4.definition, r3 = t4.prefixes, s3 = t4.offset, i3 = t4.baseName, t4.aliases && (a3 = t4.aliases.valueOf());
        }
        if (a3) {
          for (let e5 = 0; e5 < a3.length; e5++) if (me(L2, a3[e5])) throw new Error('Cannot create alias "' + a3[e5] + '": a unit with that name already exists');
        }
        if (n3 && "string" == typeof n3 && !o3) try {
          o3 = E2.parse(n3, { allowNoUnits: true });
        } catch (t5) {
          throw t5.message = 'Could not create unit "' + e4 + '" from "' + n3 + '": ' + t5.message, t5;
        }
        else n3 && "Unit" === n3.type && (o3 = n3.clone());
        a3 = a3 || [], s3 = s3 || 0, r3 = r3 && r3.toUpperCase && R2[r3.toUpperCase()] || R2.NONE;
        let u3 = {};
        if (o3) {
          u3 = { name: e4, value: o3.value, dimensions: o3.dimensions.slice(0), prefixes: r3, offset: s3 };
          let t5 = false;
          for (const e5 in U2) if (me(U2, e5)) {
            let n4 = true;
            for (let t6 = 0; t6 < P2.length; t6++) if (Math.abs((u3.dimensions[t6] || 0) - (U2[e5].dimensions[t6] || 0)) > 1e-12) {
              n4 = false;
              break;
            }
            if (n4) {
              t5 = true, u3.base = U2[e5];
              break;
            }
          }
          if (!t5) {
            i3 = i3 || e4 + "_STUFF";
            const t6 = { dimensions: o3.dimensions.slice(0) };
            t6.key = i3, U2[i3] = t6, Z2[i3] = { unit: u3, prefix: R2.NONE[""] }, u3.base = U2[i3];
          }
        } else {
          if (i3 = i3 || e4 + "_STUFF", P2.indexOf(i3) >= 0) throw new Error('Cannot create new base unit "' + e4 + '": a base unit with that name already exists (and cannot be overridden)');
          P2.push(i3);
          for (const e5 in U2) me(U2, e5) && (U2[e5].dimensions[P2.length - 1] = 0);
          const t5 = { dimensions: [] };
          for (let e5 = 0; e5 < P2.length; e5++) t5.dimensions[e5] = 0;
          t5.dimensions[P2.length - 1] = 1, t5.key = i3, U2[i3] = t5, u3 = { name: e4, value: 1, dimensions: U2[i3].dimensions.slice(0), prefixes: r3, offset: s3, base: U2[i3] }, Z2[i3] = { unit: u3, prefix: R2.NONE[""] };
        }
        E2.UNITS[e4] = u3;
        for (let e5 = 0; e5 < a3.length; e5++) {
          const t5 = a3[e5], n4 = {};
          for (const e6 in u3) me(u3, e6) && (n4[e6] = u3[e6]);
          n4.name = t5, E2.UNITS[t5] = n4;
        }
        return delete z2.cache, new E2(null, e4);
      }, E2.deleteUnit = function(e4) {
        delete E2.UNITS[e4], delete z2.cache;
      }, E2.PREFIXES = R2, E2.BASE_DIMENSIONS = P2, E2.BASE_UNITS = U2, E2.UNIT_SYSTEMS = G2, E2.UNITS = L2, E2;
    }, { isClass: true }), Xl = "unit", Ql = de(Xl, ["typed", "Unit"], (e3) => {
      let { typed: t3, Unit: n2 } = e3;
      return t3(Xl, { Unit: function(e4) {
        return e4.clone();
      }, string: function(e4) {
        return n2.isValuelessUnit(e4) ? new n2(null, e4) : n2.parse(e4, { allowNoUnits: true });
      }, "number | BigNumber | Fraction | Complex, string | Unit": function(e4, t4) {
        return new n2(e4, t4);
      }, "number | BigNumber | Fraction": function(e4) {
        return new n2(e4);
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), Kl = "sparse", ef = de(Kl, ["typed", "SparseMatrix"], (e3) => {
      let { typed: t3, SparseMatrix: n2 } = e3;
      return t3(Kl, { "": function() {
        return new n2([]);
      }, string: function(e4) {
        return new n2([], e4);
      }, "Array | Matrix": function(e4) {
        return new n2(e4);
      }, "Array | Matrix, string": function(e4, t4) {
        return new n2(e4, t4);
      } });
    }), tf = "createUnit", nf = de(tf, ["typed", "Unit"], (e3) => {
      let { typed: t3, Unit: n2 } = e3;
      return t3(tf, { "Object, Object": function(e4, t4) {
        return n2.createUnit(e4, t4);
      }, Object: function(e4) {
        return n2.createUnit(e4, {});
      }, "string, Unit | string | Object, Object": function(e4, t4, r2) {
        const i2 = {};
        return i2[e4] = t4, n2.createUnit(i2, r2);
      }, "string, Unit | string | Object": function(e4, t4) {
        const r2 = {};
        return r2[e4] = t4, n2.createUnit(r2, {});
      }, string: function(e4) {
        const t4 = {};
        return t4[e4] = {}, n2.createUnit(t4, {});
      } });
    }), rf = "acos", of = de(rf, ["typed", "config", "Complex"], (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      return t3(rf, { number: function(e4) {
        return e4 >= -1 && e4 <= 1 || n2.predictable ? Math.acos(e4) : new r2(e4, 0).acos();
      }, Complex: function(e4) {
        return e4.acos();
      }, BigNumber: function(e4) {
        return e4.acos();
      } });
    }), af = "number";
    function sf(e3) {
      return ze(e3);
    }
    function uf(e3) {
      return Math.atan(1 / e3);
    }
    function cf(e3) {
      return Number.isFinite(e3) ? (Math.log((e3 + 1) / e3) + Math.log(e3 / (e3 - 1))) / 2 : 0;
    }
    function lf(e3) {
      return Math.asin(1 / e3);
    }
    function ff(e3) {
      const t3 = 1 / e3;
      return Math.log(t3 + Math.sqrt(t3 * t3 + 1));
    }
    function pf(e3) {
      return Math.acos(1 / e3);
    }
    function mf(e3) {
      const t3 = 1 / e3, n2 = Math.sqrt(t3 * t3 - 1);
      return Math.log(n2 + t3);
    }
    function df(e3) {
      return Ie(e3);
    }
    function hf(e3) {
      return qe(e3);
    }
    function gf(e3) {
      return 1 / Math.tan(e3);
    }
    function yf(e3) {
      const t3 = Math.exp(2 * e3);
      return (t3 + 1) / (t3 - 1);
    }
    function xf(e3) {
      return 1 / Math.sin(e3);
    }
    function bf(e3) {
      return 0 === e3 ? Number.POSITIVE_INFINITY : Math.abs(2 / (Math.exp(e3) - Math.exp(-e3))) * be(e3);
    }
    function wf(e3) {
      return 1 / Math.cos(e3);
    }
    function vf(e3) {
      return 2 / (Math.exp(e3) + Math.exp(-e3));
    }
    function Nf(e3) {
      return Re(e3);
    }
    sf.signature = af, uf.signature = af, cf.signature = af, lf.signature = af, ff.signature = af, pf.signature = af, mf.signature = af, df.signature = af, hf.signature = af, gf.signature = af, yf.signature = af, xf.signature = af, bf.signature = af, wf.signature = af, vf.signature = af, Nf.signature = af;
    const Ef = "acosh", Af = de(Ef, ["typed", "config", "Complex"], (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      return t3(Ef, { number: function(e4) {
        return e4 >= 1 || n2.predictable ? sf(e4) : e4 <= -1 ? new r2(Math.log(Math.sqrt(e4 * e4 - 1) - e4), Math.PI) : new r2(e4, 0).acosh();
      }, Complex: function(e4) {
        return e4.acosh();
      }, BigNumber: function(e4) {
        return e4.acosh();
      } });
    }), Sf = "acot", Mf = de(Sf, ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3(Sf, { number: uf, Complex: function(e4) {
        return e4.acot();
      }, BigNumber: function(e4) {
        return new n2(1).div(e4).atan();
      } });
    }), Cf = "acoth", Tf = de(Cf, ["typed", "config", "Complex", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, Complex: r2, BigNumber: i2 } = e3;
      return t3(Cf, { number: function(e4) {
        return e4 >= 1 || e4 <= -1 || n2.predictable ? cf(e4) : new r2(e4, 0).acoth();
      }, Complex: function(e4) {
        return e4.acoth();
      }, BigNumber: function(e4) {
        return new i2(1).div(e4).atanh();
      } });
    }), Bf = "acsc", Ff = de(Bf, ["typed", "config", "Complex", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, Complex: r2, BigNumber: i2 } = e3;
      return t3(Bf, { number: function(e4) {
        return e4 <= -1 || e4 >= 1 || n2.predictable ? lf(e4) : new r2(e4, 0).acsc();
      }, Complex: function(e4) {
        return e4.acsc();
      }, BigNumber: function(e4) {
        return new i2(1).div(e4).asin();
      } });
    }), Df = "acsch", Of = de(Df, ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3(Df, { number: ff, Complex: function(e4) {
        return e4.acsch();
      }, BigNumber: function(e4) {
        return new n2(1).div(e4).asinh();
      } });
    }), _f = "asec", zf = de(_f, ["typed", "config", "Complex", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, Complex: r2, BigNumber: i2 } = e3;
      return t3(_f, { number: function(e4) {
        return e4 <= -1 || e4 >= 1 || n2.predictable ? pf(e4) : new r2(e4, 0).asec();
      }, Complex: function(e4) {
        return e4.asec();
      }, BigNumber: function(e4) {
        return new i2(1).div(e4).acos();
      } });
    }), If = "asech", qf = de(If, ["typed", "config", "Complex", "BigNumber"], (e3) => {
      let { typed: t3, config: n2, Complex: r2, BigNumber: i2 } = e3;
      return t3(If, { number: function(e4) {
        if (e4 <= 1 && e4 >= -1 || n2.predictable) {
          const t4 = 1 / e4;
          if (t4 > 0 || n2.predictable) return mf(e4);
          const i3 = Math.sqrt(t4 * t4 - 1);
          return new r2(Math.log(i3 - t4), Math.PI);
        }
        return new r2(e4, 0).asech();
      }, Complex: function(e4) {
        return e4.asech();
      }, BigNumber: function(e4) {
        return new i2(1).div(e4).acosh();
      } });
    }), kf = "asin", Rf = de(kf, ["typed", "config", "Complex"], (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      return t3(kf, { number: function(e4) {
        return e4 >= -1 && e4 <= 1 || n2.predictable ? Math.asin(e4) : new r2(e4, 0).asin();
      }, Complex: function(e4) {
        return e4.asin();
      }, BigNumber: function(e4) {
        return e4.asin();
      } });
    }), Pf = de("asinh", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("asinh", { number: df, Complex: function(e4) {
        return e4.asinh();
      }, BigNumber: function(e4) {
        return e4.asinh();
      } });
    }), Uf = de("atan", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("atan", { number: function(e4) {
        return Math.atan(e4);
      }, Complex: function(e4) {
        return e4.atan();
      }, BigNumber: function(e4) {
        return e4.atan();
      } });
    }), jf = "atan2", Lf = de(jf, ["typed", "matrix", "equalScalar", "BigNumber", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, BigNumber: i2, DenseMatrix: o2, concat: a2 } = e3;
      const s2 = fa({ typed: t3, equalScalar: r2 }), u2 = pa({ typed: t3 }), c2 = Xa({ typed: t3, equalScalar: r2 }), l2 = $o({ typed: t3, equalScalar: r2 }), f2 = Ho({ typed: t3, DenseMatrix: o2 }), p2 = ga({ typed: t3, matrix: n2, concat: a2 });
      return t3(jf, { "number, number": Math.atan2, "BigNumber, BigNumber": (e4, t4) => i2.atan2(e4, t4) }, p2({ scalar: "number | BigNumber", SS: c2, DS: u2, SD: s2, Ss: l2, sS: f2 }));
    }), $f = "atanh", Hf = de($f, ["typed", "config", "Complex"], (e3) => {
      let { typed: t3, config: n2, Complex: r2 } = e3;
      return t3($f, { number: function(e4) {
        return e4 <= 1 && e4 >= -1 || n2.predictable ? hf(e4) : new r2(e4, 0).atanh();
      }, Complex: function(e4) {
        return e4.atanh();
      }, BigNumber: function(e4) {
        return e4.atanh();
      } });
    }), Gf = de("trigUnit", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return { Unit: t3.referToSelf((e4) => (n2) => {
        if (!n2.hasBase(n2.constructor.BASE_UNITS.ANGLE)) throw new TypeError("Unit in function cot is no angle");
        return t3.find(e4, n2.valueType())(n2.value);
      }) };
    }), Zf = de("cos", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = Gf({ typed: t3 });
      return t3("cos", { number: Math.cos, "Complex | BigNumber": (e4) => e4.cos() }, n2);
    }), Vf = "cosh", Wf = de(Vf, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(Vf, { number: ke, "Complex | BigNumber": (e4) => e4.cosh() });
    }), Yf = de("cot", ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3("cot", { number: gf, Complex: (e4) => e4.cot(), BigNumber: (e4) => new n2(1).div(e4.tan()) }, Gf({ typed: t3 }));
    }), Jf = "coth", Xf = de(Jf, ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3(Jf, { number: yf, Complex: (e4) => e4.coth(), BigNumber: (e4) => new n2(1).div(e4.tanh()) });
    }), Qf = de("csc", ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3("csc", { number: xf, Complex: (e4) => e4.csc(), BigNumber: (e4) => new n2(1).div(e4.sin()) }, Gf({ typed: t3 }));
    }), Kf = "csch", ep = de(Kf, ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3(Kf, { number: bf, Complex: (e4) => e4.csch(), BigNumber: (e4) => new n2(1).div(e4.sinh()) });
    }), tp = de("sec", ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3("sec", { number: wf, Complex: (e4) => e4.sec(), BigNumber: (e4) => new n2(1).div(e4.cos()) }, Gf({ typed: t3 }));
    }), np = "sech", rp = de(np, ["typed", "BigNumber"], (e3) => {
      let { typed: t3, BigNumber: n2 } = e3;
      return t3(np, { number: vf, Complex: (e4) => e4.sech(), BigNumber: (e4) => new n2(1).div(e4.cosh()) });
    }), ip = de("sin", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = Gf({ typed: t3 });
      return t3("sin", { number: Math.sin, "Complex | BigNumber": (e4) => e4.sin() }, n2);
    }), op = "sinh", ap = de(op, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(op, { number: Nf, "Complex | BigNumber": (e4) => e4.sinh() });
    }), sp = de("tan", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = Gf({ typed: t3 });
      return t3("tan", { number: Math.tan, "Complex | BigNumber": (e4) => e4.tan() }, n2);
    }), up = de("tanh", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3("tanh", { number: Pe, "Complex | BigNumber": (e4) => e4.tanh() });
    }), cp = "setCartesian", lp = de(cp, ["typed", "size", "subset", "compareNatural", "Index", "DenseMatrix"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2, DenseMatrix: a2 } = e3;
      return t3(cp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        let s2 = [];
        if (0 !== r2(n2(e4), new o2(0)) && 0 !== r2(n2(t4), new o2(0))) {
          const n3 = Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2), r3 = Ir(Array.isArray(t4) ? t4 : t4.toArray()).sort(i2);
          s2 = [];
          for (let e5 = 0; e5 < n3.length; e5++) for (let t5 = 0; t5 < r3.length; t5++) s2.push([n3[e5], r3[t5]]);
        }
        return Array.isArray(e4) && Array.isArray(t4) ? s2 : new a2(s2);
      } });
    }), fp = "setDifference", pp = de(fp, ["typed", "size", "subset", "compareNatural", "Index", "DenseMatrix"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2, DenseMatrix: a2 } = e3;
      return t3(fp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        let s2;
        if (0 === r2(n2(e4), new o2(0))) s2 = [];
        else {
          if (0 === r2(n2(t4), new o2(0))) return Ir(e4.toArray());
          {
            const n3 = jr(Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2)), r3 = jr(Ir(Array.isArray(t4) ? t4 : t4.toArray()).sort(i2));
            let o3;
            s2 = [];
            for (let e5 = 0; e5 < n3.length; e5++) {
              o3 = false;
              for (let t5 = 0; t5 < r3.length; t5++) if (0 === i2(n3[e5].value, r3[t5].value) && n3[e5].identifier === r3[t5].identifier) {
                o3 = true;
                break;
              }
              o3 || s2.push(n3[e5]);
            }
          }
        }
        return Array.isArray(e4) && Array.isArray(t4) ? Lr(s2) : new a2(Lr(s2));
      } });
    }), mp = "setDistinct", dp = de(mp, ["typed", "size", "subset", "compareNatural", "Index", "DenseMatrix"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2, DenseMatrix: a2 } = e3;
      return t3(mp, { "Array | Matrix": function(e4) {
        let t4;
        if (0 === r2(n2(e4), new o2(0))) t4 = [];
        else {
          const n3 = Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2);
          t4 = [], t4.push(n3[0]);
          for (let e5 = 1; e5 < n3.length; e5++) 0 !== i2(n3[e5], n3[e5 - 1]) && t4.push(n3[e5]);
        }
        return Array.isArray(e4) ? t4 : new a2(t4);
      } });
    }), hp = "setIntersect", gp = de(hp, ["typed", "size", "subset", "compareNatural", "Index", "DenseMatrix"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2, DenseMatrix: a2 } = e3;
      return t3(hp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        let s2;
        if (0 === r2(n2(e4), new o2(0)) || 0 === r2(n2(t4), new o2(0))) s2 = [];
        else {
          const n3 = jr(Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2)), r3 = jr(Ir(Array.isArray(t4) ? t4 : t4.toArray()).sort(i2));
          s2 = [];
          for (let e5 = 0; e5 < n3.length; e5++) for (let t5 = 0; t5 < r3.length; t5++) if (0 === i2(n3[e5].value, r3[t5].value) && n3[e5].identifier === r3[t5].identifier) {
            s2.push(n3[e5]);
            break;
          }
        }
        return Array.isArray(e4) && Array.isArray(t4) ? Lr(s2) : new a2(Lr(s2));
      } });
    }), yp = "setIsSubset", xp = de(yp, ["typed", "size", "subset", "compareNatural", "Index"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2 } = e3;
      return t3(yp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        if (0 === r2(n2(e4), new o2(0))) return true;
        if (0 === r2(n2(t4), new o2(0))) return false;
        const a2 = jr(Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2)), s2 = jr(Ir(Array.isArray(t4) ? t4 : t4.toArray()).sort(i2));
        let u2;
        for (let e5 = 0; e5 < a2.length; e5++) {
          u2 = false;
          for (let t5 = 0; t5 < s2.length; t5++) if (0 === i2(a2[e5].value, s2[t5].value) && a2[e5].identifier === s2[t5].identifier) {
            u2 = true;
            break;
          }
          if (false === u2) return false;
        }
        return true;
      } });
    }), bp = "setMultiplicity", wp = de(bp, ["typed", "size", "subset", "compareNatural", "Index"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2 } = e3;
      return t3(bp, { "number | BigNumber | Fraction | Complex, Array | Matrix": function(e4, t4) {
        if (0 === r2(n2(t4), new o2(0))) return 0;
        const a2 = Ir(Array.isArray(t4) ? t4 : t4.toArray());
        let s2 = 0;
        for (let t5 = 0; t5 < a2.length; t5++) 0 === i2(a2[t5], e4) && s2++;
        return s2;
      } });
    }), vp = "setPowerset", Np = de(vp, ["typed", "size", "subset", "compareNatural", "Index"], (e3) => {
      let { typed: t3, size: n2, subset: r2, compareNatural: i2, Index: o2 } = e3;
      return t3(vp, { "Array | Matrix": function(e4) {
        if (0 === r2(n2(e4), new o2(0))) return [];
        const t4 = Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(i2), s2 = [];
        let u2 = 0;
        for (; u2.toString(2).length <= t4.length; ) s2.push(a2(t4, u2.toString(2).split("").reverse())), u2++;
        return function(e5) {
          let t5 = [];
          for (let n3 = e5.length - 1; n3 > 0; n3--) for (let r3 = 0; r3 < n3; r3++) e5[r3].length > e5[r3 + 1].length && (t5 = e5[r3], e5[r3] = e5[r3 + 1], e5[r3 + 1] = t5);
          return e5;
        }(s2);
      } });
      function a2(e4, t4) {
        const n3 = [];
        for (let r3 = 0; r3 < t4.length; r3++) "1" === t4[r3] && n3.push(e4[r3]);
        return n3;
      }
    }), Ep = "setSize", Ap = de(Ep, ["typed", "compareNatural"], (e3) => {
      let { typed: t3, compareNatural: n2 } = e3;
      return t3(Ep, { "Array | Matrix": function(e4) {
        return Array.isArray(e4) ? Ir(e4).length : Ir(e4.toArray()).length;
      }, "Array | Matrix, boolean": function(e4, t4) {
        if (false === t4 || 0 === e4.length) return Array.isArray(e4) ? Ir(e4).length : Ir(e4.toArray()).length;
        {
          const t5 = Ir(Array.isArray(e4) ? e4 : e4.toArray()).sort(n2);
          let r2 = 1;
          for (let e5 = 1; e5 < t5.length; e5++) 0 !== n2(t5[e5], t5[e5 - 1]) && r2++;
          return r2;
        }
      } });
    }), Sp = "setSymDifference", Mp = de(Sp, ["typed", "size", "concat", "subset", "setDifference", "Index"], (e3) => {
      let { typed: t3, size: n2, concat: r2, subset: i2, setDifference: o2, Index: a2 } = e3;
      return t3(Sp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        if (0 === i2(n2(e4), new a2(0))) return Ir(t4);
        if (0 === i2(n2(t4), new a2(0))) return Ir(e4);
        const s2 = Ir(e4), u2 = Ir(t4);
        return r2(o2(s2, u2), o2(u2, s2));
      } });
    }), Cp = "setUnion", Tp = de(Cp, ["typed", "size", "concat", "subset", "setIntersect", "setSymDifference", "Index"], (e3) => {
      let { typed: t3, size: n2, concat: r2, subset: i2, setIntersect: o2, setSymDifference: a2, Index: s2 } = e3;
      return t3(Cp, { "Array | Matrix, Array | Matrix": function(e4, t4) {
        if (0 === i2(n2(e4), new s2(0))) return Ir(t4);
        if (0 === i2(n2(t4), new s2(0))) return Ir(e4);
        const u2 = Ir(e4), c2 = Ir(t4);
        return r2(a2(u2, c2), o2(u2, c2));
      } });
    }), Bp = de("add", ["typed", "matrix", "addScalar", "equalScalar", "DenseMatrix", "SparseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, addScalar: r2, equalScalar: i2, DenseMatrix: o2, SparseMatrix: a2, concat: s2 } = e3;
      const u2 = xa({ typed: t3 }), c2 = ba({ typed: t3, equalScalar: i2 }), l2 = wa({ typed: t3, DenseMatrix: o2 }), f2 = ga({ typed: t3, matrix: n2, concat: s2 });
      return t3("add", { "any, any": r2, "any, any, ...any": t3.referToSelf((e4) => (t4, n3, r3) => {
        let i3 = e4(t4, n3);
        for (let t5 = 0; t5 < r3.length; t5++) i3 = e4(i3, r3[t5]);
        return i3;
      }) }, f2({ elop: r2, DS: u2, SS: c2, Ss: l2 }));
    }), Fp = "hypot", Dp = de(Fp, ["typed", "abs", "addScalar", "divideScalar", "multiplyScalar", "sqrt", "smaller", "isPositive"], (e3) => {
      let { typed: t3, abs: n2, addScalar: r2, divideScalar: i2, multiplyScalar: o2, sqrt: a2, smaller: s2, isPositive: u2 } = e3;
      return t3(Fp, { "... number | BigNumber": c2, Array: c2, Matrix: (e4) => c2(Ir(e4.toArray(), true)) });
      function c2(e4) {
        let t4 = 0, c3 = 0;
        for (let a3 = 0; a3 < e4.length; a3++) {
          if (x(e4[a3])) throw new TypeError("Unexpected type of argument to hypot");
          const l2 = n2(e4[a3]);
          s2(c3, l2) ? (t4 = o2(t4, o2(i2(c3, l2), i2(c3, l2))), t4 = r2(t4, 1), c3 = l2) : t4 = r2(t4, u2(l2) ? o2(i2(l2, c3), i2(l2, c3)) : l2);
        }
        return o2(c3, a2(t4));
      }
    }), Op = "norm", _p = de(Op, ["typed", "abs", "add", "pow", "conj", "sqrt", "multiply", "equalScalar", "larger", "smaller", "matrix", "ctranspose", "eigs"], (e3) => {
      let { typed: t3, abs: n2, add: r2, pow: i2, conj: o2, sqrt: a2, multiply: s2, equalScalar: u2, larger: c2, smaller: l2, matrix: f2, ctranspose: p2, eigs: m2 } = e3;
      return t3(Op, { number: Math.abs, Complex: function(e4) {
        return e4.abs();
      }, BigNumber: function(e4) {
        return e4.abs();
      }, boolean: function(e4) {
        return Math.abs(e4);
      }, Array: function(e4) {
        return d2(f2(e4), 2);
      }, Matrix: function(e4) {
        return d2(e4, 2);
      }, "Array, number | BigNumber | string": function(e4, t4) {
        return d2(f2(e4), t4);
      }, "Matrix, number | BigNumber | string": function(e4, t4) {
        return d2(e4, t4);
      } });
      function d2(e4, t4) {
        const f3 = e4.size();
        if (1 === f3.length) return function(e5, t5) {
          if (t5 === Number.POSITIVE_INFINITY || "inf" === t5) return function(e6) {
            let t6 = 0;
            return e6.forEach(function(e7) {
              const r3 = n2(e7);
              c2(r3, t6) && (t6 = r3);
            }, true), t6;
          }(e5);
          if (t5 === Number.NEGATIVE_INFINITY || "-inf" === t5) return function(e6) {
            let t6;
            return e6.forEach(function(e7) {
              const r3 = n2(e7);
              t6 && !l2(r3, t6) || (t6 = r3);
            }, true), t6 || 0;
          }(e5);
          if ("fro" === t5) return d2(e5, 2);
          if ("number" == typeof t5 && !isNaN(t5)) {
            if (!u2(t5, 0)) {
              let o3 = 0;
              return e5.forEach(function(e6) {
                o3 = r2(i2(n2(e6), t5), o3);
              }, true), i2(o3, 1 / t5);
            }
            return Number.POSITIVE_INFINITY;
          }
          throw new Error("Unsupported parameter value");
        }(e4, t4);
        if (2 === f3.length) {
          if (f3[0] && f3[1]) return function(e5, t5) {
            if (1 === t5) return function(e6) {
              const t6 = [];
              let i3 = 0;
              return e6.forEach(function(e7, o3) {
                const a3 = o3[1], s3 = r2(t6[a3] || 0, n2(e7));
                c2(s3, i3) && (i3 = s3), t6[a3] = s3;
              }, true), i3;
            }(e5);
            if (t5 === Number.POSITIVE_INFINITY || "inf" === t5) return function(e6) {
              const t6 = [];
              let i3 = 0;
              return e6.forEach(function(e7, o3) {
                const a3 = o3[0], s3 = r2(t6[a3] || 0, n2(e7));
                c2(s3, i3) && (i3 = s3), t6[a3] = s3;
              }, true), i3;
            }(e5);
            if ("fro" === t5) return function(e6) {
              let t6 = 0;
              return e6.forEach(function(e7, n3) {
                t6 = r2(t6, s2(e7, o2(e7)));
              }), n2(a2(t6));
            }(e5);
            if (2 === t5) return function(e6) {
              const t6 = e6.size();
              if (t6[0] !== t6[1]) throw new RangeError("Invalid matrix dimensions");
              const r3 = p2(e6), i3 = s2(r3, e6), o3 = m2(i3).values.toArray(), u3 = o3[o3.length - 1];
              return n2(a2(u3));
            }(e5);
            throw new Error("Unsupported parameter value " + t5);
          }(e4, t4);
          throw new RangeError("Invalid matrix dimensions");
        }
      }
    }), zp = de("dot", ["typed", "addScalar", "multiplyScalar", "conj", "size"], (e3) => {
      let { typed: t3, addScalar: n2, multiplyScalar: r2, conj: i2, size: o2 } = e3;
      return t3("dot", { "Array | DenseMatrix, Array | DenseMatrix": function(e4, s2) {
        const u2 = a2(e4, s2), c2 = E(e4) ? e4._data : e4, l2 = E(e4) ? e4._datatype || e4.getDataType() : void 0, f2 = E(s2) ? s2._data : s2, p2 = E(s2) ? s2._datatype || s2.getDataType() : void 0, m2 = 2 === o2(e4).length, d2 = 2 === o2(s2).length;
        let h2 = n2, g2 = r2;
        if (l2 && p2 && l2 === p2 && "string" == typeof l2 && "mixed" !== l2) {
          const e5 = l2;
          h2 = t3.find(n2, [e5, e5]), g2 = t3.find(r2, [e5, e5]);
        }
        if (!m2 && !d2) {
          let e5 = g2(i2(c2[0]), f2[0]);
          for (let t4 = 1; t4 < u2; t4++) e5 = h2(e5, g2(i2(c2[t4]), f2[t4]));
          return e5;
        }
        if (!m2 && d2) {
          let e5 = g2(i2(c2[0]), f2[0][0]);
          for (let t4 = 1; t4 < u2; t4++) e5 = h2(e5, g2(i2(c2[t4]), f2[t4][0]));
          return e5;
        }
        if (m2 && !d2) {
          let e5 = g2(i2(c2[0][0]), f2[0]);
          for (let t4 = 1; t4 < u2; t4++) e5 = h2(e5, g2(i2(c2[t4][0]), f2[t4]));
          return e5;
        }
        if (m2 && d2) {
          let e5 = g2(i2(c2[0][0]), f2[0][0]);
          for (let t4 = 1; t4 < u2; t4++) e5 = h2(e5, g2(i2(c2[t4][0]), f2[t4][0]));
          return e5;
        }
      }, "SparseMatrix, SparseMatrix": function(e4, t4) {
        a2(e4, t4);
        const i3 = e4._index, o3 = e4._values, s2 = t4._index, u2 = t4._values;
        let c2 = 0;
        const l2 = n2, f2 = r2;
        let p2 = 0, m2 = 0;
        for (; p2 < i3.length && m2 < s2.length; ) {
          const e5 = i3[p2], t5 = s2[m2];
          e5 < t5 ? p2++ : e5 > t5 ? m2++ : e5 === t5 && (c2 = l2(c2, f2(o3[p2], u2[m2])), p2++, m2++);
        }
        return c2;
      } });
      function a2(e4, t4) {
        const n3 = o2(e4), r3 = o2(t4);
        let i3, a3;
        if (1 === n3.length) i3 = n3[0];
        else {
          if (2 !== n3.length || 1 !== n3[1]) throw new RangeError("Expected a column vector, instead got a matrix of size (" + n3.join(", ") + ")");
          i3 = n3[0];
        }
        if (1 === r3.length) a3 = r3[0];
        else {
          if (2 !== r3.length || 1 !== r3[1]) throw new RangeError("Expected a column vector, instead got a matrix of size (" + r3.join(", ") + ")");
          a3 = r3[0];
        }
        if (i3 !== a3) throw new RangeError("Vectors must have equal length (" + i3 + " != " + a3 + ")");
        if (0 === i3) throw new RangeError("Cannot calculate the dot product of empty vectors");
        return i3;
      }
    }), Ip = de("trace", ["typed", "matrix", "add"], (e3) => {
      let { typed: t3, matrix: n2, add: r2 } = e3;
      return t3("trace", { Array: function(e4) {
        return i2(n2(e4));
      }, SparseMatrix: function(e4) {
        const t4 = e4._values, n3 = e4._index, i3 = e4._ptr, o2 = e4._size, a2 = o2[0], s2 = o2[1];
        if (a2 === s2) {
          let e5 = 0;
          if (t4.length > 0) for (let o3 = 0; o3 < s2; o3++) {
            const a3 = i3[o3], s3 = i3[o3 + 1];
            for (let i4 = a3; i4 < s3; i4++) {
              const a4 = n3[i4];
              if (a4 === o3) {
                e5 = r2(e5, t4[i4]);
                break;
              }
              if (a4 > o3) break;
            }
          }
          return e5;
        }
        throw new RangeError("Matrix must be square (size: " + pr(o2) + ")");
      }, DenseMatrix: i2, any: ae });
      function i2(e4) {
        const t4 = e4._size, n3 = e4._data;
        switch (t4.length) {
          case 1:
            if (1 === t4[0]) return ae(n3[0]);
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          case 2: {
            const e5 = t4[0];
            if (e5 === t4[1]) {
              let t5 = 0;
              for (let i3 = 0; i3 < e5; i3++) t5 = r2(t5, n3[i3][i3]);
              return t5;
            }
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          }
          default:
            throw new RangeError("Matrix must be two dimensional (size: " + pr(t4) + ")");
        }
      }
    }), qp = "index", kp = de(qp, ["typed", "Index"], (e3) => {
      let { typed: t3, Index: n2 } = e3;
      return t3(qp, { "...number | string | BigNumber | Range | Array | Matrix": function(e4) {
        const t4 = e4.map(function(e5) {
          return g(e5) ? e5.toNumber() : N(e5) || E(e5) ? e5.map(function(e6) {
            return g(e6) ? e6.toNumber() : e6;
          }) : e5;
        }), r2 = new n2();
        return n2.apply(r2, t4), r2;
      } });
    }), Rp = /* @__PURE__ */ new Set(["end"]), Pp = de("Node", ["mathWithTransform"], (e3) => {
      let { mathWithTransform: t3 } = e3;
      return class {
        get type() {
          return "Node";
        }
        get isNode() {
          return true;
        }
        evaluate(e4) {
          return this.compile().evaluate(e4);
        }
        compile() {
          const e4 = this._compile(t3, {}), n2 = {};
          return { evaluate: function(t4) {
            const r2 = d(t4);
            return function(e5) {
              for (const t5 of [...Rp]) if (e5.has(t5)) throw new Error('Scope contains an illegal symbol, "' + t5 + '" is a reserved keyword');
            }(r2), e4(r2, n2, null);
          } };
        }
        _compile(e4, t4) {
          throw new Error("Method _compile must be implemented by type " + this.type);
        }
        forEach(e4) {
          throw new Error("Cannot run forEach on a Node interface");
        }
        map(e4) {
          throw new Error("Cannot run map on a Node interface");
        }
        _ifNode(e4) {
          if (!X(e4)) throw new TypeError("Callback function must return a Node");
          return e4;
        }
        traverse(e4) {
          e4(this, null, null), function e5(t4, n2) {
            t4.forEach(function(t5, r2, i2) {
              n2(t5, r2, i2), e5(t5, n2);
            });
          }(this, e4);
        }
        transform(e4) {
          return function t4(n2, r2, i2) {
            const o2 = e4(n2, r2, i2);
            return o2 !== n2 ? o2 : n2.map(t4);
          }(this, null, null);
        }
        filter(e4) {
          const t4 = [];
          return this.traverse(function(n2, r2, i2) {
            e4(n2, r2, i2) && t4.push(n2);
          }), t4;
        }
        clone() {
          throw new Error("Cannot clone a Node interface");
        }
        cloneDeep() {
          return this.map(function(e4) {
            return e4.cloneDeep();
          });
        }
        equals(e4) {
          return !!e4 && this.type === e4.type && ce(this, e4);
        }
        toString(e4) {
          const t4 = this._getCustomString(e4);
          return void 0 !== t4 ? t4 : this._toString(e4);
        }
        _toString() {
          throw new Error("_toString not implemented for " + this.type);
        }
        toJSON() {
          throw new Error("Cannot serialize object: toJSON not implemented by " + this.type);
        }
        toHTML(e4) {
          const t4 = this._getCustomString(e4);
          return void 0 !== t4 ? t4 : this._toHTML(e4);
        }
        _toHTML() {
          throw new Error("_toHTML not implemented for " + this.type);
        }
        toTex(e4) {
          const t4 = this._getCustomString(e4);
          return void 0 !== t4 ? t4 : this._toTex(e4);
        }
        _toTex(e4) {
          throw new Error("_toTex not implemented for " + this.type);
        }
        _getCustomString(e4) {
          if (e4 && "object" == typeof e4) switch (typeof e4.handler) {
            case "object":
            case "undefined":
              return;
            case "function":
              return e4.handler(this, e4);
            default:
              throw new TypeError("Object or function expected as callback");
          }
        }
        getIdentifier() {
          return this.type;
        }
        getContent() {
          return this;
        }
      };
    }, { isClass: true, isNode: true });
    function Up(e3) {
      return Up = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      }, Up(e3);
    }
    function jp(e3, t3, n2) {
      return (t3 = function(e4) {
        var t4 = function(e5) {
          if ("object" != Up(e5) || !e5) return e5;
          var t5 = e5[Symbol.toPrimitive];
          if (void 0 !== t5) {
            var n3 = t5.call(e5, "string");
            if ("object" != Up(n3)) return n3;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(e5);
        }(e4);
        return "symbol" == Up(t4) ? t4 : t4 + "";
      }(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n2, enumerable: true, configurable: true, writable: true }) : e3[t3] = n2, e3;
    }
    function Lp(e3) {
      return e3 && e3.isIndexError ? new br(e3.index + 1, e3.min + 1, void 0 !== e3.max ? e3.max + 1 : void 0) : e3;
    }
    function $p(e3) {
      let { subset: t3 } = e3;
      return function(e4, n2) {
        try {
          if (Array.isArray(e4)) return t3(e4, n2);
          if (e4 && "function" == typeof e4.subset) return e4.subset(n2);
          if ("string" == typeof e4) return t3(e4, n2);
          if ("object" == typeof e4) {
            if (!n2.isObjectProperty()) throw new TypeError("Cannot apply a numeric index as object property");
            return i(e4, n2.getObjectProperty());
          }
          throw new TypeError("Cannot apply index: unsupported type of object");
        } catch (e5) {
          throw Lp(e5);
        }
      };
    }
    const Hp = "AccessorNode", Gp = de(Hp, ["subset", "Node"], (e3) => {
      let { subset: t3, Node: n2 } = e3;
      const r2 = $p({ subset: t3 });
      function o2(e4) {
        return !(j(e4) || L(e4) || Z(e4) || Y(e4) || Q(e4) || ee(e4) || re(e4));
      }
      class a2 extends n2 {
        constructor(e4, t4) {
          let n3 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (super(), !X(e4)) throw new TypeError('Node expected for parameter "object"');
          if (!J(t4)) throw new TypeError('IndexNode expected for parameter "index"');
          this.object = e4, this.index = t4, this.optionalChaining = n3;
        }
        get name() {
          return this.index ? this.index.isObjectProperty() ? this.index.getObjectProperty() : "" : this.object.name || "";
        }
        get type() {
          return Hp;
        }
        get isAccessorNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this.object._compile(e4, t4), o3 = this.index._compile(e4, t4), a3 = this.optionalChaining, s2 = j(this.object) && this.object.optionalChaining;
          if (this.index.isObjectProperty()) {
            const e5 = this.index.getObjectProperty();
            return function(t5, r3, o4) {
              const u2 = o4 || {}, c2 = n3(t5, r3, u2);
              if (a3 && null == c2) u2.optionalShortCircuit = true;
              else if (!s2 || null == u2 || !u2.optionalShortCircuit) return i(c2, e5);
            };
          }
          return function(e5, t5, i2) {
            const u2 = i2 || {}, c2 = n3(e5, t5, u2);
            if (a3 && null == c2) return void (u2.optionalShortCircuit = true);
            if (s2 && null != u2 && u2.optionalShortCircuit) return;
            const l2 = o3(e5, t5, c2);
            return r2(c2, l2);
          };
        }
        forEach(e4) {
          e4(this.object, "object", this), e4(this.index, "index", this);
        }
        map(e4) {
          return new a2(this._ifNode(e4(this.object, "object", this)), this._ifNode(e4(this.index, "index", this)), this.optionalChaining);
        }
        clone() {
          return new a2(this.object, this.index, this.optionalChaining);
        }
        _toString(e4) {
          let t4 = this.object.toString(e4);
          return o2(this.object) && (t4 = "(" + t4 + ")"), t4 + (this.optionalChaining ? this.index.dotNotation ? "?" : "?." : "") + this.index.toString(e4);
        }
        _toHTML(e4) {
          let t4 = this.object.toHTML(e4);
          return o2(this.object) && (t4 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + t4 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), t4 + this.index.toHTML(e4);
        }
        _toTex(e4) {
          let t4 = this.object.toTex(e4);
          return o2(this.object) && (t4 = "\\left(' + object + '\\right)"), t4 + this.index.toTex(e4);
        }
        toJSON() {
          return { mathjs: Hp, object: this.object, index: this.index, optionalChaining: this.optionalChaining };
        }
        static fromJSON(e4) {
          return new a2(e4.object, e4.index, e4.optionalChaining);
        }
      }
      return jp(a2, "name", Hp), a2;
    }, { isClass: true, isNode: true }), Zp = "ArrayNode", Vp = de(Zp, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      class n2 extends t3 {
        constructor(e4) {
          if (super(), this.items = e4 || [], !Array.isArray(this.items) || !this.items.every(X)) throw new TypeError("Array containing Nodes expected");
        }
        get type() {
          return Zp;
        }
        get isArrayNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = qr(this.items, function(n4) {
            return n4._compile(e4, t4);
          });
          if ("Array" !== e4.config.matrix) {
            const t5 = e4.matrix;
            return function(e5, r2, i2) {
              return t5(qr(n3, function(t6) {
                return t6(e5, r2, i2);
              }));
            };
          }
          return function(e5, t5, r2) {
            return qr(n3, function(n4) {
              return n4(e5, t5, r2);
            });
          };
        }
        forEach(e4) {
          for (let t4 = 0; t4 < this.items.length; t4++) e4(this.items[t4], "items[" + t4 + "]", this);
        }
        map(e4) {
          const t4 = [];
          for (let n3 = 0; n3 < this.items.length; n3++) t4[n3] = this._ifNode(e4(this.items[n3], "items[" + n3 + "]", this));
          return new n2(t4);
        }
        clone() {
          return new n2(this.items.slice(0));
        }
        _toString(e4) {
          return "[" + this.items.map(function(t4) {
            return t4.toString(e4);
          }).join(", ") + "]";
        }
        toJSON() {
          return { mathjs: Zp, items: this.items };
        }
        static fromJSON(e4) {
          return new n2(e4.items);
        }
        _toHTML(e4) {
          return '<span class="math-parenthesis math-square-parenthesis">[</span>' + this.items.map(function(t4) {
            return t4.toHTML(e4);
          }).join('<span class="math-separator">,</span>') + '<span class="math-parenthesis math-square-parenthesis">]</span>';
        }
        _toTex(e4) {
          return function t4(n3, r2) {
            const i2 = n3.some(L) && !n3.every(L), o2 = r2 || i2, a2 = o2 ? "&" : "\\\\", s2 = n3.map(function(n4) {
              return n4.items ? t4(n4.items, !r2) : n4.toTex(e4);
            }).join(a2);
            return i2 || !o2 || o2 && !r2 ? "\\begin{bmatrix}" + s2 + "\\end{bmatrix}" : s2;
          }(this.items, false);
        }
      }
      return jp(n2, "name", Zp), n2;
    }, { isClass: true, isNode: true }), Wp = [{ AssignmentNode: {}, FunctionAssignmentNode: {} }, { ConditionalNode: { latexLeftParens: false, latexRightParens: false, latexParens: false } }, { "OperatorNode:or": { op: "or", associativity: "left", associativeWith: [] } }, { "OperatorNode:xor": { op: "xor", associativity: "left", associativeWith: [] } }, { "OperatorNode:and": { op: "and", associativity: "left", associativeWith: [] } }, { "OperatorNode:bitOr": { op: "|", associativity: "left", associativeWith: [] } }, { "OperatorNode:bitXor": { op: "^|", associativity: "left", associativeWith: [] } }, { "OperatorNode:bitAnd": { op: "&", associativity: "left", associativeWith: [] } }, { "OperatorNode:equal": { op: "==", associativity: "left", associativeWith: [] }, "OperatorNode:unequal": { op: "!=", associativity: "left", associativeWith: [] }, "OperatorNode:smaller": { op: "<", associativity: "left", associativeWith: [] }, "OperatorNode:larger": { op: ">", associativity: "left", associativeWith: [] }, "OperatorNode:smallerEq": { op: "<=", associativity: "left", associativeWith: [] }, "OperatorNode:largerEq": { op: ">=", associativity: "left", associativeWith: [] }, RelationalNode: { associativity: "left", associativeWith: [] } }, { "OperatorNode:leftShift": { op: "<<", associativity: "left", associativeWith: [] }, "OperatorNode:rightArithShift": { op: ">>", associativity: "left", associativeWith: [] }, "OperatorNode:rightLogShift": { op: ">>>", associativity: "left", associativeWith: [] } }, { "OperatorNode:to": { op: "to", associativity: "left", associativeWith: [] } }, { RangeNode: {} }, { "OperatorNode:add": { op: "+", associativity: "left", associativeWith: ["OperatorNode:add", "OperatorNode:subtract"] }, "OperatorNode:subtract": { op: "-", associativity: "left", associativeWith: [] } }, { "OperatorNode:multiply": { op: "*", associativity: "left", associativeWith: ["OperatorNode:multiply", "OperatorNode:divide", "Operator:dotMultiply", "Operator:dotDivide"] }, "OperatorNode:divide": { op: "/", associativity: "left", associativeWith: [], latexLeftParens: false, latexRightParens: false, latexParens: false }, "OperatorNode:dotMultiply": { op: ".*", associativity: "left", associativeWith: ["OperatorNode:multiply", "OperatorNode:divide", "OperatorNode:dotMultiply", "OperatorNode:doDivide"] }, "OperatorNode:dotDivide": { op: "./", associativity: "left", associativeWith: [] }, "OperatorNode:mod": { op: "mod", associativity: "left", associativeWith: [] } }, { "OperatorNode:multiply": { associativity: "left", associativeWith: ["OperatorNode:multiply", "OperatorNode:divide", "Operator:dotMultiply", "Operator:dotDivide"] } }, { "OperatorNode:unaryPlus": { op: "+", associativity: "right" }, "OperatorNode:unaryMinus": { op: "-", associativity: "right" }, "OperatorNode:bitNot": { op: "~", associativity: "right" }, "OperatorNode:not": { op: "not", associativity: "right" } }, { "OperatorNode:pow": { op: "^", associativity: "right", associativeWith: [], latexRightParens: false }, "OperatorNode:dotPow": { op: ".^", associativity: "right", associativeWith: [] } }, { "OperatorNode:nullish": { op: "??", associativity: "left", associativeWith: [] } }, { "OperatorNode:factorial": { op: "!", associativity: "left" } }, { "OperatorNode:ctranspose": { op: "'", associativity: "left" } }];
    function Yp(e3, t3) {
      if (!t3 || "auto" !== t3) return e3;
      let n2 = e3;
      for (; ee(n2); ) n2 = n2.content;
      return n2;
    }
    function Jp(e3, t3, n2, r2) {
      let i2 = e3;
      "keep" !== t3 && (i2 = e3.getContent());
      const o2 = i2.getIdentifier();
      let a2 = null;
      for (let e4 = 0; e4 < Wp.length; e4++) if (o2 in Wp[e4]) {
        a2 = e4;
        break;
      }
      if ("OperatorNode:multiply" === o2 && i2.implicit && "show" !== n2) {
        const e4 = Yp(i2.args[0], t3);
        Z(e4) && r2 && "OperatorNode:divide" === r2.getIdentifier() && V(Yp(r2.args[0], t3)) || "OperatorNode:divide" === e4.getIdentifier() && V(Yp(e4.args[0], t3)) && Z(Yp(e4.args[1])) || (a2 += 1);
      }
      return a2;
    }
    function Xp(e3, t3) {
      let n2 = e3;
      "keep" !== t3 && (n2 = e3.getContent());
      const r2 = n2.getIdentifier(), i2 = Jp(n2, t3);
      if (null === i2) return null;
      const o2 = Wp[i2][r2];
      if (me(o2, "associativity")) {
        if ("left" === o2.associativity) return "left";
        if ("right" === o2.associativity) return "right";
        throw Error("'" + r2 + "' has the invalid associativity '" + o2.associativity + "'.");
      }
      return null;
    }
    function Qp(e3, t3, n2) {
      const r2 = "keep" !== n2 ? e3.getContent() : e3, i2 = "keep" !== n2 ? e3.getContent() : t3, o2 = r2.getIdentifier(), a2 = i2.getIdentifier(), s2 = Jp(r2, n2);
      if (null === s2) return null;
      const u2 = Wp[s2][o2];
      if (me(u2, "associativeWith") && u2.associativeWith instanceof Array) {
        for (let e4 = 0; e4 < u2.associativeWith.length; e4++) if (u2.associativeWith[e4] === a2) return true;
        return false;
      }
      return null;
    }
    const Kp = "AssignmentNode", em = de(Kp, ["subset", "?matrix", "Node"], (e3) => {
      let { subset: t3, matrix: n2, Node: r2 } = e3;
      const a2 = $p({ subset: t3 }), s2 = function(e4) {
        let { subset: t4, matrix: n3 } = e4;
        return function(e5, r3, i2) {
          try {
            if (Array.isArray(e5)) return n3(e5).subset(r3, i2).valueOf().forEach((t5, n4) => {
              e5[n4] = t5;
            }), e5;
            if (e5 && "function" == typeof e5.subset) return e5.subset(r3, i2);
            if ("string" == typeof e5) return t4(e5, r3, i2);
            if ("object" == typeof e5) {
              if (!r3.isObjectProperty()) throw TypeError("Cannot apply a numeric index as object property");
              return o(e5, r3.getObjectProperty(), i2), e5;
            }
            throw new TypeError("Cannot apply index: unsupported type of object");
          } catch (e6) {
            throw Lp(e6);
          }
        };
      }({ subset: t3, matrix: n2 });
      function u2(e4, t4, n3) {
        t4 || (t4 = "keep");
        const r3 = Jp(e4, t4, n3), i2 = Jp(e4.value, t4, n3);
        return "all" === t4 || null !== i2 && i2 <= r3;
      }
      class c2 extends r2 {
        constructor(e4, t4, n3) {
          if (super(), this.object = e4, this.index = n3 ? t4 : null, this.value = n3 || t4, !re(e4) && !j(e4)) throw new TypeError('SymbolNode or AccessorNode expected as "object"');
          if (re(e4) && "end" === e4.name) throw new Error('Cannot assign to symbol "end"');
          if (this.index && !J(this.index)) throw new TypeError('IndexNode expected as "index"');
          if (!X(this.value)) throw new TypeError('Node expected as "value"');
        }
        get name() {
          return this.index ? this.index.isObjectProperty() ? this.index.getObjectProperty() : "" : this.object.name || "";
        }
        get type() {
          return Kp;
        }
        get isAssignmentNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this.object._compile(e4, t4), r3 = this.index ? this.index._compile(e4, t4) : null, u3 = this.value._compile(e4, t4), c3 = this.object.name;
          if (this.index) {
            if (this.index.isObjectProperty()) {
              const e5 = this.index.getObjectProperty();
              return function(t5, r4, i2) {
                const a3 = n3(t5, r4, i2), s3 = u3(t5, r4, i2);
                return o(a3, e5, s3), s3;
              };
            }
            if (re(this.object)) return function(e5, t5, i2) {
              const o2 = n3(e5, t5, i2), a3 = u3(e5, t5, i2), l2 = r3(e5, t5, o2);
              return e5.set(c3, s2(o2, l2, a3)), a3;
            };
            {
              const n4 = this.object.object._compile(e4, t4);
              if (this.object.index.isObjectProperty()) {
                const e5 = this.object.index.getObjectProperty();
                return function(t5, a3, c4) {
                  const l2 = n4(t5, a3, c4), f2 = i(l2, e5), p2 = r3(t5, a3, f2), m2 = u3(t5, a3, c4);
                  return o(l2, e5, s2(f2, p2, m2)), m2;
                };
              }
              {
                const i2 = this.object.index._compile(e4, t4);
                return function(e5, t5, o2) {
                  const c4 = n4(e5, t5, o2), l2 = i2(e5, t5, c4), f2 = a2(c4, l2), p2 = r3(e5, t5, f2), m2 = u3(e5, t5, o2);
                  return s2(c4, l2, s2(f2, p2, m2)), m2;
                };
              }
            }
          }
          if (!re(this.object)) throw new TypeError("SymbolNode expected as object");
          return function(e5, t5, n4) {
            const r4 = u3(e5, t5, n4);
            return e5.set(c3, r4), r4;
          };
        }
        forEach(e4) {
          e4(this.object, "object", this), this.index && e4(this.index, "index", this), e4(this.value, "value", this);
        }
        map(e4) {
          const t4 = this._ifNode(e4(this.object, "object", this)), n3 = this.index ? this._ifNode(e4(this.index, "index", this)) : null, r3 = this._ifNode(e4(this.value, "value", this));
          return new c2(t4, n3, r3);
        }
        clone() {
          return new c2(this.object, this.index, this.value);
        }
        _toString(e4) {
          const t4 = this.object.toString(e4), n3 = this.index ? this.index.toString(e4) : "";
          let r3 = this.value.toString(e4);
          return u2(this, e4 && e4.parenthesis, e4 && e4.implicit) && (r3 = "(" + r3 + ")"), t4 + n3 + " = " + r3;
        }
        toJSON() {
          return { mathjs: Kp, object: this.object, index: this.index, value: this.value };
        }
        static fromJSON(e4) {
          return new c2(e4.object, e4.index, e4.value);
        }
        _toHTML(e4) {
          const t4 = this.object.toHTML(e4), n3 = this.index ? this.index.toHTML(e4) : "";
          let r3 = this.value.toHTML(e4);
          return u2(this, e4 && e4.parenthesis, e4 && e4.implicit) && (r3 = '<span class="math-paranthesis math-round-parenthesis">(</span>' + r3 + '<span class="math-paranthesis math-round-parenthesis">)</span>'), t4 + n3 + '<span class="math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator">=</span>' + r3;
        }
        _toTex(e4) {
          const t4 = this.object.toTex(e4), n3 = this.index ? this.index.toTex(e4) : "";
          let r3 = this.value.toTex(e4);
          return u2(this, e4 && e4.parenthesis, e4 && e4.implicit) && (r3 = `\\left(${r3}\\right)`), t4 + n3 + "=" + r3;
        }
      }
      return jp(c2, "name", Kp), c2;
    }, { isClass: true, isNode: true }), tm = "BlockNode", nm = de(tm, ["ResultSet", "Node"], (e3) => {
      let { ResultSet: t3, Node: n2 } = e3;
      class r2 extends n2 {
        constructor(e4) {
          if (super(), !Array.isArray(e4)) throw new Error("Array expected");
          this.blocks = e4.map(function(e5) {
            const t4 = e5 && e5.node, n3 = !e5 || void 0 === e5.visible || e5.visible;
            if (!X(t4)) throw new TypeError('Property "node" must be a Node');
            if ("boolean" != typeof n3) throw new TypeError('Property "visible" must be a boolean');
            return { node: t4, visible: n3 };
          });
        }
        get type() {
          return tm;
        }
        get isBlockNode() {
          return true;
        }
        _compile(e4, n3) {
          const r3 = qr(this.blocks, function(t4) {
            return { evaluate: t4.node._compile(e4, n3), visible: t4.visible };
          });
          return function(e5, n4, i2) {
            const o2 = [];
            return kr(r3, function(t4) {
              const r4 = t4.evaluate(e5, n4, i2);
              t4.visible && o2.push(r4);
            }), new t3(o2);
          };
        }
        forEach(e4) {
          for (let t4 = 0; t4 < this.blocks.length; t4++) e4(this.blocks[t4].node, "blocks[" + t4 + "].node", this);
        }
        map(e4) {
          const t4 = [];
          for (let n3 = 0; n3 < this.blocks.length; n3++) {
            const r3 = this.blocks[n3], i2 = this._ifNode(e4(r3.node, "blocks[" + n3 + "].node", this));
            t4[n3] = { node: i2, visible: r3.visible };
          }
          return new r2(t4);
        }
        clone() {
          const e4 = this.blocks.map(function(e5) {
            return { node: e5.node, visible: e5.visible };
          });
          return new r2(e4);
        }
        _toString(e4) {
          return this.blocks.map(function(t4) {
            return t4.node.toString(e4) + (t4.visible ? "" : ";");
          }).join("\n");
        }
        toJSON() {
          return { mathjs: tm, blocks: this.blocks };
        }
        static fromJSON(e4) {
          return new r2(e4.blocks);
        }
        _toHTML(e4) {
          return this.blocks.map(function(t4) {
            return t4.node.toHTML(e4) + (t4.visible ? "" : '<span class="math-separator">;</span>');
          }).join('<span class="math-separator"><br /></span>');
        }
        _toTex(e4) {
          return this.blocks.map(function(t4) {
            return t4.node.toTex(e4) + (t4.visible ? "" : ";");
          }).join("\\;\\;\n");
        }
      }
      return jp(r2, "name", tm), r2;
    }, { isClass: true, isNode: true }), rm = "ConditionalNode", im = de(rm, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      class n2 extends t3 {
        constructor(e4, t4, n3) {
          if (super(), !X(e4)) throw new TypeError("Parameter condition must be a Node");
          if (!X(t4)) throw new TypeError("Parameter trueExpr must be a Node");
          if (!X(n3)) throw new TypeError("Parameter falseExpr must be a Node");
          this.condition = e4, this.trueExpr = t4, this.falseExpr = n3;
        }
        get type() {
          return rm;
        }
        get isConditionalNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this.condition._compile(e4, t4), r2 = this.trueExpr._compile(e4, t4), i2 = this.falseExpr._compile(e4, t4);
          return function(e5, t5, o2) {
            return function(e6) {
              if ("number" == typeof e6 || "boolean" == typeof e6 || "string" == typeof e6) return !!e6;
              if (e6) {
                if (g(e6)) return !e6.isZero();
                if (x(e6)) return !(!e6.re && !e6.im);
                if (w(e6)) return !!e6.value;
              }
              if (null == e6) return false;
              throw new TypeError('Unsupported type of condition "' + oe(e6) + '"');
            }(n3(e5, t5, o2)) ? r2(e5, t5, o2) : i2(e5, t5, o2);
          };
        }
        forEach(e4) {
          e4(this.condition, "condition", this), e4(this.trueExpr, "trueExpr", this), e4(this.falseExpr, "falseExpr", this);
        }
        map(e4) {
          return new n2(this._ifNode(e4(this.condition, "condition", this)), this._ifNode(e4(this.trueExpr, "trueExpr", this)), this._ifNode(e4(this.falseExpr, "falseExpr", this)));
        }
        clone() {
          return new n2(this.condition, this.trueExpr, this.falseExpr);
        }
        _toString(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = Jp(this, t4, e4 && e4.implicit);
          let r2 = this.condition.toString(e4);
          const i2 = Jp(this.condition, t4, e4 && e4.implicit);
          ("all" === t4 || "OperatorNode" === this.condition.type || null !== i2 && i2 <= n3) && (r2 = "(" + r2 + ")");
          let o2 = this.trueExpr.toString(e4);
          const a2 = Jp(this.trueExpr, t4, e4 && e4.implicit);
          ("all" === t4 || "OperatorNode" === this.trueExpr.type || null !== a2 && a2 <= n3) && (o2 = "(" + o2 + ")");
          let s2 = this.falseExpr.toString(e4);
          const u2 = Jp(this.falseExpr, t4, e4 && e4.implicit);
          return ("all" === t4 || "OperatorNode" === this.falseExpr.type || null !== u2 && u2 <= n3) && (s2 = "(" + s2 + ")"), r2 + " ? " + o2 + " : " + s2;
        }
        toJSON() {
          return { mathjs: rm, condition: this.condition, trueExpr: this.trueExpr, falseExpr: this.falseExpr };
        }
        static fromJSON(e4) {
          return new n2(e4.condition, e4.trueExpr, e4.falseExpr);
        }
        _toHTML(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = Jp(this, t4, e4 && e4.implicit);
          let r2 = this.condition.toHTML(e4);
          const i2 = Jp(this.condition, t4, e4 && e4.implicit);
          ("all" === t4 || "OperatorNode" === this.condition.type || null !== i2 && i2 <= n3) && (r2 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + r2 + '<span class="math-parenthesis math-round-parenthesis">)</span>');
          let o2 = this.trueExpr.toHTML(e4);
          const a2 = Jp(this.trueExpr, t4, e4 && e4.implicit);
          ("all" === t4 || "OperatorNode" === this.trueExpr.type || null !== a2 && a2 <= n3) && (o2 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + o2 + '<span class="math-parenthesis math-round-parenthesis">)</span>');
          let s2 = this.falseExpr.toHTML(e4);
          const u2 = Jp(this.falseExpr, t4, e4 && e4.implicit);
          return ("all" === t4 || "OperatorNode" === this.falseExpr.type || null !== u2 && u2 <= n3) && (s2 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + s2 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), r2 + '<span class="math-operator math-conditional-operator">?</span>' + o2 + '<span class="math-operator math-conditional-operator">:</span>' + s2;
        }
        _toTex(e4) {
          return "\\begin{cases} {" + this.trueExpr.toTex(e4) + "}, &\\quad{\\text{if }\\;" + this.condition.toTex(e4) + "}\\\\{" + this.falseExpr.toTex(e4) + "}, &\\quad{\\text{otherwise}}\\end{cases}";
        }
      }
      return jp(n2, "name", rm), n2;
    }, { isClass: true, isNode: true });
    var om = n(144);
    const am = { Alpha: "A", alpha: "\\alpha", Beta: "B", beta: "\\beta", Gamma: "\\Gamma", gamma: "\\gamma", Delta: "\\Delta", delta: "\\delta", Epsilon: "E", epsilon: "\\epsilon", varepsilon: "\\varepsilon", Zeta: "Z", zeta: "\\zeta", Eta: "H", eta: "\\eta", Theta: "\\Theta", theta: "\\theta", vartheta: "\\vartheta", Iota: "I", iota: "\\iota", Kappa: "K", kappa: "\\kappa", varkappa: "\\varkappa", Lambda: "\\Lambda", lambda: "\\lambda", Mu: "M", mu: "\\mu", Nu: "N", nu: "\\nu", Xi: "\\Xi", xi: "\\xi", Omicron: "O", omicron: "o", Pi: "\\Pi", pi: "\\pi", varpi: "\\varpi", Rho: "P", rho: "\\rho", varrho: "\\varrho", Sigma: "\\Sigma", sigma: "\\sigma", varsigma: "\\varsigma", Tau: "T", tau: "\\tau", Upsilon: "\\Upsilon", upsilon: "\\upsilon", Phi: "\\Phi", phi: "\\phi", varphi: "\\varphi", Chi: "X", chi: "\\chi", Psi: "\\Psi", psi: "\\psi", Omega: "\\Omega", omega: "\\omega", true: "\\mathrm{True}", false: "\\mathrm{False}", i: "i", inf: "\\infty", Inf: "\\infty", infinity: "\\infty", Infinity: "\\infty", oo: "\\infty", lim: "\\lim", undefined: "\\mathbf{?}" }, sm = { transpose: "^\\top", ctranspose: "^H", factorial: "!", pow: "^", dotPow: ".^\\wedge", unaryPlus: "+", unaryMinus: "-", bitNot: "\\~", not: "\\neg", multiply: "\\cdot", divide: "\\frac", dotMultiply: ".\\cdot", dotDivide: ".:", mod: "\\mod", add: "+", subtract: "-", to: "\\rightarrow", leftShift: "<<", rightArithShift: ">>", rightLogShift: ">>>", equal: "=", unequal: "\\neq", smaller: "<", larger: ">", smallerEq: "\\leq", largerEq: "\\geq", bitAnd: "\\&", bitXor: "\\underline{|}", bitOr: "|", and: "\\wedge", xor: "\\veebar", or: "\\vee" }, um = { abs: { 1: "\\left|${args[0]}\\right|" }, add: { 2: `\\left(\${args[0]}${sm.add}\${args[1]}\\right)` }, cbrt: { 1: "\\sqrt[3]{${args[0]}}" }, ceil: { 1: "\\left\\lceil${args[0]}\\right\\rceil" }, cube: { 1: "\\left(${args[0]}\\right)^3" }, divide: { 2: "\\frac{${args[0]}}{${args[1]}}" }, dotDivide: { 2: `\\left(\${args[0]}${sm.dotDivide}\${args[1]}\\right)` }, dotMultiply: { 2: `\\left(\${args[0]}${sm.dotMultiply}\${args[1]}\\right)` }, dotPow: { 2: `\\left(\${args[0]}${sm.dotPow}\${args[1]}\\right)` }, exp: { 1: "\\exp\\left(${args[0]}\\right)" }, expm1: `\\left(e${sm.pow}{\${args[0]}}-1\\right)`, fix: { 1: "\\mathrm{${name}}\\left(${args[0]}\\right)" }, floor: { 1: "\\left\\lfloor${args[0]}\\right\\rfloor" }, fraction: { 2: "\\frac{${args[0]}}{${args[1]}}" }, gcd: "\\gcd\\left(${args}\\right)", hypot: "\\hypot\\left(${args}\\right)", log: { 1: "\\ln\\left(${args[0]}\\right)", 2: "\\log_{${args[1]}}\\left(${args[0]}\\right)" }, log10: { 1: "\\log_{10}\\left(${args[0]}\\right)" }, log1p: { 1: "\\ln\\left(${args[0]}+1\\right)", 2: "\\log_{${args[1]}}\\left(${args[0]}+1\\right)" }, log2: "\\log_{2}\\left(${args[0]}\\right)", mod: { 2: `\\left(\${args[0]}${sm.mod}\${args[1]}\\right)` }, multiply: { 2: `\\left(\${args[0]}${sm.multiply}\${args[1]}\\right)` }, norm: { 1: "\\left\\|${args[0]}\\right\\|", 2: void 0 }, nthRoot: { 2: "\\sqrt[${args[1]}]{${args[0]}}" }, nthRoots: { 2: "\\{y : y^${args[1]} = {${args[0]}}\\}" }, pow: { 2: `\\left(\${args[0]}\\right)${sm.pow}{\${args[1]}}` }, round: { 1: "\\left\\lfloor${args[0]}\\right\\rceil", 2: void 0 }, sign: { 1: "\\mathrm{${name}}\\left(${args[0]}\\right)" }, sqrt: { 1: "\\sqrt{${args[0]}}" }, square: { 1: "\\left(${args[0]}\\right)^2" }, subtract: { 2: `\\left(\${args[0]}${sm.subtract}\${args[1]}\\right)` }, unaryMinus: { 1: `${sm.unaryMinus}\\left(\${args[0]}\\right)` }, unaryPlus: { 1: `${sm.unaryPlus}\\left(\${args[0]}\\right)` }, bitAnd: { 2: `\\left(\${args[0]}${sm.bitAnd}\${args[1]}\\right)` }, bitNot: { 1: sm.bitNot + "\\left(${args[0]}\\right)" }, bitOr: { 2: `\\left(\${args[0]}${sm.bitOr}\${args[1]}\\right)` }, bitXor: { 2: `\\left(\${args[0]}${sm.bitXor}\${args[1]}\\right)` }, leftShift: { 2: `\\left(\${args[0]}${sm.leftShift}\${args[1]}\\right)` }, rightArithShift: { 2: `\\left(\${args[0]}${sm.rightArithShift}\${args[1]}\\right)` }, rightLogShift: { 2: `\\left(\${args[0]}${sm.rightLogShift}\${args[1]}\\right)` }, bellNumbers: { 1: "\\mathrm{B}_{${args[0]}}" }, catalan: { 1: "\\mathrm{C}_{${args[0]}}" }, stirlingS2: { 2: "\\mathrm{S}\\left(${args}\\right)" }, arg: { 1: "\\arg\\left(${args[0]}\\right)" }, conj: { 1: "\\left(${args[0]}\\right)^*" }, im: { 1: "\\Im\\left\\lbrace${args[0]}\\right\\rbrace" }, re: { 1: "\\Re\\left\\lbrace${args[0]}\\right\\rbrace" }, and: { 2: `\\left(\${args[0]}${sm.and}\${args[1]}\\right)` }, not: { 1: sm.not + "\\left(${args[0]}\\right)" }, or: { 2: `\\left(\${args[0]}${sm.or}\${args[1]}\\right)` }, xor: { 2: `\\left(\${args[0]}${sm.xor}\${args[1]}\\right)` }, cross: { 2: "\\left(${args[0]}\\right)\\times\\left(${args[1]}\\right)" }, ctranspose: { 1: `\\left(\${args[0]}\\right)${sm.ctranspose}` }, det: { 1: "\\det\\left(${args[0]}\\right)" }, dot: { 2: "\\left(${args[0]}\\cdot${args[1]}\\right)" }, expm: { 1: "\\exp\\left(${args[0]}\\right)" }, inv: { 1: "\\left(${args[0]}\\right)^{-1}" }, pinv: { 1: "\\left(${args[0]}\\right)^{+}" }, sqrtm: { 1: `{\${args[0]}}${sm.pow}{\\frac{1}{2}}` }, trace: { 1: "\\mathrm{tr}\\left(${args[0]}\\right)" }, transpose: { 1: `\\left(\${args[0]}\\right)${sm.transpose}` }, combinations: { 2: "\\binom{${args[0]}}{${args[1]}}" }, combinationsWithRep: { 2: "\\left(\\!\\!{\\binom{${args[0]}}{${args[1]}}}\\!\\!\\right)" }, factorial: { 1: `\\left(\${args[0]}\\right)${sm.factorial}` }, gamma: { 1: "\\Gamma\\left(${args[0]}\\right)" }, lgamma: { 1: "\\ln\\Gamma\\left(${args[0]}\\right)" }, equal: { 2: `\\left(\${args[0]}${sm.equal}\${args[1]}\\right)` }, larger: { 2: `\\left(\${args[0]}${sm.larger}\${args[1]}\\right)` }, largerEq: { 2: `\\left(\${args[0]}${sm.largerEq}\${args[1]}\\right)` }, smaller: { 2: `\\left(\${args[0]}${sm.smaller}\${args[1]}\\right)` }, smallerEq: { 2: `\\left(\${args[0]}${sm.smallerEq}\${args[1]}\\right)` }, unequal: { 2: `\\left(\${args[0]}${sm.unequal}\${args[1]}\\right)` }, erf: { 1: "erf\\left(${args[0]}\\right)" }, max: "\\max\\left(${args}\\right)", min: "\\min\\left(${args}\\right)", variance: "\\mathrm{Var}\\left(${args}\\right)", acos: { 1: "\\cos^{-1}\\left(${args[0]}\\right)" }, acosh: { 1: "\\cosh^{-1}\\left(${args[0]}\\right)" }, acot: { 1: "\\cot^{-1}\\left(${args[0]}\\right)" }, acoth: { 1: "\\coth^{-1}\\left(${args[0]}\\right)" }, acsc: { 1: "\\csc^{-1}\\left(${args[0]}\\right)" }, acsch: { 1: "\\mathrm{csch}^{-1}\\left(${args[0]}\\right)" }, asec: { 1: "\\sec^{-1}\\left(${args[0]}\\right)" }, asech: { 1: "\\mathrm{sech}^{-1}\\left(${args[0]}\\right)" }, asin: { 1: "\\sin^{-1}\\left(${args[0]}\\right)" }, asinh: { 1: "\\sinh^{-1}\\left(${args[0]}\\right)" }, atan: { 1: "\\tan^{-1}\\left(${args[0]}\\right)" }, atan2: { 2: "\\mathrm{atan2}\\left(${args}\\right)" }, atanh: { 1: "\\tanh^{-1}\\left(${args[0]}\\right)" }, cos: { 1: "\\cos\\left(${args[0]}\\right)" }, cosh: { 1: "\\cosh\\left(${args[0]}\\right)" }, cot: { 1: "\\cot\\left(${args[0]}\\right)" }, coth: { 1: "\\coth\\left(${args[0]}\\right)" }, csc: { 1: "\\csc\\left(${args[0]}\\right)" }, csch: { 1: "\\mathrm{csch}\\left(${args[0]}\\right)" }, sec: { 1: "\\sec\\left(${args[0]}\\right)" }, sech: { 1: "\\mathrm{sech}\\left(${args[0]}\\right)" }, sin: { 1: "\\sin\\left(${args[0]}\\right)" }, sinh: { 1: "\\sinh\\left(${args[0]}\\right)" }, tan: { 1: "\\tan\\left(${args[0]}\\right)" }, tanh: { 1: "\\tanh\\left(${args[0]}\\right)" }, to: { 2: `\\left(\${args[0]}${sm.to}\${args[1]}\\right)` }, numeric: function(e3, t3) {
      return e3.args[0].toTex();
    }, number: { 0: "0", 1: "\\left(${args[0]}\\right)", 2: "\\left(\\left(${args[0]}\\right)${args[1]}\\right)" }, string: { 0: '\\mathtt{""}', 1: "\\mathrm{string}\\left(${args[0]}\\right)" }, bignumber: { 0: "0", 1: "\\left(${args[0]}\\right)" }, bigint: { 0: "0", 1: "\\left(${args[0]}\\right)" }, complex: { 0: "0", 1: "\\left(${args[0]}\\right)", 2: `\\left(\\left(\${args[0]}\\right)+${am.i}\\cdot\\left(\${args[1]}\\right)\\right)` }, matrix: { 0: "\\begin{bmatrix}\\end{bmatrix}", 1: "\\left(${args[0]}\\right)", 2: "\\left(${args[0]}\\right)" }, sparse: { 0: "\\begin{bsparse}\\end{bsparse}", 1: "\\left(${args[0]}\\right)" }, unit: { 1: "\\left(${args[0]}\\right)", 2: "\\left(\\left(${args[0]}\\right)${args[1]}\\right)" } }, cm = { deg: "^\\circ" };
    function lm(e3) {
      return om(e3, { preserveFormatting: true });
    }
    function fm(e3, t3) {
      return (t3 = void 0 !== t3 && t3) ? me(cm, e3) ? cm[e3] : "\\mathrm{" + lm(e3) + "}" : me(am, e3) ? am[e3] : lm(e3);
    }
    const pm = "ConstantNode", mm = de(pm, ["Node", "isBounded"], (e3) => {
      let { Node: t3, isBounded: n2 } = e3;
      class r2 extends t3 {
        constructor(e4) {
          super(), this.value = e4;
        }
        get type() {
          return pm;
        }
        get isConstantNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this.value;
          return function() {
            return n3;
          };
        }
        forEach(e4) {
        }
        map(e4) {
          return this.clone();
        }
        clone() {
          return new r2(this.value);
        }
        _toString(e4) {
          return pr(this.value, e4);
        }
        _toHTML(e4) {
          const t4 = this._toString(e4);
          switch (oe(this.value)) {
            case "number":
            case "bigint":
            case "BigNumber":
            case "Fraction":
              return '<span class="math-number">' + t4 + "</span>";
            case "string":
              return '<span class="math-string">' + t4 + "</span>";
            case "boolean":
              return '<span class="math-boolean">' + t4 + "</span>";
            case "null":
              return '<span class="math-null-symbol">' + t4 + "</span>";
            case "undefined":
              return '<span class="math-undefined">' + t4 + "</span>";
            default:
              return '<span class="math-symbol">' + t4 + "</span>";
          }
        }
        toJSON() {
          return { mathjs: pm, value: this.value };
        }
        static fromJSON(e4) {
          return new r2(e4.value);
        }
        _toTex(e4) {
          const t4 = this._toString(e4);
          switch (oe(this.value)) {
            case "string":
              return "\\mathtt{" + lm(t4) + "}";
            case "number":
            case "BigNumber": {
              if (!n2(this.value)) return this.value.valueOf() < 0 ? "-\\infty" : "\\infty";
              const e5 = t4.toLowerCase().indexOf("e");
              return -1 !== e5 ? t4.substring(0, e5) + "\\cdot10^{" + t4.substring(e5 + 1) + "}" : t4;
            }
            case "bigint":
              return t4.toString();
            case "Fraction":
              return this.value.toLatex();
            default:
              return t4;
          }
        }
      }
      return jp(r2, "name", pm), r2;
    }, { isClass: true, isNode: true }), dm = "FunctionAssignmentNode", hm = de(dm, ["typed", "Node"], (e3) => {
      let { typed: t3, Node: n2 } = e3;
      function r2(e4, t4, n3) {
        const r3 = Jp(e4, t4, n3), i3 = Jp(e4.expr, t4, n3);
        return "all" === t4 || null !== i3 && i3 <= r3;
      }
      class i2 extends n2 {
        constructor(e4, t4, n3) {
          if (super(), "string" != typeof e4) throw new TypeError('String expected for parameter "name"');
          if (!Array.isArray(t4)) throw new TypeError('Array containing strings or objects expected for parameter "params"');
          if (!X(n3)) throw new TypeError('Node expected for parameter "expr"');
          if (Rp.has(e4)) throw new Error('Illegal function name, "' + e4 + '" is a reserved keyword');
          const r3 = /* @__PURE__ */ new Set();
          for (const e5 of t4) {
            const t5 = "string" == typeof e5 ? e5 : e5.name;
            if (r3.has(t5)) throw new Error(`Duplicate parameter name "${t5}"`);
            r3.add(t5);
          }
          this.name = e4, this.params = t4.map(function(e5) {
            return e5 && e5.name || e5;
          }), this.types = t4.map(function(e5) {
            return e5 && e5.type || "any";
          }), this.expr = n3;
        }
        get type() {
          return dm;
        }
        get isFunctionAssignmentNode() {
          return true;
        }
        _compile(e4, n3) {
          const r3 = Object.create(n3);
          kr(this.params, function(e5) {
            r3[e5] = true;
          });
          const i3 = this.expr, o2 = i3._compile(e4, r3), a2 = this.name, s2 = this.params, u2 = Ur(this.types, ","), c2 = a2 + "(" + Ur(this.params, ", ") + ")";
          return function(e5, n4, r4) {
            const l2 = {};
            l2[u2] = function() {
              const t4 = Object.create(n4);
              for (let e6 = 0; e6 < s2.length; e6++) t4[s2[e6]] = arguments[e6];
              return o2(e5, t4, r4);
            };
            const f2 = t3(a2, l2);
            return f2.syntax = c2, f2.expr = i3.toString(), e5.set(a2, f2), f2;
          };
        }
        forEach(e4) {
          e4(this.expr, "expr", this);
        }
        map(e4) {
          const t4 = this._ifNode(e4(this.expr, "expr", this));
          return new i2(this.name, this.params.slice(0), t4);
        }
        clone() {
          return new i2(this.name, this.params.slice(0), this.expr);
        }
        _toString(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep";
          let n3 = this.expr.toString(e4);
          return r2(this, t4, e4 && e4.implicit) && (n3 = "(" + n3 + ")"), this.name + "(" + this.params.join(", ") + ") = " + n3;
        }
        toJSON() {
          const e4 = this.types;
          return { mathjs: dm, name: this.name, params: this.params.map(function(t4, n3) {
            return { name: t4, type: e4[n3] };
          }), expr: this.expr };
        }
        static fromJSON(e4) {
          return new i2(e4.name, e4.params, e4.expr);
        }
        _toHTML(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = [];
          for (let e5 = 0; e5 < this.params.length; e5++) n3.push('<span class="math-symbol math-parameter">' + hr(this.params[e5]) + "</span>");
          let i3 = this.expr.toHTML(e4);
          return r2(this, t4, e4 && e4.implicit) && (i3 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + i3 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), '<span class="math-function">' + hr(this.name) + '</span><span class="math-parenthesis math-round-parenthesis">(</span>' + n3.join('<span class="math-separator">,</span>') + '<span class="math-parenthesis math-round-parenthesis">)</span><span class="math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator">=</span>' + i3;
        }
        _toTex(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep";
          let n3 = this.expr.toTex(e4);
          return r2(this, t4, e4 && e4.implicit) && (n3 = `\\left(${n3}\\right)`), "\\mathrm{" + this.name + "}\\left(" + this.params.map(fm).join(",") + "\\right)=" + n3;
        }
      }
      return jp(i2, "name", dm), i2;
    }, { isClass: true, isNode: true }), gm = "IndexNode", ym = de(gm, ["Node", "size"], (e3) => {
      let { Node: t3, size: n2 } = e3;
      class r2 extends t3 {
        constructor(e4, t4) {
          if (super(), this.dimensions = e4, this.dotNotation = t4 || false, !Array.isArray(e4) || !e4.every(X)) throw new TypeError('Array containing Nodes expected for parameter "dimensions"');
          if (this.dotNotation && !this.isObjectProperty()) throw new Error("dotNotation only applicable for object properties");
        }
        get type() {
          return gm;
        }
        get isIndexNode() {
          return true;
        }
        _compile(e4, t4) {
          const r3 = qr(this.dimensions, function(r4, i2) {
            if (r4.filter((e5) => e5.isSymbolNode && "end" === e5.name).length > 0) {
              const o3 = Object.create(t4);
              o3.end = true;
              const a2 = r4._compile(e4, o3);
              return function(e5, t5, r5) {
                if (!E(r5) && !N(r5) && !v(r5)) throw new TypeError('Cannot resolve "end": context must be a Matrix, Array, or string but is ' + oe(r5));
                const o4 = n2(r5), s2 = Object.create(t5);
                return s2.end = o4[i2], a2(e5, s2, r5);
              };
            }
            return r4._compile(e4, t4);
          }), o2 = i(e4, "index");
          return function(e5, t5, n3) {
            const i2 = qr(r3, function(r4) {
              return r4(e5, t5, n3);
            });
            return o2(...i2);
          };
        }
        forEach(e4) {
          for (let t4 = 0; t4 < this.dimensions.length; t4++) e4(this.dimensions[t4], "dimensions[" + t4 + "]", this);
        }
        map(e4) {
          const t4 = [];
          for (let n3 = 0; n3 < this.dimensions.length; n3++) t4[n3] = this._ifNode(e4(this.dimensions[n3], "dimensions[" + n3 + "]", this));
          return new r2(t4, this.dotNotation);
        }
        clone() {
          return new r2(this.dimensions.slice(0), this.dotNotation);
        }
        isObjectProperty() {
          return 1 === this.dimensions.length && Z(this.dimensions[0]) && "string" == typeof this.dimensions[0].value;
        }
        getObjectProperty() {
          return this.isObjectProperty() ? this.dimensions[0].value : null;
        }
        _toString(e4) {
          return this.dotNotation ? "." + this.getObjectProperty() : "[" + this.dimensions.join(", ") + "]";
        }
        toJSON() {
          return { mathjs: gm, dimensions: this.dimensions, dotNotation: this.dotNotation };
        }
        static fromJSON(e4) {
          return new r2(e4.dimensions, e4.dotNotation);
        }
        _toHTML(e4) {
          const t4 = [];
          for (let e5 = 0; e5 < this.dimensions.length; e5++) t4[e5] = this.dimensions[e5].toHTML();
          return this.dotNotation ? '<span class="math-operator math-accessor-operator">.</span><span class="math-symbol math-property">' + hr(this.getObjectProperty()) + "</span>" : '<span class="math-parenthesis math-square-parenthesis">[</span>' + t4.join('<span class="math-separator">,</span>') + '<span class="math-parenthesis math-square-parenthesis">]</span>';
        }
        _toTex(e4) {
          const t4 = this.dimensions.map(function(t5) {
            return t5.toTex(e4);
          });
          return this.dotNotation ? "." + this.getObjectProperty() : "_{" + t4.join(",") + "}";
        }
      }
      return jp(r2, "name", gm), r2;
    }, { isClass: true, isNode: true }), xm = "ObjectNode", bm = de(xm, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      class n2 extends t3 {
        constructor(e4) {
          if (super(), this.properties = e4 || {}, e4 && ("object" != typeof e4 || !Object.keys(e4).every(function(t4) {
            return X(e4[t4]);
          }))) throw new TypeError("Object containing Nodes expected");
        }
        get type() {
          return xm;
        }
        get isObjectNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = {};
          for (const r2 in this.properties) if (me(this.properties, r2)) {
            const o2 = mr(r2), a2 = JSON.parse(o2), s2 = i(this.properties, r2);
            n3[a2] = s2._compile(e4, t4);
          }
          return function(e5, t5, r2) {
            const i2 = {};
            for (const o2 in n3) me(n3, o2) && (i2[o2] = n3[o2](e5, t5, r2));
            return i2;
          };
        }
        forEach(e4) {
          for (const t4 in this.properties) me(this.properties, t4) && e4(this.properties[t4], "properties[" + mr(t4) + "]", this);
        }
        map(e4) {
          const t4 = {};
          for (const n3 in this.properties) me(this.properties, n3) && (t4[n3] = this._ifNode(e4(this.properties[n3], "properties[" + mr(n3) + "]", this)));
          return new n2(t4);
        }
        clone() {
          const e4 = {};
          for (const t4 in this.properties) me(this.properties, t4) && (e4[t4] = this.properties[t4]);
          return new n2(e4);
        }
        _toString(e4) {
          const t4 = [];
          for (const n3 in this.properties) me(this.properties, n3) && t4.push(mr(n3) + ": " + this.properties[n3].toString(e4));
          return "{" + t4.join(", ") + "}";
        }
        toJSON() {
          return { mathjs: xm, properties: this.properties };
        }
        static fromJSON(e4) {
          return new n2(e4.properties);
        }
        _toHTML(e4) {
          const t4 = [];
          for (const n3 in this.properties) me(this.properties, n3) && t4.push('<span class="math-symbol math-property">' + hr(n3) + '</span><span class="math-operator math-assignment-operator math-property-assignment-operator math-binary-operator">:</span>' + this.properties[n3].toHTML(e4));
          return '<span class="math-parenthesis math-curly-parenthesis">{</span>' + t4.join('<span class="math-separator">,</span>') + '<span class="math-parenthesis math-curly-parenthesis">}</span>';
        }
        _toTex(e4) {
          const t4 = [];
          for (const n3 in this.properties) me(this.properties, n3) && t4.push("\\mathbf{" + n3 + ":} & " + this.properties[n3].toTex(e4) + "\\\\");
          return "\\left\\{\\begin{array}{ll}" + t4.join("\n") + "\\end{array}\\right\\}";
        }
      }
      return jp(n2, "name", xm), n2;
    }, { isClass: true, isNode: true });
    function wm(e3, t3) {
      return new f(e3, new l(t3), new Set(Object.keys(t3)));
    }
    const vm = "OperatorNode", Nm = de(vm, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      function n2(e4, t4) {
        let r3 = e4;
        if ("auto" === t4) for (; ee(r3); ) r3 = r3.content;
        return !!Z(r3) || !!K(r3) && n2(r3.args[0], t4);
      }
      function r2(e4, t4, r3, i2, o3) {
        const a2 = Jp(e4, t4, r3), s2 = Xp(e4, t4);
        if ("all" === t4 || i2.length > 2 && "OperatorNode:add" !== e4.getIdentifier() && "OperatorNode:multiply" !== e4.getIdentifier()) return i2.map(function(e5) {
          switch (e5.getContent().type) {
            case "ArrayNode":
            case "ConstantNode":
            case "SymbolNode":
            case "ParenthesisNode":
              return false;
            default:
              return true;
          }
        });
        let u2;
        switch (i2.length) {
          case 0:
            u2 = [];
            break;
          case 1:
            {
              const n3 = Jp(i2[0], t4, r3, e4);
              if (o3 && null !== n3) {
                let r4, o4;
                if ("keep" === t4 ? (r4 = i2[0].getIdentifier(), o4 = e4.getIdentifier()) : (r4 = i2[0].getContent().getIdentifier(), o4 = e4.getContent().getIdentifier()), false === Wp[a2][o4].latexLeftParens) {
                  u2 = [false];
                  break;
                }
                if (false === Wp[n3][r4].latexParens) {
                  u2 = [false];
                  break;
                }
              }
              if (null === n3) {
                u2 = [false];
                break;
              }
              if (n3 <= a2) {
                u2 = [true];
                break;
              }
              u2 = [false];
            }
            break;
          case 2:
            {
              let n3;
              const c2 = Jp(i2[0], t4, r3, e4), l2 = Qp(e4, i2[0], t4);
              let f2;
              n3 = null !== c2 && (c2 === a2 && "right" === s2 && !l2 || c2 < a2);
              const p2 = Jp(i2[1], t4, r3, e4), m2 = Qp(e4, i2[1], t4);
              if (f2 = null !== p2 && (p2 === a2 && "left" === s2 && !m2 || p2 < a2), o3) {
                let r4, i3, o4;
                "keep" === t4 ? (r4 = e4.getIdentifier(), i3 = e4.args[0].getIdentifier(), o4 = e4.args[1].getIdentifier()) : (r4 = e4.getContent().getIdentifier(), i3 = e4.args[0].getContent().getIdentifier(), o4 = e4.args[1].getContent().getIdentifier()), null !== c2 && (false === Wp[a2][r4].latexLeftParens && (n3 = false), false === Wp[c2][i3].latexParens && (n3 = false)), null !== p2 && (false === Wp[a2][r4].latexRightParens && (f2 = false), false === Wp[p2][o4].latexParens && (f2 = false));
              }
              u2 = [n3, f2];
            }
            break;
          default:
            "OperatorNode:add" !== e4.getIdentifier() && "OperatorNode:multiply" !== e4.getIdentifier() || (u2 = i2.map(function(n3) {
              const i3 = Jp(n3, t4, r3, e4), o4 = Qp(e4, n3, t4), u3 = Xp(n3, t4);
              return null !== i3 && (a2 === i3 && s2 === u3 && !o4 || i3 < a2);
            }));
        }
        if (i2.length >= 2 && "OperatorNode:multiply" === e4.getIdentifier() && e4.implicit && "all" !== t4 && "hide" === r3) for (let e5 = 1; e5 < u2.length; ++e5) !n2(i2[e5], t4) || u2[e5 - 1] || "keep" === t4 && ee(i2[e5 - 1]) || (u2[e5] = true);
        return u2;
      }
      class o2 extends t3 {
        constructor(e4, t4, n3, r3, i2) {
          if (super(), "string" != typeof e4) throw new TypeError('string expected for parameter "op"');
          if ("string" != typeof t4) throw new TypeError('string expected for parameter "fn"');
          if (!Array.isArray(n3) || !n3.every(X)) throw new TypeError('Array containing Nodes expected for parameter "args"');
          this.implicit = true === r3, this.isPercentage = true === i2, this.op = e4, this.fn = t4, this.args = n3 || [];
        }
        get type() {
          return vm;
        }
        get isOperatorNode() {
          return true;
        }
        _compile(e4, t4) {
          if ("string" != typeof this.fn || !u(e4, this.fn)) throw e4[this.fn] ? new Error('No access to function "' + this.fn + '"') : new Error("Function " + this.fn + ' missing in provided namespace "math"');
          const n3 = i(e4, this.fn), r3 = qr(this.args, function(n4) {
            return n4._compile(e4, t4);
          });
          if ("function" == typeof n3 && true === n3.rawArgs) {
            const t5 = this.args;
            return function(r4, i2, o3) {
              return n3(t5, e4, wm(r4, i2));
            };
          }
          if (1 === r3.length) {
            const e5 = r3[0];
            return function(t5, r4, i2) {
              return n3(e5(t5, r4, i2));
            };
          }
          if (2 === r3.length) {
            const e5 = r3[0], t5 = r3[1];
            return function(r4, i2, o3) {
              return n3(e5(r4, i2, o3), t5(r4, i2, o3));
            };
          }
          return function(e5, t5, i2) {
            return n3.apply(null, qr(r3, function(n4) {
              return n4(e5, t5, i2);
            }));
          };
        }
        forEach(e4) {
          for (let t4 = 0; t4 < this.args.length; t4++) e4(this.args[t4], "args[" + t4 + "]", this);
        }
        map(e4) {
          const t4 = [];
          for (let n3 = 0; n3 < this.args.length; n3++) t4[n3] = this._ifNode(e4(this.args[n3], "args[" + n3 + "]", this));
          return new o2(this.op, this.fn, t4, this.implicit, this.isPercentage);
        }
        clone() {
          return new o2(this.op, this.fn, this.args.slice(0), this.implicit, this.isPercentage);
        }
        isUnary() {
          return 1 === this.args.length;
        }
        isBinary() {
          return 2 === this.args.length;
        }
        _toString(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = e4 && e4.implicit ? e4.implicit : "hide", i2 = this.args, o3 = r2(this, t4, n3, i2, false);
          if (1 === i2.length) {
            const n4 = Xp(this, t4);
            let r3 = i2[0].toString(e4);
            o3[0] && (r3 = "(" + r3 + ")");
            const a2 = /[a-zA-Z]+/.test(this.op);
            return "right" === n4 ? this.op + (a2 ? " " : "") + r3 : "left" === n4 ? r3 + (a2 ? " " : "") + this.op : r3 + this.op;
          }
          if (2 === i2.length) {
            let t5 = i2[0].toString(e4), r3 = i2[1].toString(e4);
            return o3[0] && (t5 = "(" + t5 + ")"), o3[1] && (r3 = "(" + r3 + ")"), this.implicit && "OperatorNode:multiply" === this.getIdentifier() && "hide" === n3 ? t5 + " " + r3 : t5 + " " + this.op + " " + r3;
          }
          if (i2.length > 2 && ("OperatorNode:add" === this.getIdentifier() || "OperatorNode:multiply" === this.getIdentifier())) {
            const t5 = i2.map(function(t6, n4) {
              return t6 = t6.toString(e4), o3[n4] && (t6 = "(" + t6 + ")"), t6;
            });
            return this.implicit && "OperatorNode:multiply" === this.getIdentifier() && "hide" === n3 ? t5.join(" ") : t5.join(" " + this.op + " ");
          }
          return this.fn + "(" + this.args.join(", ") + ")";
        }
        toJSON() {
          return { mathjs: vm, op: this.op, fn: this.fn, args: this.args, implicit: this.implicit, isPercentage: this.isPercentage };
        }
        static fromJSON(e4) {
          return new o2(e4.op, e4.fn, e4.args, e4.implicit, e4.isPercentage);
        }
        _toHTML(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = e4 && e4.implicit ? e4.implicit : "hide", i2 = this.args, o3 = r2(this, t4, n3, i2, false);
          if (1 === i2.length) {
            const n4 = Xp(this, t4);
            let r3 = i2[0].toHTML(e4);
            return o3[0] && (r3 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + r3 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), "right" === n4 ? '<span class="math-operator math-unary-operator math-lefthand-unary-operator">' + hr(this.op) + "</span>" + r3 : r3 + '<span class="math-operator math-unary-operator math-righthand-unary-operator">' + hr(this.op) + "</span>";
          }
          if (2 === i2.length) {
            let t5 = i2[0].toHTML(e4), r3 = i2[1].toHTML(e4);
            return o3[0] && (t5 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + t5 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), o3[1] && (r3 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + r3 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), this.implicit && "OperatorNode:multiply" === this.getIdentifier() && "hide" === n3 ? t5 + '<span class="math-operator math-binary-operator math-implicit-binary-operator"></span>' + r3 : t5 + '<span class="math-operator math-binary-operator math-explicit-binary-operator">' + hr(this.op) + "</span>" + r3;
          }
          {
            const t5 = i2.map(function(t6, n4) {
              return t6 = t6.toHTML(e4), o3[n4] && (t6 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + t6 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), t6;
            });
            return i2.length > 2 && ("OperatorNode:add" === this.getIdentifier() || "OperatorNode:multiply" === this.getIdentifier()) ? this.implicit && "OperatorNode:multiply" === this.getIdentifier() && "hide" === n3 ? t5.join('<span class="math-operator math-binary-operator math-implicit-binary-operator"></span>') : t5.join('<span class="math-operator math-binary-operator math-explicit-binary-operator">' + hr(this.op) + "</span>") : '<span class="math-function">' + hr(this.fn) + '</span><span class="math-paranthesis math-round-parenthesis">(</span>' + t5.join('<span class="math-separator">,</span>') + '<span class="math-paranthesis math-round-parenthesis">)</span>';
          }
        }
        _toTex(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = e4 && e4.implicit ? e4.implicit : "hide", i2 = this.args, o3 = r2(this, t4, n3, i2, true);
          let a2 = sm[this.fn];
          if (a2 = void 0 === a2 ? this.op : a2, 1 === i2.length) {
            const n4 = Xp(this, t4);
            let r3 = i2[0].toTex(e4);
            return o3[0] && (r3 = `\\left(${r3}\\right)`), "right" === n4 ? a2 + r3 : r3 + a2;
          }
          if (2 === i2.length) {
            const r3 = i2[0];
            let s2 = r3.toTex(e4);
            o3[0] && (s2 = `\\left(${s2}\\right)`);
            let u2, c2 = i2[1].toTex(e4);
            switch (o3[1] && (c2 = `\\left(${c2}\\right)`), u2 = "keep" === t4 ? r3.getIdentifier() : r3.getContent().getIdentifier(), this.getIdentifier()) {
              case "OperatorNode:divide":
                return a2 + "{" + s2 + "}{" + c2 + "}";
              case "OperatorNode:pow":
                switch (s2 = "{" + s2 + "}", c2 = "{" + c2 + "}", u2) {
                  case "ConditionalNode":
                  case "OperatorNode:divide":
                    s2 = `\\left(${s2}\\right)`;
                }
                break;
              case "OperatorNode:multiply":
                if (this.implicit && "hide" === n3) return s2 + "~" + c2;
            }
            return s2 + a2 + c2;
          }
          if (i2.length > 2 && ("OperatorNode:add" === this.getIdentifier() || "OperatorNode:multiply" === this.getIdentifier())) {
            const t5 = i2.map(function(t6, n4) {
              return t6 = t6.toTex(e4), o3[n4] && (t6 = `\\left(${t6}\\right)`), t6;
            });
            return "OperatorNode:multiply" === this.getIdentifier() && this.implicit && "hide" === n3 ? t5.join("~") : t5.join(a2);
          }
          return "\\mathrm{" + this.fn + "}\\left(" + i2.map(function(t5) {
            return t5.toTex(e4);
          }).join(",") + "\\right)";
        }
        getIdentifier() {
          return this.type + ":" + this.fn;
        }
      }
      return jp(o2, "name", vm), o2;
    }, { isClass: true, isNode: true }), Em = "ParenthesisNode", Am = de(Em, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      class n2 extends t3 {
        constructor(e4) {
          if (super(), !X(e4)) throw new TypeError('Node expected for parameter "content"');
          this.content = e4;
        }
        get type() {
          return Em;
        }
        get isParenthesisNode() {
          return true;
        }
        _compile(e4, t4) {
          return this.content._compile(e4, t4);
        }
        getContent() {
          return this.content.getContent();
        }
        forEach(e4) {
          e4(this.content, "content", this);
        }
        map(e4) {
          const t4 = e4(this.content, "content", this);
          return new n2(t4);
        }
        clone() {
          return new n2(this.content);
        }
        _toString(e4) {
          return !e4 || e4 && !e4.parenthesis || e4 && "keep" === e4.parenthesis ? "(" + this.content.toString(e4) + ")" : this.content.toString(e4);
        }
        toJSON() {
          return { mathjs: Em, content: this.content };
        }
        static fromJSON(e4) {
          return new n2(e4.content);
        }
        _toHTML(e4) {
          return !e4 || e4 && !e4.parenthesis || e4 && "keep" === e4.parenthesis ? '<span class="math-parenthesis math-round-parenthesis">(</span>' + this.content.toHTML(e4) + '<span class="math-parenthesis math-round-parenthesis">)</span>' : this.content.toHTML(e4);
        }
        _toTex(e4) {
          return !e4 || e4 && !e4.parenthesis || e4 && "keep" === e4.parenthesis ? `\\left(${this.content.toTex(e4)}\\right)` : this.content.toTex(e4);
        }
      }
      return jp(n2, "name", Em), n2;
    }, { isClass: true, isNode: true }), Sm = "RangeNode", Mm = de(Sm, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      function n2(e4, t4, n3) {
        const r3 = Jp(e4, t4, n3), i2 = {}, o2 = Jp(e4.start, t4, n3);
        if (i2.start = null !== o2 && o2 <= r3 || "all" === t4, e4.step) {
          const o3 = Jp(e4.step, t4, n3);
          i2.step = null !== o3 && o3 <= r3 || "all" === t4;
        }
        const a2 = Jp(e4.end, t4, n3);
        return i2.end = null !== a2 && a2 <= r3 || "all" === t4, i2;
      }
      class r2 extends t3 {
        constructor(e4, t4, n3) {
          if (super(), !X(e4)) throw new TypeError("Node expected");
          if (!X(t4)) throw new TypeError("Node expected");
          if (n3 && !X(n3)) throw new TypeError("Node expected");
          if (arguments.length > 3) throw new Error("Too many arguments");
          this.start = e4, this.end = t4, this.step = n3 || null;
        }
        get type() {
          return Sm;
        }
        get isRangeNode() {
          return true;
        }
        needsEnd() {
          return this.filter(function(e4) {
            return re(e4) && "end" === e4.name;
          }).length > 0;
        }
        _compile(e4, t4) {
          const n3 = e4.range, r3 = this.start._compile(e4, t4), i2 = this.end._compile(e4, t4);
          if (this.step) {
            const o2 = this.step._compile(e4, t4);
            return function(e5, t5, a2) {
              return n3(r3(e5, t5, a2), i2(e5, t5, a2), o2(e5, t5, a2));
            };
          }
          return function(e5, t5, o2) {
            return n3(r3(e5, t5, o2), i2(e5, t5, o2));
          };
        }
        forEach(e4) {
          e4(this.start, "start", this), e4(this.end, "end", this), this.step && e4(this.step, "step", this);
        }
        map(e4) {
          return new r2(this._ifNode(e4(this.start, "start", this)), this._ifNode(e4(this.end, "end", this)), this.step && this._ifNode(e4(this.step, "step", this)));
        }
        clone() {
          return new r2(this.start, this.end, this.step && this.step);
        }
        _toString(e4) {
          const t4 = n2(this, e4 && e4.parenthesis ? e4.parenthesis : "keep", e4 && e4.implicit);
          let r3, i2 = this.start.toString(e4);
          if (t4.start && (i2 = "(" + i2 + ")"), r3 = i2, this.step) {
            let n3 = this.step.toString(e4);
            t4.step && (n3 = "(" + n3 + ")"), r3 += ":" + n3;
          }
          let o2 = this.end.toString(e4);
          return t4.end && (o2 = "(" + o2 + ")"), r3 += ":" + o2, r3;
        }
        toJSON() {
          return { mathjs: Sm, start: this.start, end: this.end, step: this.step };
        }
        static fromJSON(e4) {
          return new r2(e4.start, e4.end, e4.step);
        }
        _toHTML(e4) {
          const t4 = n2(this, e4 && e4.parenthesis ? e4.parenthesis : "keep", e4 && e4.implicit);
          let r3, i2 = this.start.toHTML(e4);
          if (t4.start && (i2 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + i2 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), r3 = i2, this.step) {
            let n3 = this.step.toHTML(e4);
            t4.step && (n3 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + n3 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), r3 += '<span class="math-operator math-range-operator">:</span>' + n3;
          }
          let o2 = this.end.toHTML(e4);
          return t4.end && (o2 = '<span class="math-parenthesis math-round-parenthesis">(</span>' + o2 + '<span class="math-parenthesis math-round-parenthesis">)</span>'), r3 += '<span class="math-operator math-range-operator">:</span>' + o2, r3;
        }
        _toTex(e4) {
          const t4 = n2(this, e4 && e4.parenthesis ? e4.parenthesis : "keep", e4 && e4.implicit);
          let r3 = this.start.toTex(e4);
          if (t4.start && (r3 = `\\left(${r3}\\right)`), this.step) {
            let n3 = this.step.toTex(e4);
            t4.step && (n3 = `\\left(${n3}\\right)`), r3 += ":" + n3;
          }
          let i2 = this.end.toTex(e4);
          return t4.end && (i2 = `\\left(${i2}\\right)`), r3 += ":" + i2, r3;
        }
      }
      return jp(r2, "name", Sm), r2;
    }, { isClass: true, isNode: true }), Cm = "RelationalNode", Tm = de(Cm, ["Node"], (e3) => {
      let { Node: t3 } = e3;
      const n2 = { equal: "==", unequal: "!=", smaller: "<", larger: ">", smallerEq: "<=", largerEq: ">=" };
      class r2 extends t3 {
        constructor(e4, t4) {
          if (super(), !Array.isArray(e4)) throw new TypeError("Parameter conditionals must be an array");
          if (!Array.isArray(t4)) throw new TypeError("Parameter params must be an array");
          if (e4.length !== t4.length - 1) throw new TypeError("Parameter params must contain exactly one more element than parameter conditionals");
          this.conditionals = e4, this.params = t4;
        }
        get type() {
          return Cm;
        }
        get isRelationalNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this, r3 = this.params.map((n4) => n4._compile(e4, t4));
          return function(t5, o2, a2) {
            let s2, u2 = r3[0](t5, o2, a2);
            for (let c2 = 0; c2 < n3.conditionals.length; c2++) if (s2 = u2, u2 = r3[c2 + 1](t5, o2, a2), !i(e4, n3.conditionals[c2])(s2, u2)) return false;
            return true;
          };
        }
        forEach(e4) {
          this.params.forEach((t4, n3) => e4(t4, "params[" + n3 + "]", this), this);
        }
        map(e4) {
          return new r2(this.conditionals.slice(), this.params.map((t4, n3) => this._ifNode(e4(t4, "params[" + n3 + "]", this)), this));
        }
        clone() {
          return new r2(this.conditionals, this.params);
        }
        _toString(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", r3 = Jp(this, t4, e4 && e4.implicit), i2 = this.params.map(function(n3, i3) {
            const o3 = Jp(n3, t4, e4 && e4.implicit);
            return "all" === t4 || null !== o3 && o3 <= r3 ? "(" + n3.toString(e4) + ")" : n3.toString(e4);
          });
          let o2 = i2[0];
          for (let e5 = 0; e5 < this.conditionals.length; e5++) o2 += " " + n2[this.conditionals[e5]], o2 += " " + i2[e5 + 1];
          return o2;
        }
        toJSON() {
          return { mathjs: Cm, conditionals: this.conditionals, params: this.params };
        }
        static fromJSON(e4) {
          return new r2(e4.conditionals, e4.params);
        }
        _toHTML(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", r3 = Jp(this, t4, e4 && e4.implicit), i2 = this.params.map(function(n3, i3) {
            const o3 = Jp(n3, t4, e4 && e4.implicit);
            return "all" === t4 || null !== o3 && o3 <= r3 ? '<span class="math-parenthesis math-round-parenthesis">(</span>' + n3.toHTML(e4) + '<span class="math-parenthesis math-round-parenthesis">)</span>' : n3.toHTML(e4);
          });
          let o2 = i2[0];
          for (let e5 = 0; e5 < this.conditionals.length; e5++) o2 += '<span class="math-operator math-binary-operator math-explicit-binary-operator">' + hr(n2[this.conditionals[e5]]) + "</span>" + i2[e5 + 1];
          return o2;
        }
        _toTex(e4) {
          const t4 = e4 && e4.parenthesis ? e4.parenthesis : "keep", n3 = Jp(this, t4, e4 && e4.implicit), r3 = this.params.map(function(r4, i3) {
            const o2 = Jp(r4, t4, e4 && e4.implicit);
            return "all" === t4 || null !== o2 && o2 <= n3 ? "\\left(" + r4.toTex(e4) + "\right)" : r4.toTex(e4);
          });
          let i2 = r3[0];
          for (let e5 = 0; e5 < this.conditionals.length; e5++) i2 += sm[this.conditionals[e5]] + r3[e5 + 1];
          return i2;
        }
      }
      return jp(r2, "name", Cm), r2;
    }, { isClass: true, isNode: true }), Bm = de("SymbolNode", ["math", "?Unit", "Node"], (e3) => {
      let { math: t3, Unit: n2, Node: r2 } = e3;
      function o2(e4) {
        return !!n2 && n2.isValuelessUnit(e4);
      }
      class a2 extends r2 {
        constructor(e4) {
          if (super(), "string" != typeof e4) throw new TypeError('String expected for parameter "name"');
          this.name = e4;
        }
        get type() {
          return "SymbolNode";
        }
        get isSymbolNode() {
          return true;
        }
        _compile(e4, t4) {
          const r3 = this.name;
          if (true === t4[r3]) return function(e5, t5, n3) {
            return i(t5, r3);
          };
          if (r3 in e4) return function(t5, n3, o3) {
            return t5.has(r3) ? t5.get(r3) : i(e4, r3);
          };
          {
            const e5 = o2(r3);
            return function(t5, i2, o3) {
              return t5.has(r3) ? t5.get(r3) : e5 ? new n2(null, r3) : a2.onUndefinedSymbol(r3);
            };
          }
        }
        forEach(e4) {
        }
        map(e4) {
          return this.clone();
        }
        static onUndefinedSymbol(e4) {
          throw new Error("Undefined symbol " + e4);
        }
        clone() {
          return new a2(this.name);
        }
        _toString(e4) {
          return this.name;
        }
        _toHTML(e4) {
          const t4 = hr(this.name);
          return "true" === t4 || "false" === t4 ? '<span class="math-symbol math-boolean">' + t4 + "</span>" : "i" === t4 ? '<span class="math-symbol math-imaginary-symbol">' + t4 + "</span>" : "Infinity" === t4 ? '<span class="math-symbol math-infinity-symbol">' + t4 + "</span>" : "NaN" === t4 ? '<span class="math-symbol math-nan-symbol">' + t4 + "</span>" : "null" === t4 ? '<span class="math-symbol math-null-symbol">' + t4 + "</span>" : "undefined" === t4 ? '<span class="math-symbol math-undefined-symbol">' + t4 + "</span>" : '<span class="math-symbol">' + t4 + "</span>";
        }
        toJSON() {
          return { mathjs: "SymbolNode", name: this.name };
        }
        static fromJSON(e4) {
          return new a2(e4.name);
        }
        _toTex(e4) {
          let n3 = false;
          void 0 === t3[this.name] && o2(this.name) && (n3 = true);
          const r3 = fm(this.name, n3);
          return "\\" === r3[0] ? r3 : " " + r3;
        }
      }
      return a2;
    }, { isClass: true, isNode: true }), Fm = "FunctionNode", Dm = de(Fm, ["math", "Node", "SymbolNode"], (e3) => {
      var t3;
      let { math: n2, Node: r2, SymbolNode: o2 } = e3;
      const a2 = (e4) => pr(e4, { truncate: 78 });
      function s2(e4, t4, n3) {
        let r3 = "";
        const i2 = /\$(?:\{([a-z_][a-z_0-9]*)(?:\[([0-9]+)\])?\}|\$)/gi;
        let o3, a3 = 0;
        for (; null !== (o3 = i2.exec(e4)); ) if (r3 += e4.substring(a3, o3.index), a3 = o3.index, "$$" === o3[0]) r3 += "$", a3++;
        else {
          a3 += o3[0].length;
          const e5 = t4[o3[1]];
          if (!e5) throw new ReferenceError("Template: Property " + o3[1] + " does not exist.");
          if (void 0 === o3[2]) switch (typeof e5) {
            case "string":
              r3 += e5;
              break;
            case "object":
              if (X(e5)) r3 += e5.toTex(n3);
              else {
                if (!Array.isArray(e5)) throw new TypeError("Template: " + o3[1] + " has to be a Node, String or array of Nodes");
                r3 += e5.map(function(e6, t5) {
                  if (X(e6)) return e6.toTex(n3);
                  throw new TypeError("Template: " + o3[1] + "[" + t5 + "] is not a Node.");
                }).join(",");
              }
              break;
            default:
              throw new TypeError("Template: " + o3[1] + " has to be a Node, String or array of Nodes");
          }
          else {
            if (!X(e5[o3[2]] && e5[o3[2]])) throw new TypeError("Template: " + o3[1] + "[" + o3[2] + "] is not a Node.");
            r3 += e5[o3[2]].toTex(n3);
          }
        }
        return r3 += e4.slice(a3), r3;
      }
      class c2 extends r2 {
        constructor(e4, t4, n3) {
          if (super(), "string" == typeof e4 && (e4 = new o2(e4)), !X(e4)) throw new TypeError('Node expected as parameter "fn"');
          if (!Array.isArray(t4) || !t4.every(X)) throw new TypeError('Array containing Nodes expected for parameter "args"');
          const r3 = typeof n3;
          if ("undefined" !== r3 && "boolean" !== r3) throw new TypeError("optional flag, if specified, must be boolean");
          this.fn = e4, this.args = t4 || [], this.optional = !!n3;
        }
        get name() {
          return this.fn.name || "";
        }
        get type() {
          return Fm;
        }
        get isFunctionNode() {
          return true;
        }
        _compile(e4, t4) {
          const n3 = this.args.map((n4) => n4._compile(e4, t4)), r3 = this.optional || j(this.fn) && this.fn.optionalChaining;
          if (!re(this.fn)) {
            if (j(this.fn) && J(this.fn.index) && this.fn.index.isObjectProperty()) {
              const i2 = this.fn.object._compile(e4, t4), o3 = this.fn.index.getObjectProperty(), a3 = this.args;
              return function(t5, s3, c3) {
                const l2 = i2(t5, s3, c3);
                if (r3 && (null == l2 || void 0 === l2[o3])) return;
                const f2 = function(e5, t6) {
                  if (!u(e5, t6)) throw new Error('No access to method "' + t6 + '"');
                  return e5[t6];
                }(l2, o3);
                if (null != f2 && f2.rawArgs) return f2(a3, e4, wm(t5, s3));
                {
                  const e5 = n3.map((e6) => e6(t5, s3, c3));
                  return f2.apply(l2, e5);
                }
              };
            }
            {
              const i2 = this.fn.toString(), o3 = this.fn._compile(e4, t4), s3 = this.args;
              return function(t5, u2, c3) {
                const l2 = o3(t5, u2, c3);
                if (!r3 || void 0 !== l2) {
                  if ("function" != typeof l2) throw new TypeError(`Expression '${i2}' did not evaluate to a function; value is:
  ${a2(l2)}`);
                  if (l2.rawArgs) return l2(s3, e4, wm(t5, u2));
                  {
                    const e5 = n3.map((e6) => e6(t5, u2, c3));
                    return l2.apply(l2, e5);
                  }
                }
              };
            }
          }
          {
            const o3 = this.fn.name;
            if (t4[o3]) {
              const t5 = this.args;
              return function(s3, u2, c3) {
                const l2 = i(u2, o3);
                if (!r3 || void 0 !== l2) {
                  if ("function" != typeof l2) throw new TypeError(`Argument '${o3}' was not a function; received: ${a2(l2)}`);
                  if (l2.rawArgs) return l2(t5, e4, wm(s3, u2));
                  {
                    const e5 = n3.map((e6) => e6(s3, u2, c3));
                    return l2.apply(l2, e5);
                  }
                }
              };
            }
            {
              const t5 = o3 in e4 ? i(e4, o3) : void 0, s3 = "function" == typeof t5 && true === t5.rawArgs, u2 = (t6) => {
                let n4;
                if (t6.has(o3)) n4 = t6.get(o3);
                else if (o3 in e4) n4 = i(e4, o3);
                else {
                  if (!r3) return c2.onUndefinedFunction(o3);
                  n4 = void 0;
                }
                if ("function" == typeof n4 || r3 && void 0 === n4) return n4;
                throw new TypeError(`'${o3}' is not a function; its value is:
  ${a2(n4)}`);
              };
              if (s3) {
                const t6 = this.args;
                return function(r4, i2, o4) {
                  const a3 = u2(r4);
                  return true === a3.rawArgs ? a3(t6, e4, wm(r4, i2)) : a3(...n3.map((e5) => e5(r4, i2, o4)));
                };
              }
              switch (n3.length) {
                case 0:
                  return function(e5, t6, n4) {
                    const i2 = u2(e5);
                    if (!r3 || void 0 !== i2) return i2();
                  };
                case 1:
                  return function(e5, t6, i2) {
                    const o4 = u2(e5);
                    if (!r3 || void 0 !== o4) return o4((0, n3[0])(e5, t6, i2));
                  };
                case 2:
                  return function(e5, t6, i2) {
                    const o4 = u2(e5);
                    if (r3 && void 0 === o4) return;
                    const a3 = n3[0], s4 = n3[1];
                    return o4(a3(e5, t6, i2), s4(e5, t6, i2));
                  };
                default:
                  return function(e5, t6, i2) {
                    const o4 = u2(e5);
                    if (!r3 || void 0 !== o4) return o4(...n3.map((n4) => n4(e5, t6, i2)));
                  };
              }
            }
          }
        }
        forEach(e4) {
          e4(this.fn, "fn", this);
          for (let t4 = 0; t4 < this.args.length; t4++) e4(this.args[t4], "args[" + t4 + "]", this);
        }
        map(e4) {
          const t4 = this._ifNode(e4(this.fn, "fn", this)), n3 = [];
          for (let t5 = 0; t5 < this.args.length; t5++) n3[t5] = this._ifNode(e4(this.args[t5], "args[" + t5 + "]", this));
          return new c2(t4, n3);
        }
        clone() {
          return new c2(this.fn, this.args.slice(0));
        }
        toString(e4) {
          let t4;
          const n3 = this.fn.toString(e4);
          return e4 && "object" == typeof e4.handler && me(e4.handler, n3) && (t4 = e4.handler[n3](this, e4)), void 0 !== t4 ? t4 : super.toString(e4);
        }
        _toString(e4) {
          const t4 = this.args.map(function(t5) {
            return t5.toString(e4);
          });
          return (W(this.fn) ? "(" + this.fn.toString(e4) + ")" : this.fn.toString(e4)) + "(" + t4.join(", ") + ")";
        }
        toJSON() {
          return { mathjs: Fm, fn: this.fn, args: this.args };
        }
        _toHTML(e4) {
          const t4 = this.args.map(function(t5) {
            return t5.toHTML(e4);
          });
          return '<span class="math-function">' + hr(this.fn) + '</span><span class="math-paranthesis math-round-parenthesis">(</span>' + t4.join('<span class="math-separator">,</span>') + '<span class="math-paranthesis math-round-parenthesis">)</span>';
        }
        toTex(e4) {
          let t4;
          return e4 && "object" == typeof e4.handler && me(e4.handler, this.name) && (t4 = e4.handler[this.name](this, e4)), void 0 !== t4 ? t4 : super.toTex(e4);
        }
        _toTex(e4) {
          const t4 = this.args.map(function(t5) {
            return t5.toTex(e4);
          });
          let r3, i2;
          switch (um[this.name] && (r3 = um[this.name]), !n2[this.name] || "function" != typeof n2[this.name].toTex && "object" != typeof n2[this.name].toTex && "string" != typeof n2[this.name].toTex || (r3 = n2[this.name].toTex), typeof r3) {
            case "function":
              i2 = r3(this, e4);
              break;
            case "string":
              i2 = s2(r3, this, e4);
              break;
            case "object":
              switch (typeof r3[t4.length]) {
                case "function":
                  i2 = r3[t4.length](this, e4);
                  break;
                case "string":
                  i2 = s2(r3[t4.length], this, e4);
              }
          }
          return void 0 !== i2 ? i2 : s2("\\mathrm{${name}}\\left(${args}\\right)", this, e4);
        }
        getIdentifier() {
          return this.type + ":" + this.name;
        }
      }
      return t3 = c2, jp(c2, "name", Fm), jp(c2, "onUndefinedFunction", function(e4) {
        throw new Error("Undefined function " + e4);
      }), jp(c2, "fromJSON", function(e4) {
        return new t3(e4.fn, e4.args);
      }), c2;
    }, { isClass: true, isNode: true }), Om = "parse", _m = de(Om, ["typed", "numeric", "config", "AccessorNode", "ArrayNode", "AssignmentNode", "BlockNode", "ConditionalNode", "ConstantNode", "FunctionAssignmentNode", "FunctionNode", "IndexNode", "ObjectNode", "OperatorNode", "ParenthesisNode", "RangeNode", "RelationalNode", "SymbolNode"], (e3) => {
      let { typed: t3, numeric: n2, config: r2, AccessorNode: i2, ArrayNode: o2, AssignmentNode: a2, BlockNode: s2, ConditionalNode: u2, ConstantNode: c2, FunctionAssignmentNode: l2, FunctionNode: f2, IndexNode: p2, ObjectNode: m2, OperatorNode: d2, ParenthesisNode: h2, RangeNode: g2, RelationalNode: y2, SymbolNode: x2 } = e3;
      const b2 = t3(Om, { string: function(e4) {
        return q2(e4, {});
      }, "Array | Matrix": function(e4) {
        return w2(e4, {});
      }, "string, Object": function(e4, t4) {
        return q2(e4, void 0 !== t4.nodes ? t4.nodes : {});
      }, "Array | Matrix, Object": w2 });
      function w2(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const n3 = void 0 !== t4.nodes ? t4.nodes : {};
        return ui(e4, function(e5) {
          if ("string" != typeof e5) throw new TypeError("String expected");
          return q2(e5, n3);
        });
      }
      const v2 = { NULL: 0, DELIMITER: 1, NUMBER: 2, SYMBOL: 3, UNKNOWN: 4 }, N2 = { ",": true, "(": true, ")": true, "[": true, "]": true, "{": true, "}": true, '"': true, "'": true, ";": true, "+": true, "-": true, "*": true, ".*": true, "/": true, "./": true, "%": true, "^": true, ".^": true, "~": true, "!": true, "&": true, "|": true, "^|": true, "=": true, ":": true, "?": true, "?.": true, "??": true, "==": true, "!=": true, "<": true, ">": true, "<=": true, ">=": true, "<<": true, ">>": true, ">>>": true }, E2 = { mod: true, to: true, in: true, and: true, xor: true, or: true, not: true }, A2 = { true: true, false: false, null: null, undefined: void 0 }, S2 = ["NaN", "Infinity"], M2 = { '"': '"', "'": "'", "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "	" };
      function C2(e4, t4) {
        return e4.expression.substr(e4.index, t4);
      }
      function T2(e4) {
        return C2(e4, 1);
      }
      function B2(e4) {
        e4.index++;
      }
      function F2(e4) {
        return e4.expression.charAt(e4.index - 1);
      }
      function D2(e4) {
        return e4.expression.charAt(e4.index + 1);
      }
      function O2(e4) {
        for (e4.tokenType = v2.NULL, e4.token = "", e4.comment = ""; ; ) {
          if ("#" === T2(e4)) for (; "\n" !== T2(e4) && "" !== T2(e4); ) e4.comment += T2(e4), B2(e4);
          if (!b2.isWhitespace(T2(e4), e4.nestingLevel)) break;
          B2(e4);
        }
        if ("" === T2(e4)) return void (e4.tokenType = v2.DELIMITER);
        if ("\n" === T2(e4) && !e4.nestingLevel) return e4.tokenType = v2.DELIMITER, e4.token = T2(e4), void B2(e4);
        const t4 = T2(e4), n3 = C2(e4, 2), r3 = C2(e4, 3);
        if (3 === r3.length && N2[r3]) return e4.tokenType = v2.DELIMITER, e4.token = r3, B2(e4), B2(e4), void B2(e4);
        if (2 === n3.length && N2[n3] && ("?." !== n3 || !b2.isDigit(e4.expression.charAt(e4.index + 2)))) return e4.tokenType = v2.DELIMITER, e4.token = n3, B2(e4), void B2(e4);
        if (N2[t4]) return e4.tokenType = v2.DELIMITER, e4.token = t4, void B2(e4);
        if (b2.isDigitDot(t4)) {
          e4.tokenType = v2.NUMBER;
          const t5 = C2(e4, 2);
          if ("0b" === t5 || "0o" === t5 || "0x" === t5) {
            for (e4.token += T2(e4), B2(e4), e4.token += T2(e4), B2(e4); b2.isAlpha(T2(e4), F2(e4), D2(e4)) || b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
            if ("." === T2(e4)) for (e4.token += ".", B2(e4); b2.isAlpha(T2(e4), F2(e4), D2(e4)) || b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
            else if ("i" === T2(e4)) for (e4.token += "i", B2(e4); b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
            return;
          }
          if ("." === T2(e4)) {
            if (e4.token += T2(e4), B2(e4), !b2.isDigit(T2(e4))) return void (e4.tokenType = v2.DELIMITER);
          } else {
            for (; b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
            b2.isDecimalMark(T2(e4), D2(e4)) && (e4.token += T2(e4), B2(e4));
          }
          for (; b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
          if ("E" === T2(e4) || "e" === T2(e4)) {
            if (b2.isDigit(D2(e4)) || "-" === D2(e4) || "+" === D2(e4)) {
              if (e4.token += T2(e4), B2(e4), "+" !== T2(e4) && "-" !== T2(e4) || (e4.token += T2(e4), B2(e4)), !b2.isDigit(T2(e4))) throw le2(e4, 'Digit expected, got "' + T2(e4) + '"');
              for (; b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
              if (b2.isDecimalMark(T2(e4), D2(e4))) throw le2(e4, 'Digit expected, got "' + T2(e4) + '"');
            } else if (b2.isDecimalMark(D2(e4), e4.expression.charAt(e4.index + 2))) throw B2(e4), le2(e4, 'Digit expected, got "' + T2(e4) + '"');
          }
          return;
        }
        if (!b2.isAlpha(T2(e4), F2(e4), D2(e4))) {
          for (e4.tokenType = v2.UNKNOWN; "" !== T2(e4); ) e4.token += T2(e4), B2(e4);
          throw le2(e4, 'Syntax error in part "' + e4.token + '"');
        }
        for (; b2.isAlpha(T2(e4), F2(e4), D2(e4)) || b2.isDigit(T2(e4)); ) e4.token += T2(e4), B2(e4);
        me(E2, e4.token) ? e4.tokenType = v2.DELIMITER : e4.tokenType = v2.SYMBOL;
      }
      function _2(e4) {
        do {
          O2(e4);
        } while ("\n" === e4.token);
      }
      function z2(e4) {
        e4.nestingLevel++;
      }
      function I2(e4) {
        e4.nestingLevel--;
      }
      function q2(e4, t4) {
        const n3 = { extraNodes: {}, expression: "", comment: "", index: 0, token: "", tokenType: v2.NULL, nestingLevel: 0, conditionalLevel: null };
        sr(n3, { expression: e4, extraNodes: t4 }), O2(n3);
        const r3 = function(e5) {
          let t5;
          const n4 = [];
          let r4;
          for ("" !== e5.token && "\n" !== e5.token && ";" !== e5.token && (t5 = k2(e5), e5.comment && (t5.comment = e5.comment)); "\n" === e5.token || ";" === e5.token; ) 0 === n4.length && t5 && (r4 = ";" !== e5.token, n4.push({ node: t5, visible: r4 })), O2(e5), "\n" !== e5.token && ";" !== e5.token && "" !== e5.token && (t5 = k2(e5), e5.comment && (t5.comment = e5.comment), r4 = ";" !== e5.token, n4.push({ node: t5, visible: r4 }));
          return n4.length > 0 ? new s2(n4) : (t5 || (t5 = new c2(void 0), e5.comment && (t5.comment = e5.comment)), t5);
        }(n3);
        if ("" !== n3.token) throw n3.tokenType === v2.DELIMITER ? fe2(n3, "Unexpected operator " + n3.token) : le2(n3, 'Unexpected part "' + n3.token + '"');
        return r3;
      }
      function k2(e4) {
        let t4, n3, r3, i3;
        const o3 = function(e5) {
          let t5 = function(e6) {
            let t6 = R2(e6);
            for (; "or" === e6.token; ) _2(e6), t6 = new d2("or", "or", [t6, R2(e6)]);
            return t6;
          }(e5);
          for (; "?" === e5.token; ) {
            const n4 = e5.conditionalLevel;
            e5.conditionalLevel = e5.nestingLevel, _2(e5);
            const r4 = t5, i4 = k2(e5);
            if (":" !== e5.token) throw le2(e5, "False part of conditional expression expected");
            e5.conditionalLevel = null, _2(e5);
            const o4 = k2(e5);
            t5 = new u2(r4, i4, o4), e5.conditionalLevel = n4;
          }
          return t5;
        }(e4);
        if ("=" === e4.token) {
          if (re(o3)) return t4 = o3.name, _2(e4), r3 = k2(e4), new a2(new x2(t4), r3);
          if (j(o3)) {
            if (o3.optionalChaining) throw le2(e4, "Cannot assign to optional chain");
            return _2(e4), r3 = k2(e4), new a2(o3.object, o3.index, r3);
          }
          if (Y(o3) && re(o3.fn) && (i3 = true, n3 = [], t4 = o3.name, o3.args.forEach(function(e5, t5) {
            re(e5) ? n3[t5] = e5.name : i3 = false;
          }), i3)) return _2(e4), r3 = k2(e4), new l2(t4, n3, r3);
          throw le2(e4, "Invalid left hand side of assignment operator =");
        }
        return o3;
      }
      function R2(e4) {
        let t4 = P2(e4);
        for (; "xor" === e4.token; ) _2(e4), t4 = new d2("xor", "xor", [t4, P2(e4)]);
        return t4;
      }
      function P2(e4) {
        let t4 = U2(e4);
        for (; "and" === e4.token; ) _2(e4), t4 = new d2("and", "and", [t4, U2(e4)]);
        return t4;
      }
      function U2(e4) {
        let t4 = L2(e4);
        for (; "|" === e4.token; ) _2(e4), t4 = new d2("|", "bitOr", [t4, L2(e4)]);
        return t4;
      }
      function L2(e4) {
        let t4 = $2(e4);
        for (; "^|" === e4.token; ) _2(e4), t4 = new d2("^|", "bitXor", [t4, $2(e4)]);
        return t4;
      }
      function $2(e4) {
        let t4 = H2(e4);
        for (; "&" === e4.token; ) _2(e4), t4 = new d2("&", "bitAnd", [t4, H2(e4)]);
        return t4;
      }
      function H2(e4) {
        const t4 = [G2(e4)], n3 = [], r3 = { "==": "equal", "!=": "unequal", "<": "smaller", ">": "larger", "<=": "smallerEq", ">=": "largerEq" };
        for (; me(r3, e4.token); ) {
          const i3 = { name: e4.token, fn: r3[e4.token] };
          n3.push(i3), _2(e4), t4.push(G2(e4));
        }
        return 1 === t4.length ? t4[0] : 2 === t4.length ? new d2(n3[0].name, n3[0].fn, t4) : new y2(n3.map((e5) => e5.fn), t4);
      }
      function G2(e4) {
        let t4, n3, r3, i3;
        t4 = W2(e4);
        const o3 = { "<<": "leftShift", ">>": "rightArithShift", ">>>": "rightLogShift" };
        for (; me(o3, e4.token); ) n3 = e4.token, r3 = o3[n3], _2(e4), i3 = [t4, W2(e4)], t4 = new d2(n3, r3, i3);
        return t4;
      }
      function W2(e4) {
        let t4, n3, r3, i3;
        t4 = J2(e4);
        const o3 = { to: "to", in: "to" };
        for (; me(o3, e4.token); ) n3 = e4.token, r3 = o3[n3], _2(e4), "in" === n3 && "])},;".includes(e4.token) ? t4 = new d2("*", "multiply", [t4, new x2("in")], true) : (i3 = [t4, J2(e4)], t4 = new d2(n3, r3, i3));
        return t4;
      }
      function J2(e4) {
        let t4;
        const n3 = [];
        if (":" === e4.token) {
          if (e4.conditionalLevel === e4.nestingLevel) throw le2(e4, "The true-expression of a conditional operator may not be empty");
          t4 = new c2(1);
        } else t4 = X2(e4);
        if (":" === e4.token && e4.conditionalLevel !== e4.nestingLevel) {
          for (n3.push(t4); ":" === e4.token && n3.length < 3; ) _2(e4), ")" === e4.token || "]" === e4.token || "," === e4.token || "" === e4.token ? n3.push(new x2("end")) : n3.push(X2(e4));
          t4 = 3 === n3.length ? new g2(n3[0], n3[2], n3[1]) : new g2(n3[0], n3[1]);
        }
        return t4;
      }
      function X2(e4) {
        let t4, n3, r3, i3;
        t4 = Q2(e4);
        const o3 = { "+": "add", "-": "subtract" };
        for (; me(o3, e4.token); ) {
          n3 = e4.token, r3 = o3[n3], _2(e4);
          const a3 = Q2(e4);
          i3 = a3.isPercentage ? [t4, new d2("*", "multiply", [t4, a3])] : [t4, a3], t4 = new d2(n3, r3, i3);
        }
        return t4;
      }
      function Q2(e4) {
        let t4, n3, r3, i3;
        t4 = ee2(e4), n3 = t4;
        const o3 = { "*": "multiply", ".*": "dotMultiply", "/": "divide", "./": "dotDivide", "%": "mod", mod: "mod" };
        for (; me(o3, e4.token); ) r3 = e4.token, i3 = o3[r3], _2(e4), n3 = ee2(e4), t4 = new d2(r3, i3, [t4, n3]);
        return t4;
      }
      function ee2(e4) {
        let t4, n3;
        for (t4 = te2(e4), n3 = t4; e4.tokenType === v2.SYMBOL || "in" === e4.token && Z(t4) || "in" === e4.token && K(t4) && "unaryMinus" === t4.fn && Z(t4.args[0]) || !(e4.tokenType !== v2.NUMBER || Z(n3) || K(n3) && "!" !== n3.op) || "(" === e4.token; ) n3 = te2(e4), t4 = new d2("*", "multiply", [t4, n3], true);
        return t4;
      }
      function te2(e4) {
        let t4 = ne2(e4), n3 = t4;
        const r3 = [];
        for (; "/" === e4.token && V(n3); ) {
          if (r3.push(sr({}, e4)), _2(e4), e4.tokenType !== v2.NUMBER) {
            sr(e4, r3.pop());
            break;
          }
          if (r3.push(sr({}, e4)), _2(e4), e4.tokenType !== v2.SYMBOL && "(" !== e4.token && "in" !== e4.token) {
            r3.pop(), sr(e4, r3.pop());
            break;
          }
          sr(e4, r3.pop()), r3.pop(), n3 = ne2(e4), t4 = new d2("/", "divide", [t4, n3]);
        }
        return t4;
      }
      function ne2(e4) {
        let t4 = ie2(e4);
        if ("%" === e4.token) {
          const n3 = sr({}, e4);
          _2(e4);
          try {
            ie2(e4), sr(e4, n3);
          } catch (e5) {
            t4 = new d2("/", "divide", [t4, new c2(100)], false, true);
          }
        }
        return t4;
      }
      function ie2(e4) {
        let t4, n3, r3;
        const i3 = { "-": "unaryMinus", "+": "unaryPlus", "~": "bitNot", not: "not" };
        return me(i3, e4.token) ? (r3 = i3[e4.token], t4 = e4.token, _2(e4), n3 = [ie2(e4)], new d2(t4, r3, n3)) : function(e5) {
          let t5, n4, r4, i4;
          return t5 = function(e6) {
            let t6 = oe2(e6);
            for (; "??" === e6.token; ) _2(e6), t6 = new d2("??", "nullish", [t6, oe2(e6)]);
            return t6;
          }(e5), ("^" === e5.token || ".^" === e5.token) && (n4 = e5.token, r4 = "^" === n4 ? "pow" : "dotPow", _2(e5), i4 = [t5, ie2(e5)], t5 = new d2(n4, r4, i4)), t5;
        }(e4);
      }
      function oe2(e4) {
        let t4, i3, a3, s3;
        t4 = function(e5) {
          let t5 = [];
          if (e5.tokenType === v2.SYMBOL && me(e5.extraNodes, e5.token)) {
            const n3 = e5.extraNodes[e5.token];
            if (O2(e5), "(" === e5.token) {
              if (t5 = [], z2(e5), O2(e5), ")" !== e5.token) for (t5.push(k2(e5)); "," === e5.token; ) O2(e5), t5.push(k2(e5));
              if (")" !== e5.token) throw le2(e5, "Parenthesis ) expected");
              I2(e5), O2(e5);
            }
            return new n3(t5);
          }
          return function(e6) {
            let t6, i4;
            return e6.tokenType === v2.SYMBOL || e6.tokenType === v2.DELIMITER && e6.token in E2 ? (i4 = e6.token, O2(e6), t6 = me(A2, i4) ? new c2(A2[i4]) : S2.includes(i4) ? new c2(n2(i4, "number")) : new x2(i4), t6 = ae2(e6, t6), t6) : function(e7) {
              let t7, i5;
              return '"' === e7.token || "'" === e7.token ? (i5 = se2(e7, e7.token), t7 = new c2(i5), t7 = ae2(e7, t7), t7) : function(e8) {
                let t8, i6, a4, s4;
                if ("[" === e8.token) {
                  if (z2(e8), O2(e8), "]" !== e8.token) {
                    const n3 = ue2(e8);
                    if (";" === e8.token) {
                      for (a4 = 1, i6 = [n3]; ";" === e8.token; ) O2(e8), "]" !== e8.token && (i6[a4] = ue2(e8), a4++);
                      if ("]" !== e8.token) throw le2(e8, "End of matrix ] expected");
                      I2(e8), O2(e8), s4 = i6[0].items.length;
                      for (let t9 = 1; t9 < a4; t9++) if (i6[t9].items.length !== s4) throw fe2(e8, "Column dimensions mismatch (" + i6[t9].items.length + " !== " + s4 + ")");
                      t8 = new o2(i6);
                    } else {
                      if ("]" !== e8.token) throw le2(e8, "End of matrix ] expected");
                      I2(e8), O2(e8), t8 = n3;
                    }
                  } else I2(e8), O2(e8), t8 = new o2([]);
                  return ae2(e8, t8);
                }
                return function(e9) {
                  if ("{" === e9.token) {
                    let t9;
                    z2(e9);
                    const n3 = {};
                    do {
                      if (O2(e9), "}" !== e9.token) {
                        if ('"' === e9.token || "'" === e9.token) t9 = se2(e9, e9.token);
                        else {
                          if (!(e9.tokenType === v2.SYMBOL || e9.tokenType === v2.DELIMITER && e9.token in E2)) throw le2(e9, "Symbol or string expected as object key");
                          t9 = e9.token, O2(e9);
                        }
                        if (":" !== e9.token) throw le2(e9, "Colon : expected after object key");
                        O2(e9), n3[t9] = k2(e9);
                      }
                    } while ("," === e9.token);
                    if ("}" !== e9.token) throw le2(e9, "Comma , or bracket } expected after object value");
                    I2(e9), O2(e9);
                    let r3 = new m2(n3);
                    return r3 = ae2(e9, r3), r3;
                  }
                  return function(e10) {
                    let t9;
                    if (e10.tokenType === v2.NUMBER) {
                      t9 = e10.token, O2(e10);
                      const i7 = xe(t9, r2), o3 = n2(t9, i7);
                      return new c2(o3);
                    }
                    return function(e11) {
                      let t10;
                      if ("(" === e11.token) {
                        if (z2(e11), O2(e11), t10 = k2(e11), ")" !== e11.token) throw le2(e11, "Parenthesis ) expected");
                        return I2(e11), O2(e11), t10 = new h2(t10), t10 = ae2(e11, t10), t10;
                      }
                      return function(e12) {
                        throw "" === e12.token ? le2(e12, "Unexpected end of expression") : le2(e12, "Value expected");
                      }(e11);
                    }(e10);
                  }(e9);
                }(e8);
              }(e7);
            }(e6);
          }(e5);
        }(e4);
        const u3 = { "!": "factorial", "'": "ctranspose" };
        for (; me(u3, e4.token); ) i3 = e4.token, a3 = u3[i3], O2(e4), s3 = [t4], t4 = new d2(i3, a3, s3), t4 = ae2(e4, t4);
        return t4;
      }
      function ae2(e4, t4, n3) {
        let r3;
        for (; ; ) {
          let o3 = false;
          "?." === e4.token && (o3 = true, O2(e4));
          const a3 = ("(" === e4.token || "[" === e4.token || "." === e4.token) && (!n3 || n3.includes(e4.token));
          if (!o3 && !a3) break;
          if (r3 = [], "(" === e4.token) {
            if (!(o3 || re(t4) || j(t4))) return t4;
            if (z2(e4), O2(e4), ")" !== e4.token) for (r3.push(k2(e4)); "," === e4.token; ) O2(e4), r3.push(k2(e4));
            if (")" !== e4.token) throw le2(e4, "Parenthesis ) expected");
            I2(e4), O2(e4), t4 = new f2(t4, r3, o3);
          } else if ("[" === e4.token) {
            if (z2(e4), O2(e4), "]" !== e4.token) for (r3.push(k2(e4)); "," === e4.token; ) O2(e4), r3.push(k2(e4));
            if ("]" !== e4.token) throw le2(e4, "Parenthesis ] expected");
            I2(e4), O2(e4), t4 = new i2(t4, new p2(r3), o3);
          } else {
            if (o3 || O2(e4), !(e4.tokenType === v2.SYMBOL || e4.tokenType === v2.DELIMITER && e4.token in E2)) {
              let t5 = "Property name expected after ";
              throw t5 += o3 ? "optional chain" : "dot", le2(e4, t5);
            }
            r3.push(new c2(e4.token)), O2(e4), t4 = new i2(t4, new p2(r3, true), o3);
          }
        }
        return t4;
      }
      function se2(e4, t4) {
        let n3 = "";
        for (; "" !== T2(e4) && T2(e4) !== t4; ) if ("\\" === T2(e4)) {
          B2(e4);
          const t5 = T2(e4), r3 = M2[t5];
          if (void 0 !== r3) n3 += r3, e4.index += 1;
          else {
            if ("u" !== t5) throw le2(e4, `Bad escape character \\${t5}`);
            {
              const t6 = e4.expression.slice(e4.index + 1, e4.index + 5);
              if (!/^[0-9A-Fa-f]{4}$/.test(t6)) throw le2(e4, `Invalid unicode character \\u${t6}`);
              n3 += String.fromCharCode(parseInt(t6, 16)), e4.index += 5;
            }
          }
        } else n3 += T2(e4), B2(e4);
        if (O2(e4), e4.token !== t4) throw le2(e4, `End of string ${t4} expected`);
        return O2(e4), n3;
      }
      function ue2(e4) {
        const t4 = [k2(e4)];
        let n3 = 1;
        for (; "," === e4.token; ) O2(e4), "]" !== e4.token && ";" !== e4.token && (t4[n3] = k2(e4), n3++);
        return new o2(t4);
      }
      function ce2(e4) {
        return e4.index - e4.token.length + 1;
      }
      function le2(e4, t4) {
        const n3 = ce2(e4), r3 = new SyntaxError(t4 + " (char " + n3 + ")");
        return r3.char = n3, r3;
      }
      function fe2(e4, t4) {
        const n3 = ce2(e4), r3 = new SyntaxError(t4 + " (char " + n3 + ")");
        return r3.char = n3, r3;
      }
      return b2.isAlpha = function(e4, t4, n3) {
        return b2.isValidLatinOrGreek(e4) || b2.isValidMathSymbol(e4, n3) || b2.isValidMathSymbol(t4, e4);
      }, b2.isValidLatinOrGreek = function(e4) {
        return /^[a-zA-Z_$\u00C0-\u02AF\u0370-\u03FF\u2100-\u214F]$/.test(e4);
      }, b2.isValidMathSymbol = function(e4, t4) {
        return /^[\uD835]$/.test(e4) && /^[\uDC00-\uDFFF]$/.test(t4) && /^[^\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDFCC\uDFCD]$/.test(t4);
      }, b2.isWhitespace = function(e4, t4) {
        return " " === e4 || "	" === e4 || " " === e4 || "\n" === e4 && t4 > 0;
      }, b2.isDecimalMark = function(e4, t4) {
        return "." === e4 && "/" !== t4 && "*" !== t4 && "^" !== t4;
      }, b2.isDigitDot = function(e4) {
        return e4 >= "0" && e4 <= "9" || "." === e4;
      }, b2.isDigit = function(e4) {
        return e4 >= "0" && e4 <= "9";
      }, t3.addConversion({ from: "string", to: "Node", convert: b2 }), b2;
    }), zm = "compile", Im = de(zm, ["typed", "parse"], (e3) => {
      let { typed: t3, parse: n2 } = e3;
      return t3(zm, { string: function(e4) {
        return n2(e4).compile();
      }, "Array | Matrix": function(e4) {
        return ui(e4, function(e5) {
          return n2(e5).compile();
        });
      } });
    }), qm = "evaluate", km = de(qm, ["typed", "parse"], (e3) => {
      let { typed: t3, parse: n2 } = e3;
      return t3(qm, { string: function(e4) {
        const t4 = m();
        return n2(e4).compile().evaluate(t4);
      }, "string, Map | Object": function(e4, t4) {
        return n2(e4).compile().evaluate(t4);
      }, "Array | Matrix": function(e4) {
        const t4 = m();
        return ui(e4, function(e5) {
          return n2(e5).compile().evaluate(t4);
        });
      }, "Array | Matrix, Map | Object": function(e4, t4) {
        return ui(e4, function(e5) {
          return n2(e5).compile().evaluate(t4);
        });
      } });
    }), Rm = de("Parser", ["evaluate", "parse"], (e3) => {
      let { evaluate: t3, parse: n2 } = e3;
      function r2() {
        if (!(this instanceof r2)) throw new SyntaxError("Constructor must be called with the new operator");
        Object.defineProperty(this, "scope", { value: m(), writable: false });
      }
      return r2.prototype.type = "Parser", r2.prototype.isParser = true, r2.prototype.evaluate = function(e4) {
        return t3(e4, this.scope);
      }, r2.prototype.get = function(e4) {
        if (this.scope.has(e4)) return this.scope.get(e4);
      }, r2.prototype.getAll = function() {
        return function(e4) {
          if (e4 instanceof l) return e4.wrappedObject;
          const t4 = {};
          for (const n3 of e4.keys()) o(t4, n3, e4.get(n3));
          return t4;
        }(this.scope);
      }, r2.prototype.getAllAsMap = function() {
        return this.scope;
      }, r2.prototype.set = function(e4, t4) {
        if (!function(e5) {
          if (0 === e5.length) return false;
          for (let t5 = 0; t5 < e5.length; t5++) {
            const r3 = e5.charAt(t5 - 1), i2 = e5.charAt(t5), o2 = e5.charAt(t5 + 1);
            if (!(n2.isAlpha(i2, r3, o2) || t5 > 0 && n2.isDigit(i2))) return false;
          }
          return true;
        }(e4)) throw new Error(`Invalid variable name: '${e4}'. Variable names must follow the specified rules.`);
        return this.scope.set(e4, t4), t4;
      }, r2.prototype.remove = function(e4) {
        this.scope.delete(e4);
      }, r2.prototype.clear = function() {
        this.scope.clear();
      }, r2.prototype.toJSON = function() {
        const e4 = { mathjs: "Parser", variables: {}, functions: {} };
        for (const [t4, n3] of this.scope) if (O(n3)) {
          if (!Pm(n3)) throw new Error(`Cannot serialize external function ${t4}`);
          e4.functions[t4] = `${n3.syntax} = ${n3.expr}`;
        } else e4.variables[t4] = n3;
        return e4;
      }, r2.fromJSON = function(e4) {
        const t4 = new r2();
        return Object.entries(e4.variables).forEach((e5) => {
          let [n3, r3] = e5;
          return t4.set(n3, r3);
        }), Object.entries(e4.functions).forEach((e5) => {
          let [n3, r3] = e5;
          return t4.evaluate(r3);
        }), t4;
      }, r2;
    }, { isClass: true });
    function Pm(e3) {
      return "function" == typeof e3 && "string" == typeof e3.syntax && "string" == typeof e3.expr;
    }
    const Um = "parser", jm = de(Um, ["typed", "Parser"], (e3) => {
      let { typed: t3, Parser: n2 } = e3;
      return t3(Um, { "": function() {
        return new n2();
      } });
    }), Lm = de("lup", ["typed", "matrix", "abs", "addScalar", "divideScalar", "multiplyScalar", "subtractScalar", "larger", "equalScalar", "unaryMinus", "DenseMatrix", "SparseMatrix", "Spa"], (e3) => {
      let { typed: t3, matrix: n2, abs: r2, addScalar: i2, divideScalar: o2, multiplyScalar: a2, subtractScalar: s2, larger: u2, equalScalar: c2, unaryMinus: l2, DenseMatrix: f2, SparseMatrix: p2, Spa: m2 } = e3;
      return t3("lup", { DenseMatrix: function(e4) {
        return d2(e4);
      }, SparseMatrix: function(e4) {
        return function(e5) {
          const t4 = e5._size[0], n3 = e5._size[1], i3 = Math.min(t4, n3), s3 = e5._values, f3 = e5._index, d3 = e5._ptr, h2 = [], g2 = [], y2 = [], x2 = [t4, i3], b2 = [], w2 = [], v2 = [], N2 = [i3, n3];
          let E2, A2, S2;
          const M2 = [], C2 = [];
          for (E2 = 0; E2 < t4; E2++) M2[E2] = E2, C2[E2] = E2;
          const T2 = function(e6, t5) {
            const n4 = C2[e6], r3 = C2[t5];
            M2[n4] = t5, M2[r3] = e6, C2[e6] = r3, C2[t5] = n4;
          };
          for (A2 = 0; A2 < n3; A2++) {
            const e6 = new m2();
            A2 < t4 && (y2.push(h2.length), h2.push(1), g2.push(A2)), v2.push(b2.length);
            const n4 = d3[A2], i4 = d3[A2 + 1];
            for (S2 = n4; S2 < i4; S2++) E2 = f3[S2], e6.set(M2[E2], s3[S2]);
            A2 > 0 && e6.forEach(0, A2 - 1, function(t5, n5) {
              p2._forEachRow(t5, h2, g2, y2, function(r3, i5) {
                r3 > t5 && e6.accumulate(r3, l2(a2(i5, n5)));
              });
            });
            let C3 = A2, B2 = e6.get(A2), F2 = r2(B2);
            e6.forEach(A2 + 1, t4 - 1, function(e7, t5) {
              const n5 = r2(t5);
              u2(n5, F2) && (C3 = e7, F2 = n5, B2 = t5);
            }), A2 !== C3 && (p2._swapRows(A2, C3, x2[1], h2, g2, y2), p2._swapRows(A2, C3, N2[1], b2, w2, v2), e6.swap(A2, C3), T2(A2, C3)), e6.forEach(0, t4 - 1, function(e7, t5) {
              e7 <= A2 ? (b2.push(t5), w2.push(e7)) : (t5 = o2(t5, B2), c2(t5, 0) || (h2.push(t5), g2.push(e7)));
            });
          }
          return v2.push(b2.length), y2.push(h2.length), { L: new p2({ values: h2, index: g2, ptr: y2, size: x2 }), U: new p2({ values: b2, index: w2, ptr: v2, size: N2 }), p: M2, toString: function() {
            return "L: " + this.L.toString() + "\nU: " + this.U.toString() + "\nP: " + this.p;
          } };
        }(e4);
      }, Array: function(e4) {
        const t4 = d2(n2(e4));
        return { L: t4.L.valueOf(), U: t4.U.valueOf(), p: t4.p };
      } });
      function d2(e4) {
        const t4 = e4._size[0], n3 = e4._size[1];
        let l3 = Math.min(t4, n3);
        const p3 = ae(e4._data), m3 = [], d3 = [t4, l3], h2 = [], g2 = [l3, n3];
        let y2, x2, b2;
        const w2 = [];
        for (y2 = 0; y2 < t4; y2++) w2[y2] = y2;
        for (x2 = 0; x2 < n3; x2++) {
          if (x2 > 0) for (y2 = 0; y2 < t4; y2++) {
            const e6 = Math.min(y2, x2);
            let t5 = 0;
            for (b2 = 0; b2 < e6; b2++) t5 = i2(t5, a2(p3[y2][b2], p3[b2][x2]));
            p3[y2][x2] = s2(p3[y2][x2], t5);
          }
          let e5 = x2, n4 = 0, l4 = 0;
          for (y2 = x2; y2 < t4; y2++) {
            const t5 = p3[y2][x2], i3 = r2(t5);
            u2(i3, n4) && (e5 = y2, n4 = i3, l4 = t5);
          }
          if (x2 !== e5 && (w2[x2] = [w2[e5], w2[e5] = w2[x2]][0], f2._swapRows(x2, e5, p3)), x2 < t4) for (y2 = x2 + 1; y2 < t4; y2++) {
            const e6 = p3[y2][x2];
            c2(e6, 0) || (p3[y2][x2] = o2(p3[y2][x2], l4));
          }
        }
        for (x2 = 0; x2 < n3; x2++) for (y2 = 0; y2 < t4; y2++) 0 === x2 && (y2 < n3 && (h2[y2] = []), m3[y2] = []), y2 < x2 ? (y2 < n3 && (h2[y2][x2] = p3[y2][x2]), x2 < t4 && (m3[y2][x2] = 0)) : y2 !== x2 ? (y2 < n3 && (h2[y2][x2] = 0), x2 < t4 && (m3[y2][x2] = p3[y2][x2])) : (y2 < n3 && (h2[y2][x2] = p3[y2][x2]), x2 < t4 && (m3[y2][x2] = 1));
        const v2 = new f2({ data: m3, size: d3 }), N2 = new f2({ data: h2, size: g2 }), E2 = [];
        for (y2 = 0, l3 = w2.length; y2 < l3; y2++) E2[w2[y2]] = y2;
        return { L: v2, U: N2, p: E2, toString: function() {
          return "L: " + this.L.toString() + "\nU: " + this.U.toString() + "\nP: " + this.p;
        } };
      }
    }), $m = de("qr", ["typed", "matrix", "zeros", "identity", "isZero", "equal", "sign", "sqrt", "conj", "unaryMinus", "addScalar", "divideScalar", "multiplyScalar", "subtractScalar", "complex"], (e3) => {
      let { typed: t3, matrix: n2, zeros: r2, identity: i2, isZero: o2, equal: a2, sign: s2, sqrt: u2, conj: c2, unaryMinus: l2, addScalar: f2, divideScalar: p2, multiplyScalar: m2, subtractScalar: d2, complex: h2 } = e3;
      return sr(t3("qr", { DenseMatrix: function(e4) {
        return y2(e4);
      }, SparseMatrix: function(e4) {
        return function() {
          throw new Error("qr not implemented for sparse matrices yet");
        }();
      }, Array: function(e4) {
        const t4 = y2(n2(e4));
        return { Q: t4.Q.valueOf(), R: t4.R.valueOf() };
      } }), { _denseQRimpl: g2 });
      function g2(e4) {
        const t4 = e4._size[0], n3 = e4._size[1], h3 = i2([t4], "dense"), g3 = h3._data, y3 = e4.clone(), x2 = y3._data;
        let b2, w2, v2;
        const N2 = r2([t4], "");
        for (v2 = 0; v2 < Math.min(n3, t4); ++v2) {
          const e5 = x2[v2][v2], r3 = l2(a2(e5, 0) ? 1 : s2(e5)), i3 = c2(r3);
          let h4 = 0;
          for (b2 = v2; b2 < t4; b2++) h4 = f2(h4, m2(x2[b2][v2], c2(x2[b2][v2])));
          const y4 = m2(r3, u2(h4));
          if (!o2(y4)) {
            const r4 = d2(e5, y4);
            for (N2[v2] = 1, b2 = v2 + 1; b2 < t4; b2++) N2[b2] = p2(x2[b2][v2], r4);
            const o3 = l2(c2(p2(r4, y4)));
            let a3;
            for (w2 = v2; w2 < n3; w2++) {
              for (a3 = 0, b2 = v2; b2 < t4; b2++) a3 = f2(a3, m2(c2(N2[b2]), x2[b2][w2]));
              for (a3 = m2(a3, o3), b2 = v2; b2 < t4; b2++) x2[b2][w2] = m2(d2(x2[b2][w2], m2(N2[b2], a3)), i3);
            }
            for (b2 = 0; b2 < t4; b2++) {
              for (a3 = 0, w2 = v2; w2 < t4; w2++) a3 = f2(a3, m2(g3[b2][w2], N2[w2]));
              for (a3 = m2(a3, o3), w2 = v2; w2 < t4; ++w2) g3[b2][w2] = p2(d2(g3[b2][w2], m2(a3, c2(N2[w2]))), i3);
            }
          }
        }
        return { Q: h3, R: y3, toString: function() {
          return "Q: " + this.Q.toString() + "\nR: " + this.R.toString();
        } };
      }
      function y2(e4) {
        const t4 = g2(e4), n3 = t4.R._data;
        if (e4._data.length > 0) {
          const e5 = "Complex" === n3[0][0].type ? h2(0) : 0;
          for (let t5 = 0; t5 < n3.length; ++t5) for (let r3 = 0; r3 < t5 && r3 < (n3[0] || []).length; ++r3) n3[t5][r3] = e5;
        }
        return t4;
      }
    });
    function Hm(e3, t3, n2, r2, i2, o2, a2) {
      let s2 = 0;
      for (n2[a2] = e3; s2 >= 0; ) {
        const e4 = n2[a2 + s2], u2 = n2[r2 + e4];
        -1 === u2 ? (s2--, o2[t3++] = e4) : (n2[r2 + e4] = n2[i2 + u2], ++s2, n2[a2 + s2] = u2);
      }
      return t3;
    }
    function Gm(e3) {
      return -e3 - 2;
    }
    const Zm = de("csAmd", ["add", "multiply", "transpose"], (e3) => {
      let { add: t3, multiply: n2, transpose: r2 } = e3;
      return function(e4, a2) {
        if (!a2 || e4 <= 0 || e4 > 3) return null;
        const s2 = a2._size, u2 = s2[0], c2 = s2[1];
        let l2 = 0, f2 = Math.max(16, 10 * Math.sqrt(c2));
        f2 = Math.min(c2 - 2, f2);
        const p2 = function(e5, i3, o3, a3, s3) {
          const u3 = r2(i3);
          if (1 === e5 && a3 === o3) return t3(i3, u3);
          if (2 === e5) {
            const e6 = u3._index, t4 = u3._ptr;
            let a4 = 0;
            for (let n3 = 0; n3 < o3; n3++) {
              let r3 = t4[n3];
              if (t4[n3] = a4, !(t4[n3 + 1] - r3 > s3)) for (const i4 = t4[n3 + 1]; r3 < i4; r3++) e6[a4++] = e6[r3];
            }
            return t4[o3] = a4, i3 = r2(u3), n2(u3, i3);
          }
          return n2(u3, i3);
        }(e4, a2, u2, c2, f2);
        !function(e5, t4) {
          const n3 = e5._values, r3 = e5._index, i3 = e5._ptr, o3 = e5._size[1];
          let a3 = 0;
          for (let e6 = 0; e6 < o3; e6++) {
            let o4 = i3[e6];
            for (i3[e6] = a3; o4 < i3[e6 + 1]; o4++) t4(r3[o4], e6, n3 ? n3[o4] : 1, null) && (r3[a3] = r3[o4], n3 && (n3[a3] = n3[o4]), a3++);
          }
          i3[o3] = a3, r3.splice(a3, r3.length - a3), n3 && n3.splice(a3, n3.length - a3);
        }(p2, o2);
        const m2 = p2._index, d2 = p2._ptr;
        let h2 = d2[c2];
        const g2 = [], y2 = [], x2 = c2 + 1, b2 = 2 * (c2 + 1), w2 = 3 * (c2 + 1), v2 = 4 * (c2 + 1), N2 = 5 * (c2 + 1), E2 = 6 * (c2 + 1), A2 = 7 * (c2 + 1), S2 = g2;
        let M2, C2, T2, B2, F2, D2, O2, _2, z2, I2, q2, k2, R2, P2, U2, j2, L2 = function(e5, t4, n3, r3, o3, a3, s3, u3, c3, l3, f3, p3) {
          for (let r4 = 0; r4 < e5; r4++) n3[0 + r4] = t4[r4 + 1] - t4[r4];
          n3[0 + e5] = 0;
          for (let t5 = 0; t5 <= e5; t5++) n3[o3 + t5] = -1, a3[t5] = -1, n3[s3 + t5] = -1, n3[u3 + t5] = -1, n3[c3 + t5] = 1, n3[l3 + t5] = 1, n3[f3 + t5] = 0, n3[p3 + t5] = n3[0 + t5];
          const m3 = i2(0, 0, n3, l3, e5);
          return n3[f3 + e5] = -2, t4[e5] = -1, n3[l3 + e5] = 0, m3;
        }(c2, d2, y2, 0, w2, S2, b2, A2, x2, E2, v2, N2), $2 = function(e5, t4, n3, r3, i3, o3, a3, s3, u3, c3, l3) {
          let f3 = 0;
          for (let p3 = 0; p3 < e5; p3++) {
            const m3 = n3[r3 + p3];
            if (0 === m3) n3[i3 + p3] = -2, f3++, t4[p3] = -1, n3[o3 + p3] = 0;
            else if (m3 > a3) n3[s3 + p3] = 0, n3[i3 + p3] = -1, f3++, t4[p3] = Gm(e5), n3[s3 + e5]++;
            else {
              const e6 = n3[u3 + m3];
              -1 !== e6 && (c3[e6] = p3), n3[l3 + p3] = n3[u3 + m3], n3[u3 + m3] = p3;
            }
          }
          return f3;
        }(c2, d2, y2, N2, v2, E2, f2, x2, w2, S2, b2), H2 = 0;
        for (; $2 < c2; ) {
          for (T2 = -1; H2 < c2 && -1 === (T2 = y2[w2 + H2]); H2++) ;
          -1 !== y2[b2 + T2] && (S2[y2[b2 + T2]] = -1), y2[w2 + H2] = y2[b2 + T2];
          const e5 = y2[v2 + T2];
          let t4 = y2[x2 + T2];
          $2 += t4;
          let n3 = 0;
          y2[x2 + T2] = -t4;
          let r3 = d2[T2];
          const o3 = 0 === e5 ? r3 : h2;
          let a3 = o3;
          for (B2 = 1; B2 <= e5 + 1; B2++) {
            for (B2 > e5 ? (D2 = T2, O2 = r3, _2 = y2[0 + T2] - e5) : (D2 = m2[r3++], O2 = d2[D2], _2 = y2[0 + D2]), F2 = 1; F2 <= _2; F2++) M2 = m2[O2++], (z2 = y2[x2 + M2]) <= 0 || (n3 += z2, y2[x2 + M2] = -z2, m2[a3++] = M2, -1 !== y2[b2 + M2] && (S2[y2[b2 + M2]] = S2[M2]), -1 !== S2[M2] ? y2[b2 + S2[M2]] = y2[b2 + M2] : y2[w2 + y2[N2 + M2]] = y2[b2 + M2]);
            D2 !== T2 && (d2[D2] = Gm(T2), y2[E2 + D2] = 0);
          }
          for (0 !== e5 && (h2 = a3), y2[N2 + T2] = n3, d2[T2] = o3, y2[0 + T2] = a3 - o3, y2[v2 + T2] = -2, L2 = i2(L2, l2, y2, E2, c2), I2 = o3; I2 < a3; I2++) {
            if (M2 = m2[I2], (q2 = y2[v2 + M2]) <= 0) continue;
            z2 = -y2[x2 + M2];
            const e6 = L2 - z2;
            for (r3 = d2[M2], k2 = d2[M2] + q2 - 1; r3 <= k2; r3++) D2 = m2[r3], y2[E2 + D2] >= L2 ? y2[E2 + D2] -= z2 : 0 !== y2[E2 + D2] && (y2[E2 + D2] = y2[N2 + D2] + e6);
          }
          for (I2 = o3; I2 < a3; I2++) {
            for (M2 = m2[I2], k2 = d2[M2], R2 = k2 + y2[v2 + M2] - 1, P2 = k2, U2 = 0, j2 = 0, r3 = k2; r3 <= R2; r3++) if (D2 = m2[r3], 0 !== y2[E2 + D2]) {
              const e7 = y2[E2 + D2] - L2;
              e7 > 0 ? (j2 += e7, m2[P2++] = D2, U2 += D2) : (d2[D2] = Gm(T2), y2[E2 + D2] = 0);
            }
            y2[v2 + M2] = P2 - k2 + 1;
            const e6 = P2, i3 = k2 + y2[0 + M2];
            for (r3 = R2 + 1; r3 < i3; r3++) {
              C2 = m2[r3];
              const e7 = y2[x2 + C2];
              e7 <= 0 || (j2 += e7, m2[P2++] = C2, U2 += C2);
            }
            0 === j2 ? (d2[M2] = Gm(T2), z2 = -y2[x2 + M2], n3 -= z2, t4 += z2, $2 += z2, y2[x2 + M2] = 0, y2[v2 + M2] = -1) : (y2[N2 + M2] = Math.min(y2[N2 + M2], j2), m2[P2] = m2[e6], m2[e6] = m2[k2], m2[k2] = T2, y2[0 + M2] = P2 - k2 + 1, U2 = (U2 < 0 ? -U2 : U2) % c2, y2[b2 + M2] = y2[A2 + U2], y2[A2 + U2] = M2, S2[M2] = U2);
          }
          for (y2[N2 + T2] = n3, l2 = Math.max(l2, n3), L2 = i2(L2 + l2, l2, y2, E2, c2), I2 = o3; I2 < a3; I2++) if (M2 = m2[I2], !(y2[x2 + M2] >= 0)) for (U2 = S2[M2], M2 = y2[A2 + U2], y2[A2 + U2] = -1; -1 !== M2 && -1 !== y2[b2 + M2]; M2 = y2[b2 + M2], L2++) {
            for (_2 = y2[0 + M2], q2 = y2[v2 + M2], r3 = d2[M2] + 1; r3 <= d2[M2] + _2 - 1; r3++) y2[E2 + m2[r3]] = L2;
            let e6 = M2;
            for (C2 = y2[b2 + M2]; -1 !== C2; ) {
              let t5 = y2[0 + C2] === _2 && y2[v2 + C2] === q2;
              for (r3 = d2[C2] + 1; t5 && r3 <= d2[C2] + _2 - 1; r3++) y2[E2 + m2[r3]] !== L2 && (t5 = 0);
              t5 ? (d2[C2] = Gm(M2), y2[x2 + M2] += y2[x2 + C2], y2[x2 + C2] = 0, y2[v2 + C2] = -1, C2 = y2[b2 + C2], y2[b2 + e6] = C2) : (e6 = C2, C2 = y2[b2 + C2]);
            }
          }
          for (r3 = o3, I2 = o3; I2 < a3; I2++) M2 = m2[I2], (z2 = -y2[x2 + M2]) <= 0 || (y2[x2 + M2] = z2, j2 = y2[N2 + M2] + n3 - z2, j2 = Math.min(j2, c2 - $2 - z2), -1 !== y2[w2 + j2] && (S2[y2[w2 + j2]] = M2), y2[b2 + M2] = y2[w2 + j2], S2[M2] = -1, y2[w2 + j2] = M2, H2 = Math.min(H2, j2), y2[N2 + M2] = j2, m2[r3++] = M2);
          y2[x2 + T2] = t4, 0 === (y2[0 + T2] = r3 - o3) && (d2[T2] = -1, y2[E2 + T2] = 0), 0 !== e5 && (h2 = r3);
        }
        for (M2 = 0; M2 < c2; M2++) d2[M2] = Gm(d2[M2]);
        for (C2 = 0; C2 <= c2; C2++) y2[w2 + C2] = -1;
        for (C2 = c2; C2 >= 0; C2--) y2[x2 + C2] > 0 || (y2[b2 + C2] = y2[w2 + d2[C2]], y2[w2 + d2[C2]] = C2);
        for (D2 = c2; D2 >= 0; D2--) y2[x2 + D2] <= 0 || -1 !== d2[D2] && (y2[b2 + D2] = y2[w2 + d2[D2]], y2[w2 + d2[D2]] = D2);
        for (T2 = 0, M2 = 0; M2 <= c2; M2++) -1 === d2[M2] && (T2 = Hm(M2, T2, y2, w2, b2, g2, E2));
        return g2.splice(g2.length - 1, 1), g2;
      };
      function i2(e4, t4, n3, r3, i3) {
        if (e4 < 2 || e4 + t4 < 0) {
          for (let e5 = 0; e5 < i3; e5++) 0 !== n3[r3 + e5] && (n3[r3 + e5] = 1);
          e4 = 2;
        }
        return e4;
      }
      function o2(e4, t4) {
        return e4 !== t4;
      }
    });
    function Vm(e3, t3, n2, r2, i2, o2, a2) {
      let s2, u2, c2, l2 = 0;
      if (e3 <= t3 || n2[r2 + t3] <= n2[i2 + e3]) return -1;
      n2[i2 + e3] = n2[r2 + t3];
      const f2 = n2[o2 + e3];
      if (n2[o2 + e3] = t3, -1 === f2) l2 = 1, c2 = e3;
      else {
        for (l2 = 2, c2 = f2; c2 !== n2[a2 + c2]; c2 = n2[a2 + c2]) ;
        for (s2 = f2; s2 !== c2; s2 = u2) u2 = n2[a2 + s2], n2[a2 + s2] = c2;
      }
      return { jleaf: l2, q: c2 };
    }
    const Wm = de("csCounts", ["transpose"], (e3) => {
      let { transpose: t3 } = e3;
      return function(e4, n2, r2, i2) {
        if (!e4 || !n2 || !r2) return null;
        const o2 = e4._size, a2 = o2[0], s2 = o2[1];
        let u2, c2, l2, f2, p2, m2, d2;
        const h2 = 4 * s2 + (i2 ? s2 + a2 + 1 : 0), g2 = [], y2 = s2, x2 = 2 * s2, b2 = 3 * s2, w2 = 4 * s2, v2 = 5 * s2 + 1;
        for (l2 = 0; l2 < h2; l2++) g2[l2] = -1;
        const N2 = [], E2 = t3(e4), A2 = E2._index, S2 = E2._ptr;
        for (l2 = 0; l2 < s2; l2++) for (c2 = r2[l2], N2[c2] = -1 === g2[b2 + c2] ? 1 : 0; -1 !== c2 && -1 === g2[b2 + c2]; c2 = n2[c2]) g2[b2 + c2] = l2;
        if (i2) {
          for (l2 = 0; l2 < s2; l2++) g2[r2[l2]] = l2;
          for (u2 = 0; u2 < a2; u2++) {
            for (l2 = s2, m2 = S2[u2], d2 = S2[u2 + 1], p2 = m2; p2 < d2; p2++) l2 = Math.min(l2, g2[A2[p2]]);
            g2[v2 + u2] = g2[w2 + l2], g2[w2 + l2] = u2;
          }
        }
        for (u2 = 0; u2 < s2; u2++) g2[0 + u2] = u2;
        for (l2 = 0; l2 < s2; l2++) {
          for (c2 = r2[l2], -1 !== n2[c2] && N2[n2[c2]]--, f2 = i2 ? g2[w2 + l2] : c2; -1 !== f2; f2 = i2 ? g2[v2 + f2] : -1) for (p2 = S2[f2]; p2 < S2[f2 + 1]; p2++) {
            u2 = A2[p2];
            const e5 = Vm(u2, c2, g2, b2, y2, x2, 0);
            e5.jleaf >= 1 && N2[c2]++, 2 === e5.jleaf && N2[e5.q]--;
          }
          -1 !== n2[c2] && (g2[0 + c2] = n2[c2]);
        }
        for (c2 = 0; c2 < s2; c2++) -1 !== n2[c2] && (N2[n2[c2]] += N2[c2]);
        return N2;
      };
    }), Ym = de("csSqr", ["add", "multiply", "transpose"], (e3) => {
      let { add: t3, multiply: n2, transpose: r2 } = e3;
      const i2 = Zm({ add: t3, multiply: n2, transpose: r2 }), o2 = Wm({ transpose: r2 });
      return function(e4, t4, n3) {
        const r3 = t4._ptr, a2 = t4._size[1];
        let s2;
        const u2 = {};
        if (u2.q = i2(e4, t4), e4 && !u2.q) return null;
        if (n3) {
          const n4 = e4 ? function(e5, t5, n5) {
            const r5 = e5._values, i3 = e5._index, o3 = e5._ptr, a3 = e5._size, s3 = e5._datatype, u3 = a3[0], c2 = a3[1], l2 = null, f2 = [], p2 = [];
            let m2 = 0;
            for (let e6 = 0; e6 < c2; e6++) {
              p2[e6] = m2;
              const t6 = n5 ? n5[e6] : e6;
              for (let e7 = o3[t6], n6 = o3[t6 + 1], a4 = e7; a4 < n6; a4++) {
                const e8 = i3[a4];
                f2[m2] = e8, l2 && (l2[m2] = r5[a4]), m2++;
              }
            }
            return p2[c2] = m2, e5.createSparseMatrix({ values: l2, index: f2, ptr: p2, size: [u3, c2], datatype: s3 });
          }(t4, 0, u2.q) : t4;
          u2.parent = function(e5) {
            if (!e5) return null;
            const t5 = e5._index, n5 = e5._ptr, r5 = e5._size, i3 = r5[0], o3 = r5[1], a3 = [], s3 = [], u3 = o3;
            let c2, l2;
            for (c2 = 0; c2 < i3; c2++) s3[u3 + c2] = -1;
            for (let e6 = 0; e6 < o3; e6++) {
              a3[e6] = -1, s3[0 + e6] = -1;
              for (let r6 = n5[e6], i4 = n5[e6 + 1], o4 = r6; o4 < i4; o4++) {
                const n6 = t5[o4];
                for (c2 = s3[u3 + n6]; -1 !== c2 && c2 < e6; c2 = l2) l2 = s3[0 + c2], s3[0 + c2] = e6, -1 === l2 && (a3[c2] = e6);
                s3[u3 + n6] = e6;
              }
            }
            return a3;
          }(n4);
          const r4 = function(e5, t5) {
            if (!e5) return null;
            let n5, r5 = 0;
            const i3 = [], o3 = [], a3 = t5, s3 = 2 * t5;
            for (n5 = 0; n5 < t5; n5++) o3[0 + n5] = -1;
            for (n5 = t5 - 1; n5 >= 0; n5--) -1 !== e5[n5] && (o3[a3 + n5] = o3[0 + e5[n5]], o3[0 + e5[n5]] = n5);
            for (n5 = 0; n5 < t5; n5++) -1 === e5[n5] && (r5 = Hm(n5, r5, o3, 0, a3, i3, s3));
            return i3;
          }(u2.parent, a2);
          if (u2.cp = o2(n4, u2.parent, r4, 1), n4 && u2.parent && u2.cp && function(e5, t5) {
            const n5 = e5._ptr, r5 = e5._index, i3 = e5._size, o3 = i3[0], a3 = i3[1];
            t5.pinv = [], t5.leftmost = [];
            const s3 = t5.parent, u3 = t5.pinv, c2 = t5.leftmost, l2 = [], f2 = o3, p2 = o3 + a3, m2 = o3 + 2 * a3;
            let d2, h2, g2, y2, x2;
            for (h2 = 0; h2 < a3; h2++) l2[f2 + h2] = -1, l2[p2 + h2] = -1, l2[m2 + h2] = 0;
            for (d2 = 0; d2 < o3; d2++) c2[d2] = -1;
            for (h2 = a3 - 1; h2 >= 0; h2--) for (y2 = n5[h2], x2 = n5[h2 + 1], g2 = y2; g2 < x2; g2++) c2[r5[g2]] = h2;
            for (d2 = o3 - 1; d2 >= 0; d2--) u3[d2] = -1, h2 = c2[d2], -1 !== h2 && (0 === l2[m2 + h2]++ && (l2[p2 + h2] = d2), l2[0 + d2] = l2[f2 + h2], l2[f2 + h2] = d2);
            for (t5.lnz = 0, t5.m2 = o3, h2 = 0; h2 < a3; h2++) {
              if (d2 = l2[f2 + h2], t5.lnz++, d2 < 0 && (d2 = t5.m2++), u3[d2] = h2, --m2[h2] <= 0) continue;
              t5.lnz += l2[m2 + h2];
              const e6 = s3[h2];
              -1 !== e6 && (0 === l2[m2 + e6] && (l2[p2 + e6] = l2[p2 + h2]), l2[0 + l2[p2 + h2]] = l2[f2 + e6], l2[f2 + e6] = l2[0 + d2], l2[m2 + e6] += l2[m2 + h2]);
            }
            for (d2 = 0; d2 < o3; d2++) u3[d2] < 0 && (u3[d2] = h2++);
            return true;
          }(n4, u2)) for (u2.unz = 0, s2 = 0; s2 < a2; s2++) u2.unz += u2.cp[s2];
        } else u2.unz = 4 * r3[a2] + a2, u2.lnz = u2.unz;
        return u2;
      };
    });
    function Jm(e3, t3) {
      return e3[t3] < 0;
    }
    function Xm(e3, t3) {
      e3[t3] = Gm(e3[t3]);
    }
    function Qm(e3) {
      return e3 < 0 ? Gm(e3) : e3;
    }
    function Km(e3, t3, n2, r2, i2) {
      const o2 = t3._index, a2 = t3._ptr, s2 = t3._size[1];
      let u2, c2, l2, f2 = 0;
      for (r2[0] = e3; f2 >= 0; ) {
        e3 = r2[f2];
        const t4 = i2 ? i2[e3] : e3;
        Jm(a2, e3) || (Xm(a2, e3), r2[s2 + f2] = t4 < 0 ? 0 : Qm(a2[t4]));
        let p2 = 1;
        for (c2 = r2[s2 + f2], l2 = t4 < 0 ? 0 : Qm(a2[t4 + 1]); c2 < l2; c2++) if (u2 = o2[c2], !Jm(a2, u2)) {
          r2[s2 + f2] = c2, r2[++f2] = u2, p2 = 0;
          break;
        }
        p2 && (f2--, r2[--n2] = e3);
      }
      return n2;
    }
    const ed = de("csSpsolve", ["divideScalar", "multiply", "subtract"], (e3) => {
      let { divideScalar: t3, multiply: n2, subtract: r2 } = e3;
      return function(e4, i2, o2, a2, s2, u2, c2) {
        const l2 = e4._values, f2 = e4._index, p2 = e4._ptr, m2 = e4._size[1], d2 = i2._values, h2 = i2._index, g2 = i2._ptr;
        let y2, x2, b2, w2;
        const v2 = function(e5, t4, n3, r3, i3) {
          const o3 = e5._ptr, a3 = e5._size, s3 = t4._index, u3 = t4._ptr, c3 = a3[1];
          let l3, f3, p3, m3 = c3;
          for (f3 = u3[n3], p3 = u3[n3 + 1], l3 = f3; l3 < p3; l3++) {
            const t5 = s3[l3];
            Jm(o3, t5) || (m3 = Km(t5, e5, m3, r3, i3));
          }
          for (l3 = m3; l3 < c3; l3++) Xm(o3, r3[l3]);
          return m3;
        }(e4, i2, o2, a2, u2);
        for (y2 = v2; y2 < m2; y2++) s2[a2[y2]] = 0;
        for (x2 = g2[o2], b2 = g2[o2 + 1], y2 = x2; y2 < b2; y2++) s2[h2[y2]] = d2[y2];
        for (let e5 = v2; e5 < m2; e5++) {
          const i3 = a2[e5], o3 = u2 ? u2[i3] : i3;
          if (!(o3 < 0)) for (x2 = p2[o3], b2 = p2[o3 + 1], s2[i3] = t3(s2[i3], l2[c2 ? x2 : b2 - 1]), y2 = c2 ? x2 + 1 : x2, w2 = c2 ? b2 : b2 - 1; y2 < w2; y2++) {
            const e6 = f2[y2];
            s2[e6] = r2(s2[e6], n2(l2[y2], s2[i3]));
          }
        }
        return v2;
      };
    }), td = de("csLu", ["abs", "divideScalar", "multiply", "subtract", "larger", "largerEq", "SparseMatrix"], (e3) => {
      let { abs: t3, divideScalar: n2, multiply: r2, subtract: i2, larger: o2, largerEq: a2, SparseMatrix: s2 } = e3;
      const u2 = ed({ divideScalar: n2, multiply: r2, subtract: i2 });
      return function(e4, i3, c2) {
        if (!e4) return null;
        const l2 = e4._size[1];
        let f2, p2 = 100, m2 = 100;
        i3 && (f2 = i3.q, p2 = i3.lnz || p2, m2 = i3.unz || m2);
        const d2 = [], h2 = [], g2 = [], y2 = new s2({ values: d2, index: h2, ptr: g2, size: [l2, l2] }), x2 = [], b2 = [], w2 = [], v2 = new s2({ values: x2, index: b2, ptr: w2, size: [l2, l2] }), N2 = [];
        let E2, A2;
        const S2 = [], M2 = [];
        for (E2 = 0; E2 < l2; E2++) S2[E2] = 0, N2[E2] = -1, g2[E2 + 1] = 0;
        p2 = 0, m2 = 0;
        for (let i4 = 0; i4 < l2; i4++) {
          g2[i4] = p2, w2[i4] = m2;
          const s3 = f2 ? f2[i4] : i4, v3 = u2(y2, e4, s3, M2, S2, N2, 1);
          let C2 = -1, T2 = -1;
          for (A2 = v3; A2 < l2; A2++) if (E2 = M2[A2], N2[E2] < 0) {
            const e5 = t3(S2[E2]);
            o2(e5, T2) && (T2 = e5, C2 = E2);
          } else b2[m2] = N2[E2], x2[m2++] = S2[E2];
          if (-1 === C2 || T2 <= 0) return null;
          N2[s3] < 0 && a2(t3(S2[s3]), r2(T2, c2)) && (C2 = s3);
          const B2 = S2[C2];
          for (b2[m2] = i4, x2[m2++] = B2, N2[C2] = i4, h2[p2] = C2, d2[p2++] = 1, A2 = v3; A2 < l2; A2++) E2 = M2[A2], N2[E2] < 0 && (h2[p2] = E2, d2[p2++] = n2(S2[E2], B2)), S2[E2] = 0;
        }
        for (g2[l2] = p2, w2[l2] = m2, A2 = 0; A2 < p2; A2++) h2[A2] = N2[h2[A2]];
        return d2.splice(p2, d2.length - p2), h2.splice(p2, h2.length - p2), x2.splice(m2, x2.length - m2), b2.splice(m2, b2.length - m2), { L: y2, U: v2, pinv: N2 };
      };
    }), nd = de("slu", ["typed", "abs", "add", "multiply", "transpose", "divideScalar", "subtract", "larger", "largerEq", "SparseMatrix"], (e3) => {
      let { typed: t3, abs: n2, add: r2, multiply: i2, transpose: o2, divideScalar: a2, subtract: s2, larger: u2, largerEq: c2, SparseMatrix: l2 } = e3;
      const f2 = Ym({ add: r2, multiply: i2, transpose: o2 }), p2 = td({ abs: n2, divideScalar: a2, multiply: i2, subtract: s2, larger: u2, largerEq: c2, SparseMatrix: l2 });
      return t3("slu", { "SparseMatrix, number, number": function(e4, t4, n3) {
        if (!ye(t4) || t4 < 0 || t4 > 3) throw new Error("Symbolic Ordering and Analysis order must be an integer number in the interval [0, 3]");
        if (n3 < 0 || n3 > 1) throw new Error("Partial pivoting threshold must be a number from 0 to 1");
        const r3 = f2(t4, e4, false), i3 = p2(e4, r3, n3);
        return { L: i3.L, U: i3.U, p: i3.pinv, q: r3.q, toString: function() {
          return "L: " + this.L.toString() + "\nU: " + this.U.toString() + "\np: " + this.p.toString() + (this.q ? "\nq: " + this.q.toString() : "") + "\n";
        } };
      } });
    });
    function rd(e3, t3) {
      let n2;
      const r2 = t3.length, i2 = [];
      if (e3) for (n2 = 0; n2 < r2; n2++) i2[e3[n2]] = t3[n2];
      else for (n2 = 0; n2 < r2; n2++) i2[n2] = t3[n2];
      return i2;
    }
    const id = "lusolve", od = de(id, ["typed", "matrix", "lup", "slu", "usolve", "lsolve", "DenseMatrix"], (e3) => {
      let { typed: t3, matrix: n2, lup: r2, slu: i2, usolve: o2, lsolve: a2, DenseMatrix: s2 } = e3;
      const u2 = kc({ DenseMatrix: s2 });
      return t3(id, { "Array, Array | Matrix": function(e4, t4) {
        e4 = n2(e4);
        const i3 = r2(e4);
        return l2(i3.L, i3.U, i3.p, null, t4).valueOf();
      }, "DenseMatrix, Array | Matrix": function(e4, t4) {
        const n3 = r2(e4);
        return l2(n3.L, n3.U, n3.p, null, t4);
      }, "SparseMatrix, Array | Matrix": function(e4, t4) {
        const n3 = r2(e4);
        return l2(n3.L, n3.U, n3.p, null, t4);
      }, "SparseMatrix, Array | Matrix, number, number": function(e4, t4, n3, r3) {
        const o3 = i2(e4, n3, r3);
        return l2(o3.L, o3.U, o3.p, o3.q, t4);
      }, "Object, Array | Matrix": function(e4, t4) {
        return l2(e4.L, e4.U, e4.p, e4.q, t4);
      } });
      function c2(e4) {
        if (E(e4)) return e4;
        if (N(e4)) return n2(e4);
        throw new TypeError("Invalid Matrix LU decomposition");
      }
      function l2(e4, t4, n3, r3, i3) {
        e4 = c2(e4), t4 = c2(t4), n3 && ((i3 = u2(e4, i3, true))._data = rd(n3, i3._data));
        const s3 = a2(e4, i3), l3 = o2(t4, s3);
        return r3 && (l3._data = rd(r3, l3._data)), l3;
      }
    }), ad = "polynomialRoot", sd = de(ad, ["typed", "isZero", "equalScalar", "add", "subtract", "multiply", "divide", "sqrt", "unaryMinus", "cbrt", "typeOf", "im", "re"], (e3) => {
      let { typed: t3, isZero: n2, equalScalar: r2, add: i2, subtract: o2, multiply: a2, divide: s2, sqrt: u2, unaryMinus: c2, cbrt: l2, typeOf: f2, im: p2, re: m2 } = e3;
      return t3(ad, { "number|Complex, ...number|Complex": (e4, t4) => {
        const d2 = [e4, ...t4];
        for (; d2.length > 0 && n2(d2[d2.length - 1]); ) d2.pop();
        if (d2.length < 2) throw new RangeError(`Polynomial [${e4}, ${t4}] must have a non-zero non-constant coefficient`);
        switch (d2.length) {
          case 2:
            return [c2(s2(d2[0], d2[1]))];
          case 3: {
            const [e5, t5, n3] = d2, i3 = a2(2, n3), l3 = a2(t5, t5), f3 = a2(4, n3, e5);
            if (r2(l3, f3)) return [s2(c2(t5), i3)];
            const p3 = u2(o2(l3, f3));
            return [s2(o2(p3, t5), i3), s2(o2(c2(p3), t5), i3)];
          }
          case 4: {
            const [e5, t5, n3, h2] = d2, g2 = c2(a2(3, h2)), y2 = a2(n3, n3), x2 = a2(3, h2, t5), b2 = i2(a2(2, n3, n3, n3), a2(27, h2, h2, e5)), w2 = a2(9, h2, n3, t5);
            if (r2(y2, x2) && r2(b2, w2)) return [s2(n3, g2)];
            const v2 = o2(y2, x2), N2 = o2(b2, w2), E2 = i2(a2(18, h2, n3, t5, e5), a2(n3, n3, t5, t5)), A2 = i2(a2(4, n3, n3, n3, e5), a2(4, h2, t5, t5, t5), a2(27, h2, h2, e5, e5));
            if (r2(E2, A2)) return [s2(o2(a2(4, h2, n3, t5), i2(a2(9, h2, h2, e5), a2(n3, n3, n3))), a2(h2, v2)), s2(o2(a2(9, h2, e5), a2(n3, t5)), a2(2, v2))];
            let S2;
            return S2 = r2(y2, x2) ? N2 : s2(i2(N2, u2(o2(a2(N2, N2), a2(4, v2, v2, v2)))), 2), l2(S2, true).toArray().map((e6) => s2(i2(n3, e6, s2(v2, e6)), g2)).map((e6) => "Complex" === f2(e6) && r2(m2(e6), m2(e6) + p2(e6)) ? m2(e6) : e6);
          }
          default:
            throw new RangeError(`only implemented for cubic or lower-order polynomials, not ${d2}`);
        }
      } });
    }), ud = de("Help", ["evaluate"], (e3) => {
      let { evaluate: t3 } = e3;
      function n2(e4) {
        if (!(this instanceof n2)) throw new SyntaxError("Constructor must be called with the new operator");
        if (!e4) throw new Error('Argument "doc" missing');
        this.doc = e4;
      }
      return n2.prototype.type = "Help", n2.prototype.isHelp = true, n2.prototype.toString = function() {
        const e4 = this.doc || {};
        let n3 = "\n";
        if (e4.name && (n3 += "Name: " + e4.name + "\n\n"), e4.category && (n3 += "Category: " + e4.category + "\n\n"), e4.description && (n3 += "Description:\n    " + e4.description + "\n\n"), e4.syntax && (n3 += "Syntax:\n    " + e4.syntax.join("\n    ") + "\n\n"), e4.examples) {
          n3 += "Examples:\n";
          let r2 = false;
          const i2 = t3("config()"), o2 = { config: (e5) => (r2 = true, t3("config(newConfig)", { newConfig: e5 })) };
          for (let r3 = 0; r3 < e4.examples.length; r3++) {
            const i3 = e4.examples[r3];
            let a2;
            n3 += "    " + i3 + "\n";
            try {
              a2 = t3(i3, o2);
            } catch (e5) {
              a2 = e5;
            }
            void 0 === a2 || D(a2) || (n3 += "        " + pr(a2, { precision: 14 }) + "\n");
          }
          n3 += "\n", r2 && t3("config(originalConfig)", { originalConfig: i2 });
        }
        return e4.mayThrow && e4.mayThrow.length && (n3 += "Throws: " + e4.mayThrow.join(", ") + "\n\n"), e4.seealso && e4.seealso.length && (n3 += "See also: " + e4.seealso.join(", ") + "\n"), n3;
      }, n2.prototype.toJSON = function() {
        const e4 = ae(this.doc);
        return e4.mathjs = "Help", e4;
      }, n2.fromJSON = function(e4) {
        const t4 = {};
        return Object.keys(e4).filter((e5) => "mathjs" !== e5).forEach((n3) => {
          t4[n3] = e4[n3];
        }), new n2(t4);
      }, n2.prototype.valueOf = n2.prototype.toString, n2;
    }, { isClass: true }), cd = de("Chain", ["?on", "math", "typed"], (e3) => {
      let { on: t3, math: n2, typed: r2 } = e3;
      function i2(e4) {
        if (!(this instanceof i2)) throw new SyntaxError("Constructor must be called with the new operator");
        ie(e4) ? this.value = e4.value : this.value = e4;
      }
      function o2(e4, t4) {
        pe(i2.prototype, e4, function() {
          const e5 = t4();
          if ("function" == typeof e5) return a2(e5);
        });
      }
      function a2(e4) {
        return function() {
          if (0 === arguments.length) return new i2(e4(this.value));
          const t4 = [this.value];
          for (let e5 = 0; e5 < arguments.length; e5++) t4[e5 + 1] = arguments[e5];
          if (r2.isTypedFunction(e4)) {
            const n3 = r2.resolve(e4, t4);
            if (1 === n3.params.length) throw new Error("chain function " + e4.name + " cannot match rest parameter between chain value and additional arguments.");
            return new i2(n3.implementation.apply(e4, t4));
          }
          return new i2(e4.apply(e4, t4));
        };
      }
      i2.prototype.type = "Chain", i2.prototype.isChain = true, i2.prototype.done = function() {
        return this.value;
      }, i2.prototype.valueOf = function() {
        return this.value;
      }, i2.prototype.toString = function() {
        return pr(this.value);
      }, i2.prototype.toJSON = function() {
        return { mathjs: "Chain", value: this.value };
      }, i2.fromJSON = function(e4) {
        return new i2(e4.value);
      }, i2.createProxy = function(e4, t4) {
        if ("string" == typeof e4) n3 = e4, "function" == typeof (r3 = t4) && (i2.prototype[n3] = a2(r3));
        else for (const t5 in e4) me(e4, t5) && void 0 === s2[t5] && o2(t5, () => e4[t5]);
        var n3, r3;
      };
      const s2 = { expression: true, docs: true, type: true, classes: true, json: true, error: true, isChain: true };
      return i2.createProxy(n2), t3 && t3("import", function(e4, t4, n3) {
        n3 || o2(e4, t4);
      }), i2;
    }, { isClass: true }), ld = { name: "e", category: "Constants", syntax: ["e"], description: "Euler's number, the base of the natural logarithm. Approximately equal to 2.71828", examples: ["e", "e ^ 2", "exp(2)", "log(e)"], seealso: ["exp"] }, fd = { name: "pi", category: "Constants", syntax: ["pi"], description: "The number pi is a mathematical constant that is the ratio of a circle's circumference to its diameter, and is approximately equal to 3.14159", examples: ["pi", "sin(pi/2)"], seealso: ["tau"] }, pd = { bignumber: { name: "bignumber", category: "Construction", syntax: ["bignumber(x)"], description: "Create a big number from a number or string.", examples: ["0.1 + 0.2", "bignumber(0.1) + bignumber(0.2)", 'bignumber("7.2")', 'bignumber("7.2e500")', "bignumber([0.1, 0.2, 0.3])"], seealso: ["boolean", "bigint", "complex", "fraction", "index", "matrix", "string", "unit"] }, bigint: { name: "bigint", category: "Construction", syntax: ["bigint(x)"], description: "Create a bigint, an integer with an arbitrary number of digits, from a number or string.", examples: ["123123123123123123 # a large number will lose digits", 'bigint("123123123123123123")', 'bignumber(["1", "3", "5"])'], seealso: ["boolean", "bignumber", "number", "complex", "fraction", "index", "matrix", "string", "unit"] }, boolean: { name: "boolean", category: "Construction", syntax: ["x", "boolean(x)"], description: "Convert a string or number into a boolean.", examples: ["boolean(0)", "boolean(1)", "boolean(3)", 'boolean("true")', 'boolean("false")', "boolean([1, 0, 1, 1])"], seealso: ["bignumber", "complex", "index", "matrix", "number", "string", "unit"] }, complex: { name: "complex", category: "Construction", syntax: ["complex()", "complex(re, im)", "complex(string)"], description: "Create a complex number.", examples: ["complex()", "complex(2, 3)", 'complex("7 - 2i")'], seealso: ["bignumber", "boolean", "index", "matrix", "number", "string", "unit"] }, createUnit: { name: "createUnit", category: "Construction", syntax: ["createUnit(definitions)", "createUnit(name, definition)"], description: "Create a user-defined unit and register it with the Unit type.", examples: ['createUnit("foo")', 'createUnit("knot", {definition: "0.514444444 m/s", aliases: ["knots", "kt", "kts"]})', 'createUnit("mph", "1 mile/hour")'], seealso: ["unit", "splitUnit"] }, fraction: { name: "fraction", category: "Construction", syntax: ["fraction(num)", "fraction(matrix)", "fraction(num,den)", "fraction({n: num, d: den})"], description: "Create a fraction from a number or from integer numerator and denominator.", examples: ["fraction(0.125)", "fraction(1, 3) + fraction(2, 5)", "fraction({n: 333, d: 53})", "fraction([sqrt(9), sqrt(10), sqrt(11)])"], seealso: ["bignumber", "boolean", "complex", "index", "matrix", "string", "unit"] }, index: { name: "index", category: "Construction", syntax: ["[start]", "[start:end]", "[start:step:end]", "[start1, start 2, ...]", "[start1:end1, start2:end2, ...]", "[start1:step1:end1, start2:step2:end2, ...]"], description: "Create an index to get or replace a subset of a matrix", examples: ["A = [1, 2, 3; 4, 5, 6]", "A[1, :]", "A[1, 2] = 50", "A[1:2, 1:2] = 1", "B = [1, 2, 3]", "B[B>1 and B<3]"], seealso: ["bignumber", "boolean", "complex", "matrix", "number", "range", "string", "unit"] }, matrix: { name: "matrix", category: "Construction", syntax: ["[]", "[a1, b1, ...; a2, b2, ...]", "matrix()", 'matrix("dense")', "matrix([...])"], description: "Create a matrix.", examples: ["[]", "[1, 2, 3]", "[1, 2, 3; 4, 5, 6]", "matrix()", "matrix([3, 4])", 'matrix([3, 4; 5, 6], "sparse")', 'matrix([3, 4; 5, 6], "sparse", "number")'], seealso: ["bignumber", "boolean", "complex", "index", "number", "string", "unit", "sparse"] }, number: { name: "number", category: "Construction", syntax: ["x", "number(x)", "number(unit, valuelessUnit)"], description: "Create a number or convert a string or boolean into a number.", examples: ["2", "2e3", "4.05", "number(2)", 'number("7.2")', "number(true)", "number([true, false, true, true])", 'number(unit("52cm"), "m")'], seealso: ["bignumber", "bigint", "boolean", "complex", "fraction", "index", "matrix", "string", "unit"] }, sparse: { name: "sparse", category: "Construction", syntax: ["sparse()", "sparse([a1, b1, ...; a1, b2, ...])", 'sparse([a1, b1, ...; a1, b2, ...], "number")'], description: "Create a sparse matrix.", examples: ["sparse()", "sparse([3, 4; 5, 6])", 'sparse([3, 0; 5, 0], "number")'], seealso: ["bignumber", "boolean", "complex", "index", "number", "string", "unit", "matrix"] }, splitUnit: { name: "splitUnit", category: "Construction", syntax: ["splitUnit(unit: Unit, parts: Unit[])"], description: "Split a unit in an array of units whose sum is equal to the original unit.", examples: ['splitUnit(1 m, ["feet", "inch"])'], seealso: ["unit", "createUnit"] }, string: { name: "string", category: "Construction", syntax: ['"text"', "string(x)"], description: "Create a string or convert a value to a string", examples: ['"Hello World!"', "string(4.2)", "string(3 + 2i)"], seealso: ["bignumber", "boolean", "complex", "index", "matrix", "number", "unit"] }, unit: { name: "unit", category: "Construction", syntax: ["value unit", "unit(value, unit)", "unit(string)"], description: "Create a unit.", examples: ["5.5 mm", "3 inch", 'unit(7.1, "kilogram")', 'unit("23 deg")'], seealso: ["bignumber", "boolean", "complex", "index", "matrix", "number", "string"] }, e: ld, E: ld, false: { name: "false", category: "Constants", syntax: ["false"], description: "Boolean value false", examples: ["false"], seealso: ["true"] }, i: { name: "i", category: "Constants", syntax: ["i"], description: "Imaginary unit, defined as i*i=-1. A complex number is described as a + b*i, where a is the real part, and b is the imaginary part.", examples: ["i", "i * i", "sqrt(-1)"], seealso: [] }, Infinity: { name: "Infinity", category: "Constants", syntax: ["Infinity"], description: "Infinity, a number which is larger than the maximum number that can be handled by a floating point number.", examples: ["Infinity", "1 / 0"], seealso: [] }, LN2: { name: "LN2", category: "Constants", syntax: ["LN2"], description: "Returns the natural logarithm of 2, approximately equal to 0.693", examples: ["LN2", "log(2)"], seealso: [] }, LN10: { name: "LN10", category: "Constants", syntax: ["LN10"], description: "Returns the natural logarithm of 10, approximately equal to 2.302", examples: ["LN10", "log(10)"], seealso: [] }, LOG2E: { name: "LOG2E", category: "Constants", syntax: ["LOG2E"], description: "Returns the base-2 logarithm of E, approximately equal to 1.442", examples: ["LOG2E", "log(e, 2)"], seealso: [] }, LOG10E: { name: "LOG10E", category: "Constants", syntax: ["LOG10E"], description: "Returns the base-10 logarithm of E, approximately equal to 0.434", examples: ["LOG10E", "log(e, 10)"], seealso: [] }, NaN: { name: "NaN", category: "Constants", syntax: ["NaN"], description: "Not a number", examples: ["NaN", "0 / 0"], seealso: [] }, null: { name: "null", category: "Constants", syntax: ["null"], description: "Value null", examples: ["null"], seealso: ["true", "false"] }, pi: fd, PI: fd, phi: { name: "phi", category: "Constants", syntax: ["phi"], description: "Phi is the golden ratio. Two quantities are in the golden ratio if their ratio is the same as the ratio of their sum to the larger of the two quantities. Phi is defined as `(1 + sqrt(5)) / 2` and is approximately 1.618034...", examples: ["phi"], seealso: [] }, SQRT1_2: { name: "SQRT1_2", category: "Constants", syntax: ["SQRT1_2"], description: "Returns the square root of 1/2, approximately equal to 0.707", examples: ["SQRT1_2", "sqrt(1/2)"], seealso: [] }, SQRT2: { name: "SQRT2", category: "Constants", syntax: ["SQRT2"], description: "Returns the square root of 2, approximately equal to 1.414", examples: ["SQRT2", "sqrt(2)"], seealso: [] }, tau: { name: "tau", category: "Constants", syntax: ["tau"], description: "Tau is the ratio constant of a circle's circumference to radius, equal to 2 * pi, approximately 6.2832.", examples: ["tau", "2 * pi"], seealso: ["pi"] }, true: { name: "true", category: "Constants", syntax: ["true"], description: "Boolean value true", examples: ["true"], seealso: ["false"] }, version: { name: "version", category: "Constants", syntax: ["version"], description: "A string with the version number of math.js", examples: ["version"], seealso: [] }, speedOfLight: { description: "Speed of light in vacuum", examples: ["speedOfLight"] }, gravitationConstant: { description: "Newtonian constant of gravitation", examples: ["gravitationConstant"] }, planckConstant: { description: "Planck constant", examples: ["planckConstant"] }, reducedPlanckConstant: { description: "Reduced Planck constant", examples: ["reducedPlanckConstant"] }, magneticConstant: { description: "Magnetic constant (vacuum permeability)", examples: ["magneticConstant"] }, electricConstant: { description: "Electric constant (vacuum permeability)", examples: ["electricConstant"] }, vacuumImpedance: { description: "Characteristic impedance of vacuum", examples: ["vacuumImpedance"] }, coulomb: { description: "Coulomb's constant. Deprecated in favor of coulombConstant", examples: ["coulombConstant"] }, coulombConstant: { description: "Coulomb's constant", examples: ["coulombConstant"] }, elementaryCharge: { description: "Elementary charge", examples: ["elementaryCharge"] }, bohrMagneton: { description: "Bohr magneton", examples: ["bohrMagneton"] }, conductanceQuantum: { description: "Conductance quantum", examples: ["conductanceQuantum"] }, inverseConductanceQuantum: { description: "Inverse conductance quantum", examples: ["inverseConductanceQuantum"] }, magneticFluxQuantum: { description: "Magnetic flux quantum", examples: ["magneticFluxQuantum"] }, nuclearMagneton: { description: "Nuclear magneton", examples: ["nuclearMagneton"] }, klitzing: { description: "Von Klitzing constant", examples: ["klitzing"] }, bohrRadius: { description: "Bohr radius", examples: ["bohrRadius"] }, classicalElectronRadius: { description: "Classical electron radius", examples: ["classicalElectronRadius"] }, electronMass: { description: "Electron mass", examples: ["electronMass"] }, fermiCoupling: { description: "Fermi coupling constant", examples: ["fermiCoupling"] }, fineStructure: { description: "Fine-structure constant", examples: ["fineStructure"] }, hartreeEnergy: { description: "Hartree energy", examples: ["hartreeEnergy"] }, protonMass: { description: "Proton mass", examples: ["protonMass"] }, deuteronMass: { description: "Deuteron Mass", examples: ["deuteronMass"] }, neutronMass: { description: "Neutron mass", examples: ["neutronMass"] }, quantumOfCirculation: { description: "Quantum of circulation", examples: ["quantumOfCirculation"] }, rydberg: { description: "Rydberg constant", examples: ["rydberg"] }, thomsonCrossSection: { description: "Thomson cross section", examples: ["thomsonCrossSection"] }, weakMixingAngle: { description: "Weak mixing angle", examples: ["weakMixingAngle"] }, efimovFactor: { description: "Efimov factor", examples: ["efimovFactor"] }, atomicMass: { description: "Atomic mass constant", examples: ["atomicMass"] }, avogadro: { description: "Avogadro's number", examples: ["avogadro"] }, boltzmann: { description: "Boltzmann constant", examples: ["boltzmann"] }, faraday: { description: "Faraday constant", examples: ["faraday"] }, firstRadiation: { description: "First radiation constant", examples: ["firstRadiation"] }, loschmidt: { description: "Loschmidt constant at T=273.15 K and p=101.325 kPa", examples: ["loschmidt"] }, gasConstant: { description: "Gas constant", examples: ["gasConstant"] }, molarPlanckConstant: { description: "Molar Planck constant", examples: ["molarPlanckConstant"] }, molarVolume: { description: "Molar volume of an ideal gas at T=273.15 K and p=101.325 kPa", examples: ["molarVolume"] }, sackurTetrode: { description: "Sackur-Tetrode constant at T=1 K and p=101.325 kPa", examples: ["sackurTetrode"] }, secondRadiation: { description: "Second radiation constant", examples: ["secondRadiation"] }, stefanBoltzmann: { description: "Stefan-Boltzmann constant", examples: ["stefanBoltzmann"] }, wienDisplacement: { description: "Wien displacement law constant", examples: ["wienDisplacement"] }, molarMass: { description: "Molar mass constant", examples: ["molarMass"] }, molarMassC12: { description: "Molar mass constant of carbon-12", examples: ["molarMassC12"] }, gravity: { description: "Standard acceleration of gravity (standard acceleration of free-fall on Earth)", examples: ["gravity"] }, planckLength: { description: "Planck length", examples: ["planckLength"] }, planckMass: { description: "Planck mass", examples: ["planckMass"] }, planckTime: { description: "Planck time", examples: ["planckTime"] }, planckCharge: { description: "Planck charge", examples: ["planckCharge"] }, planckTemperature: { description: "Planck temperature", examples: ["planckTemperature"] }, derivative: { name: "derivative", category: "Algebra", syntax: ["derivative(expr, variable)", "derivative(expr, variable, {simplify: boolean})"], description: "Takes the derivative of an expression expressed in parser Nodes. The derivative will be taken over the supplied variable in the second parameter. If there are multiple variables in the expression, it will return a partial derivative.", examples: ['derivative("2x^3", "x")', 'derivative("2x^3", "x", {simplify: false})', 'derivative("2x^2 + 3x + 4", "x")', 'derivative("sin(2x)", "x")', 'f = parse("x^2 + x")', 'x = parse("x")', "df = derivative(f, x)", "df.evaluate({x: 3})"], seealso: ["simplify", "parse", "evaluate"] }, lsolve: { name: "lsolve", category: "Algebra", syntax: ["x=lsolve(L, b)"], description: "Finds one solution of the linear system L * x = b where L is an [n x n] lower triangular matrix and b is a [n] column vector.", examples: ["a = [-2, 3; 2, 1]", "b = [11, 9]", "x = lsolve(a, b)"], seealso: ["lsolveAll", "lup", "lusolve", "usolve", "matrix", "sparse"] }, lsolveAll: { name: "lsolveAll", category: "Algebra", syntax: ["x=lsolveAll(L, b)"], description: "Finds all solutions of the linear system L * x = b where L is an [n x n] lower triangular matrix and b is a [n] column vector.", examples: ["a = [-2, 3; 2, 1]", "b = [11, 9]", "x = lsolve(a, b)"], seealso: ["lsolve", "lup", "lusolve", "usolve", "matrix", "sparse"] }, lup: { name: "lup", category: "Algebra", syntax: ["lup(m)"], description: "Calculate the Matrix LU decomposition with partial pivoting. Matrix A is decomposed in three matrices (L, U, P) where P * A = L * U", examples: ["lup([[2, 1], [1, 4]])", "lup(matrix([[2, 1], [1, 4]]))", "lup(sparse([[2, 1], [1, 4]]))"], seealso: ["lusolve", "lsolve", "usolve", "matrix", "sparse", "slu", "qr"] }, lusolve: { name: "lusolve", category: "Algebra", syntax: ["x=lusolve(A, b)", "x=lusolve(lu, b)"], description: "Solves the linear system A * x = b where A is an [n x n] matrix and b is a [n] column vector.", examples: ["a = [-2, 3; 2, 1]", "b = [11, 9]", "x = lusolve(a, b)"], seealso: ["lup", "slu", "lsolve", "usolve", "matrix", "sparse"] }, leafCount: { name: "leafCount", category: "Algebra", syntax: ["leafCount(expr)"], description: "Computes the number of leaves in the parse tree of the given expression", examples: ['leafCount("e^(i*pi)-1")', 'leafCount(parse("{a: 22/7, b: 10^(1/2)}"))'], seealso: ["simplify"] }, polynomialRoot: { name: "polynomialRoot", category: "Algebra", syntax: ["x=polynomialRoot(-6, 3)", "x=polynomialRoot(4, -4, 1)", "x=polynomialRoot(-8, 12, -6, 1)"], description: "Finds the roots of a univariate polynomial given by its coefficients starting from constant, linear, and so on, increasing in degree.", examples: ["a = polynomialRoot(-6, 11, -6, 1)"], seealso: ["cbrt", "sqrt"] }, resolve: { name: "resolve", category: "Algebra", syntax: ["resolve(node, scope)"], description: "Recursively substitute variables in an expression tree.", examples: ['resolve(parse("1 + x"), { x: 7 })', 'resolve(parse("size(text)"), { text: "Hello World" })', 'resolve(parse("x + y"), { x: parse("3z") })', 'resolve(parse("3x"), { x: parse("y+z"), z: parse("w^y") })'], seealso: ["simplify", "evaluate"], mayThrow: ["ReferenceError"] }, simplify: { name: "simplify", category: "Algebra", syntax: ["simplify(expr)", "simplify(expr, rules)"], description: "Simplify an expression tree.", examples: ['simplify("3 + 2 / 4")', 'simplify("2x + x")', 'f = parse("x * (x + 2 + x)")', "simplified = simplify(f)", "simplified.evaluate({x: 2})"], seealso: ["simplifyCore", "derivative", "evaluate", "parse", "rationalize", "resolve"] }, simplifyConstant: { name: "simplifyConstant", category: "Algebra", syntax: ["simplifyConstant(expr)", "simplifyConstant(expr, options)"], description: "Replace constant subexpressions of node with their values.", examples: ['simplifyConstant("(3-3)*x")', 'simplifyConstant(parse("z-cos(tau/8)"))'], seealso: ["simplify", "simplifyCore", "evaluate"] }, simplifyCore: { name: "simplifyCore", category: "Algebra", syntax: ["simplifyCore(node)"], description: "Perform simple one-pass simplifications on an expression tree.", examples: ['simplifyCore(parse("0*x"))', 'simplifyCore(parse("(x+0)*2"))'], seealso: ["simplify", "simplifyConstant", "evaluate"] }, symbolicEqual: { name: "symbolicEqual", category: "Algebra", syntax: ["symbolicEqual(expr1, expr2)", "symbolicEqual(expr1, expr2, options)"], description: "Returns true if the difference of the expressions simplifies to 0", examples: ['symbolicEqual("x*y","y*x")', 'symbolicEqual("abs(x^2)", "x^2")', 'symbolicEqual("abs(x)", "x", {context: {abs: {trivial: true}}})'], seealso: ["simplify", "evaluate"] }, rationalize: { name: "rationalize", category: "Algebra", syntax: ["rationalize(expr)", "rationalize(expr, scope)", "rationalize(expr, scope, detailed)"], description: "Transform a rationalizable expression in a rational fraction. If rational fraction is one variable polynomial then converts the numerator and denominator in canonical form, with decreasing exponents, returning the coefficients of numerator.", examples: ['rationalize("2x/y - y/(x+1)")', 'rationalize("2x/y - y/(x+1)", true)'], seealso: ["simplify"] }, slu: { name: "slu", category: "Algebra", syntax: ["slu(A, order, threshold)"], description: "Calculate the Matrix LU decomposition with full pivoting. Matrix A is decomposed in two matrices (L, U) and two permutation vectors (pinv, q) where P * A * Q = L * U", examples: ["slu(sparse([4.5, 0, 3.2, 0; 3.1, 2.9, 0, 0.9; 0, 1.7, 3, 0; 3.5, 0.4, 0, 1]), 1, 0.001)"], seealso: ["lusolve", "lsolve", "usolve", "matrix", "sparse", "lup", "qr"] }, usolve: { name: "usolve", category: "Algebra", syntax: ["x=usolve(U, b)"], description: "Finds one solution of the linear system U * x = b where U is an [n x n] upper triangular matrix and b is a [n] column vector.", examples: ["x=usolve(sparse([1, 1, 1, 1; 0, 1, 1, 1; 0, 0, 1, 1; 0, 0, 0, 1]), [1; 2; 3; 4])"], seealso: ["usolveAll", "lup", "lusolve", "lsolve", "matrix", "sparse"] }, usolveAll: { name: "usolveAll", category: "Algebra", syntax: ["x=usolve(U, b)"], description: "Finds all solutions of the linear system U * x = b where U is an [n x n] upper triangular matrix and b is a [n] column vector.", examples: ["x=usolve(sparse([1, 1, 1, 1; 0, 1, 1, 1; 0, 0, 1, 1; 0, 0, 0, 1]), [1; 2; 3; 4])"], seealso: ["usolve", "lup", "lusolve", "lsolve", "matrix", "sparse"] }, qr: { name: "qr", category: "Algebra", syntax: ["qr(A)"], description: "Calculates the Matrix QR decomposition. Matrix `A` is decomposed in two matrices (`Q`, `R`) where `Q` is an orthogonal matrix and `R` is an upper triangular matrix.", examples: ["qr([[1, -1,  4], [1,  4, -2], [1,  4,  2], [1,  -1, 0]])"], seealso: ["lup", "slu", "matrix"] }, abs: { name: "abs", category: "Arithmetic", syntax: ["abs(x)"], description: "Compute the absolute value.", examples: ["abs(3.5)", "abs(-4.2)"], seealso: ["sign"] }, add: { name: "add", category: "Operators", syntax: ["x + y", "add(x, y)"], description: "Add two values.", examples: ["a = 2.1 + 3.6", "a - 3.6", "3 + 2i", "3 cm + 2 inch", '"2.3" + "4"'], seealso: ["subtract"] }, cbrt: { name: "cbrt", category: "Arithmetic", syntax: ["cbrt(x)", "cbrt(x, allRoots)"], description: "Compute the cubic root value. If x = y * y * y, then y is the cubic root of x. When `x` is a number or complex number, an optional second argument `allRoots` can be provided to return all three cubic roots. If not provided, the principal root is returned", examples: ["cbrt(64)", "cube(4)", "cbrt(-8)", "cbrt(2 + 3i)", "cbrt(8i)", "cbrt(8i, true)", "cbrt(27 m^3)"], seealso: ["square", "sqrt", "cube", "multiply"] }, ceil: { name: "ceil", category: "Arithmetic", syntax: ["ceil(x)", "ceil(x, n)", "ceil(unit, valuelessUnit)", "ceil(unit, n, valuelessUnit)"], description: "Round a value towards plus infinity. If x is complex, both real and imaginary part are rounded towards plus infinity.", examples: ["ceil(3.2)", "ceil(3.8)", "ceil(-4.2)", "ceil(3.241cm, cm)", "ceil(3.241cm, 2, cm)"], seealso: ["floor", "fix", "round"] }, cube: { name: "cube", category: "Arithmetic", syntax: ["cube(x)"], description: "Compute the cube of a value. The cube of x is x * x * x.", examples: ["cube(2)", "2^3", "2 * 2 * 2"], seealso: ["multiply", "square", "pow"] }, divide: { name: "divide", category: "Operators", syntax: ["x / y", "divide(x, y)"], description: "Divide two values.", examples: ["a = 2 / 3", "a * 3", "4.5 / 2", "3 + 4 / 2", "(3 + 4) / 2", "18 km / 4.5"], seealso: ["multiply"] }, dotDivide: { name: "dotDivide", category: "Operators", syntax: ["x ./ y", "dotDivide(x, y)"], description: "Divide two values element wise.", examples: ["a = [1, 2, 3; 4, 5, 6]", "b = [2, 1, 1; 3, 2, 5]", "a ./ b"], seealso: ["multiply", "dotMultiply", "divide"] }, dotMultiply: { name: "dotMultiply", category: "Operators", syntax: ["x .* y", "dotMultiply(x, y)"], description: "Multiply two values element wise.", examples: ["a = [1, 2, 3; 4, 5, 6]", "b = [2, 1, 1; 3, 2, 5]", "a .* b"], seealso: ["multiply", "divide", "dotDivide"] }, dotPow: { name: "dotPow", category: "Operators", syntax: ["x .^ y", "dotPow(x, y)"], description: "Calculates the power of x to y element wise.", examples: ["a = [1, 2, 3; 4, 5, 6]", "a .^ 2"], seealso: ["pow"] }, exp: { name: "exp", category: "Arithmetic", syntax: ["exp(x)"], description: "Calculate the exponent of a value.", examples: ["exp(1.3)", "e ^ 1.3", "log(exp(1.3))", "x = 2.4", "(exp(i*x) == cos(x) + i*sin(x))   # Euler's formula"], seealso: ["expm", "expm1", "pow", "log"] }, expm: { name: "expm", category: "Arithmetic", syntax: ["exp(x)"], description: "Compute the matrix exponential, expm(A) = e^A. The matrix must be square. Not to be confused with exp(a), which performs element-wise exponentiation.", examples: ["expm([[0,2],[0,0]])"], seealso: ["exp"] }, expm1: { name: "expm1", category: "Arithmetic", syntax: ["expm1(x)"], description: "Calculate the value of subtracting 1 from the exponential value.", examples: ["expm1(2)", "pow(e, 2) - 1", "log(expm1(2) + 1)"], seealso: ["exp", "pow", "log"] }, fix: { name: "fix", category: "Arithmetic", syntax: ["fix(x)", "fix(x, n)", "fix(unit, valuelessUnit)", "fix(unit, n, valuelessUnit)"], description: "Round a value towards zero. If x is complex, both real and imaginary part are rounded towards zero.", examples: ["fix(3.2)", "fix(3.8)", "fix(-4.2)", "fix(-4.8)", "fix(3.241cm, cm)", "fix(3.241cm, 2, cm)"], seealso: ["ceil", "floor", "round"] }, floor: { name: "floor", category: "Arithmetic", syntax: ["floor(x)", "floor(x, n)", "floor(unit, valuelessUnit)", "floor(unit, n, valuelessUnit)"], description: "Round a value towards minus infinity.If x is complex, both real and imaginary part are rounded towards minus infinity.", examples: ["floor(3.2)", "floor(3.8)", "floor(-4.2)", "floor(3.241cm, cm)", "floor(3.241cm, 2, cm)"], seealso: ["ceil", "fix", "round"] }, gcd: { name: "gcd", category: "Arithmetic", syntax: ["gcd(a, b)", "gcd(a, b, c, ...)"], description: "Compute the greatest common divisor.", examples: ["gcd(8, 12)", "gcd(-4, 6)", "gcd(25, 15, -10)"], seealso: ["lcm", "xgcd"] }, hypot: { name: "hypot", category: "Arithmetic", syntax: ["hypot(a, b, c, ...)", "hypot([a, b, c, ...])"], description: "Calculate the hypotenuse of a list with values.", examples: ["hypot(3, 4)", "sqrt(3^2 + 4^2)", "hypot(-2)", "hypot([3, 4, 5])"], seealso: ["abs", "norm"] }, lcm: { name: "lcm", category: "Arithmetic", syntax: ["lcm(x, y)"], description: "Compute the least common multiple.", examples: ["lcm(4, 6)", "lcm(6, 21)", "lcm(6, 21, 5)"], seealso: ["gcd"] }, log: { name: "log", category: "Arithmetic", syntax: ["log(x)", "log(x, base)"], description: "Compute the logarithm of a value. If no base is provided, the natural logarithm of x is calculated. If base if provided, the logarithm is calculated for the specified base. log(x, base) is defined as log(x) / log(base).", examples: ["log(3.5)", "a = log(2.4)", "exp(a)", "10 ^ 4", "log(10000, 10)", "log(10000) / log(10)", "b = log(1024, 2)", "2 ^ b"], seealso: ["exp", "log1p", "log2", "log10"] }, log2: { name: "log2", category: "Arithmetic", syntax: ["log2(x)"], description: "Calculate the 2-base of a value. This is the same as calculating `log(x, 2)`.", examples: ["log2(0.03125)", "log2(16)", "log2(16) / log2(2)", "pow(2, 4)"], seealso: ["exp", "log1p", "log", "log10"] }, log1p: { name: "log1p", category: "Arithmetic", syntax: ["log1p(x)", "log1p(x, base)"], description: "Calculate the logarithm of a `value+1`", examples: ["log1p(2.5)", "exp(log1p(1.4))", "pow(10, 4)", "log1p(9999, 10)", "log1p(9999) / log(10)"], seealso: ["exp", "log", "log2", "log10"] }, log10: { name: "log10", category: "Arithmetic", syntax: ["log10(x)"], description: "Compute the 10-base logarithm of a value.", examples: ["log10(0.00001)", "log10(10000)", "10 ^ 4", "log(10000) / log(10)", "log(10000, 10)"], seealso: ["exp", "log"] }, mod: { name: "mod", category: "Operators", syntax: ["x % y", "x mod y", "mod(x, y)"], description: "Calculates the modulus, the remainder of an integer division.", examples: ["7 % 3", "11 % 2", "10 mod 4", "isOdd(x) = x % 2", "isOdd(2)", "isOdd(3)"], seealso: ["divide"] }, multiply: { name: "multiply", category: "Operators", syntax: ["x * y", "multiply(x, y)"], description: "multiply two values.", examples: ["a = 2.1 * 3.4", "a / 3.4", "2 * 3 + 4", "2 * (3 + 4)", "3 * 2.1 km"], seealso: ["divide"] }, norm: { name: "norm", category: "Arithmetic", syntax: ["norm(x)", "norm(x, p)"], description: "Calculate the norm of a number, vector or matrix.", examples: ["abs(-3.5)", "norm(-3.5)", "norm(3 - 4i)", "norm([1, 2, -3], Infinity)", "norm([1, 2, -3], -Infinity)", "norm([3, 4], 2)", "norm([[1, 2], [3, 4]], 1)", 'norm([[1, 2], [3, 4]], "inf")', 'norm([[1, 2], [3, 4]], "fro")'] }, nthRoot: { name: "nthRoot", category: "Arithmetic", syntax: ["nthRoot(a)", "nthRoot(a, root)"], description: 'Calculate the nth root of a value. The principal nth root of a positive real number A, is the positive real solution of the equation "x^root = A".', examples: ["4 ^ 3", "nthRoot(64, 3)", "nthRoot(9, 2)", "sqrt(9)"], seealso: ["nthRoots", "pow", "sqrt"] }, nthRoots: { name: "nthRoots", category: "Arithmetic", syntax: ["nthRoots(A)", "nthRoots(A, root)"], description: 'Calculate the nth roots of a value. An nth root of a positive real number A, is a positive real solution of the equation "x^root = A". This function returns an array of complex values.', examples: ["nthRoots(1)", "nthRoots(1, 3)"], seealso: ["sqrt", "pow", "nthRoot"] }, pow: { name: "pow", category: "Operators", syntax: ["x ^ y", "pow(x, y)"], description: "Calculates the power of x to y, x^y.", examples: ["2^3", "2*2*2", "1 + e ^ (pi * i)", "pow([[1, 2], [4, 3]], 2)", "pow([[1, 2], [4, 3]], -1)"], seealso: ["multiply", "nthRoot", "nthRoots", "sqrt"] }, round: { name: "round", category: "Arithmetic", syntax: ["round(x)", "round(x, n)", "round(unit, valuelessUnit)", "round(unit, n, valuelessUnit)"], description: "round a value towards the nearest integer.If x is complex, both real and imaginary part are rounded towards the nearest integer. When n is specified, the value is rounded to n decimals.", examples: ["round(3.2)", "round(3.8)", "round(-4.2)", "round(-4.8)", "round(pi, 3)", "round(123.45678, 2)", "round(3.241cm, 2, cm)", "round([3.2, 3.8, -4.7])"], seealso: ["ceil", "floor", "fix"] }, sign: { name: "sign", category: "Arithmetic", syntax: ["sign(x)"], description: "Compute the sign of a value. The sign of a value x is 1 when x>0, -1 when x<0, and 0 when x=0.", examples: ["sign(3.5)", "sign(-4.2)", "sign(0)"], seealso: ["abs"] }, sqrt: { name: "sqrt", category: "Arithmetic", syntax: ["sqrt(x)"], description: "Compute the square root value. If x = y * y, then y is the square root of x.", examples: ["sqrt(25)", "5 * 5", "sqrt(-1)"], seealso: ["square", "sqrtm", "multiply", "nthRoot", "nthRoots", "pow"] }, sqrtm: { name: "sqrtm", category: "Arithmetic", syntax: ["sqrtm(x)"], description: "Calculate the principal square root of a square matrix. The principal square root matrix `X` of another matrix `A` is such that `X * X = A`.", examples: ["sqrtm([[33, 24], [48, 57]])"], seealso: ["sqrt", "abs", "square", "multiply"] }, square: { name: "square", category: "Arithmetic", syntax: ["square(x)"], description: "Compute the square of a value. The square of x is x * x.", examples: ["square(3)", "sqrt(9)", "3^2", "3 * 3"], seealso: ["multiply", "pow", "sqrt", "cube"] }, subtract: { name: "subtract", category: "Operators", syntax: ["x - y", "subtract(x, y)"], description: "subtract two values.", examples: ["a = 5.3 - 2", "a + 2", "2/3 - 1/6", "2 * 3 - 3", "2.1 km - 500m"], seealso: ["add"] }, unaryMinus: { name: "unaryMinus", category: "Operators", syntax: ["-x", "unaryMinus(x)"], description: "Inverse the sign of a value. Converts booleans and strings to numbers.", examples: ["-4.5", "-(-5.6)", '-"22"'], seealso: ["add", "subtract", "unaryPlus"] }, unaryPlus: { name: "unaryPlus", category: "Operators", syntax: ["+x", "unaryPlus(x)"], description: "Converts booleans and strings to numbers.", examples: ["+true", '+"2"'], seealso: ["add", "subtract", "unaryMinus"] }, xgcd: { name: "xgcd", category: "Arithmetic", syntax: ["xgcd(a, b)"], description: "Calculate the extended greatest common divisor for two values. The result is an array [d, x, y] with 3 entries, where d is the greatest common divisor, and d = x * a + y * b.", examples: ["xgcd(8, 12)", "gcd(8, 12)", "xgcd(36163, 21199)"], seealso: ["gcd", "lcm"] }, invmod: { name: "invmod", category: "Arithmetic", syntax: ["invmod(a, b)"], description: "Calculate the (modular) multiplicative inverse of a modulo b. Solution to the equation ax ≣ 1 (mod b)", examples: ["invmod(8, 12)", "invmod(7, 13)", "invmod(15151, 15122)"], seealso: ["gcd", "xgcd"] }, num: { name: "num", category: "Fraction", syntax: ["num(x)"], description: "Get the numerator of a fraction.", examples: ["num(fraction(2, 3))", "num(fraction(5, 8))"], seealso: ["den", "fraction"] }, den: { name: "den", category: "Fraction", syntax: ["den(x)"], description: "Get the denominator of a fraction.", examples: ["den(fraction(2, 3))", "den(fraction(5, 8))"], seealso: ["num", "fraction"] }, bitAnd: { name: "bitAnd", category: "Bitwise", syntax: ["x & y", "bitAnd(x, y)"], description: "Bitwise AND operation. Performs the logical AND operation on each pair of the corresponding bits of the two given values by multiplying them. If both bits in the compared position are 1, the bit in the resulting binary representation is 1, otherwise, the result is 0", examples: ["5 & 3", "bitAnd(53, 131)", "[1, 12, 31] & 42"], seealso: ["bitNot", "bitOr", "bitXor", "leftShift", "rightArithShift", "rightLogShift"] }, bitNot: { name: "bitNot", category: "Bitwise", syntax: ["~x", "bitNot(x)"], description: "Bitwise NOT operation. Performs a logical negation on each bit of the given value. Bits that are 0 become 1, and those that are 1 become 0.", examples: ["~1", "~2", "bitNot([2, -3, 4])"], seealso: ["bitAnd", "bitOr", "bitXor", "leftShift", "rightArithShift", "rightLogShift"] }, bitOr: { name: "bitOr", category: "Bitwise", syntax: ["x | y", "bitOr(x, y)"], description: "Bitwise OR operation. Performs the logical inclusive OR operation on each pair of corresponding bits of the two given values. The result in each position is 1 if the first bit is 1 or the second bit is 1 or both bits are 1, otherwise, the result is 0.", examples: ["5 | 3", "bitOr([1, 2, 3], 4)"], seealso: ["bitAnd", "bitNot", "bitXor", "leftShift", "rightArithShift", "rightLogShift"] }, bitXor: { name: "bitXor", category: "Bitwise", syntax: ["bitXor(x, y)"], description: "Bitwise XOR operation, exclusive OR. Performs the logical exclusive OR operation on each pair of corresponding bits of the two given values. The result in each position is 1 if only the first bit is 1 or only the second bit is 1, but will be 0 if both are 0 or both are 1.", examples: ["bitOr(1, 2)", "bitXor([2, 3, 4], 4)"], seealso: ["bitAnd", "bitNot", "bitOr", "leftShift", "rightArithShift", "rightLogShift"] }, leftShift: { name: "leftShift", category: "Bitwise", syntax: ["x << y", "leftShift(x, y)"], description: "Bitwise left logical shift of a value x by y number of bits.", examples: ["4 << 1", "8 >> 1"], seealso: ["bitAnd", "bitNot", "bitOr", "bitXor", "rightArithShift", "rightLogShift"] }, rightArithShift: { name: "rightArithShift", category: "Bitwise", syntax: ["x >> y", "rightArithShift(x, y)"], description: "Bitwise right arithmetic shift of a value x by y number of bits.", examples: ["8 >> 1", "4 << 1", "-12 >> 2"], seealso: ["bitAnd", "bitNot", "bitOr", "bitXor", "leftShift", "rightLogShift"] }, rightLogShift: { name: "rightLogShift", category: "Bitwise", syntax: ["x >>> y", "rightLogShift(x, y)"], description: "Bitwise right logical shift of a value x by y number of bits.", examples: ["8 >>> 1", "4 << 1", "-12 >>> 2"], seealso: ["bitAnd", "bitNot", "bitOr", "bitXor", "leftShift", "rightArithShift"] }, bellNumbers: { name: "bellNumbers", category: "Combinatorics", syntax: ["bellNumbers(n)"], description: "The Bell Numbers count the number of partitions of a set. A partition is a pairwise disjoint subset of S whose union is S. `bellNumbers` only takes integer arguments. The following condition must be enforced: n >= 0.", examples: ["bellNumbers(3)", "bellNumbers(8)"], seealso: ["stirlingS2"] }, catalan: { name: "catalan", category: "Combinatorics", syntax: ["catalan(n)"], description: "The Catalan Numbers enumerate combinatorial structures of many different types. catalan only takes integer arguments. The following condition must be enforced: n >= 0.", examples: ["catalan(3)", "catalan(8)"], seealso: ["bellNumbers"] }, composition: { name: "composition", category: "Combinatorics", syntax: ["composition(n, k)"], description: "The composition counts of n into k parts. composition only takes integer arguments. The following condition must be enforced: k <= n.", examples: ["composition(5, 3)"], seealso: ["combinations"] }, stirlingS2: { name: "stirlingS2", category: "Combinatorics", syntax: ["stirlingS2(n, k)"], description: "The Stirling numbers of the second kind, counts the number of ways to partition a set of n labelled objects into k nonempty unlabelled subsets. `stirlingS2` only takes integer arguments. The following condition must be enforced: k <= n. If n = k or k = 1, then s(n,k) = 1.", examples: ["stirlingS2(5, 3)"], seealso: ["bellNumbers", "bernoulli"] }, config: { name: "config", category: "Core", syntax: ["config()", "config(options)"], description: "Get configuration or change configuration.", examples: ["config()", "1/3 + 1/4", 'config({number: "Fraction"})', "1/3 + 1/4"], seealso: [] }, import: { name: "import", category: "Core", syntax: ["import(functions)", "import(functions, options)"], description: "Import functions or constants from an object.", examples: ["import({myFn: f(x)=x^2, myConstant: 32 })", "myFn(2)", "myConstant"], seealso: [] }, typed: { name: "typed", category: "Core", syntax: ["typed(signatures)", "typed(name, signatures)"], description: "Create a typed function.", examples: ['double = typed({ "number": f(x)=x+x, "string": f(x)=concat(x,x) })', "double(2)", 'double("hello")'], seealso: [] }, arg: { name: "arg", category: "Complex", syntax: ["arg(x)"], description: "Compute the argument of a complex value. If x = a+bi, the argument is computed as atan2(b, a).", examples: ["arg(2 + 2i)", "atan2(3, 2)", "arg(2 + 3i)"], seealso: ["re", "im", "conj", "abs"] }, conj: { name: "conj", category: "Complex", syntax: ["conj(x)"], description: "Compute the complex conjugate of a complex value. If x = a+bi, the complex conjugate is a-bi.", examples: ["conj(2 + 3i)", "conj(2 - 3i)", "conj(-5.2i)"], seealso: ["re", "im", "abs", "arg"] }, re: { name: "re", category: "Complex", syntax: ["re(x)"], description: "Get the real part of a complex number.", examples: ["re(2 + 3i)", "im(2 + 3i)", "re(-5.2i)", "re(2.4)"], seealso: ["im", "conj", "abs", "arg"] }, im: { name: "im", category: "Complex", syntax: ["im(x)"], description: "Get the imaginary part of a complex number.", examples: ["im(2 + 3i)", "re(2 + 3i)", "im(-5.2i)", "im(2.4)"], seealso: ["re", "conj", "abs", "arg"] }, evaluate: { name: "evaluate", category: "Expression", syntax: ["evaluate(expression)", "evaluate(expression, scope)", "evaluate([expr1, expr2, expr3, ...])", "evaluate([expr1, expr2, expr3, ...], scope)"], description: "Evaluate an expression or an array with expressions.", examples: ['evaluate("2 + 3")', 'evaluate("sqrt(16)")', 'evaluate("2 inch to cm")', 'evaluate("sin(x * pi)", { "x": 1/2 })', 'evaluate(["width=2", "height=4","width*height"])'], seealso: ["parser", "parse", "compile"] }, help: { name: "help", category: "Expression", syntax: ["help(object)", "help(string)"], description: "Display documentation on a function or data type.", examples: ["help(sqrt)", 'help("complex")'], seealso: [] }, parse: { name: "parse", category: "Expression", syntax: ["parse(expr)", "parse(expr, options)", "parse([expr1, expr2, expr3, ...])", "parse([expr1, expr2, expr3, ...], options)"], description: "Parse an expression. Returns a node tree, which can be evaluated by invoking node.evaluate() or transformed into a functional object via node.compile().", examples: ['node1 = parse("sqrt(3^2 + 4^2)")', "node1.evaluate()", "code1 = node1.compile()", "code1.evaluate()", "scope = {a: 3, b: 4}", 'node2 = parse("a * b")', "node2.evaluate(scope)", "code2 = node2.compile()", "code2.evaluate(scope)"], seealso: ["parser", "evaluate", "compile"] }, parser: { name: "parser", category: "Expression", syntax: ["parser()"], description: "Create a parser object that keeps a context of variables and their values, allowing the evaluation of expressions in that context.", examples: ["myParser = parser()", 'myParser.evaluate("sqrt(3^2 + 4^2)")', 'myParser.set("x", 3)', 'myParser.evaluate("y = x + 3")', 'myParser.evaluate(["y = x + 3", "y = y + 1"])', 'myParser.get("y")'], seealso: ["evaluate", "parse", "compile"] }, compile: { name: "compile", category: "Expression", syntax: ["compile(expr) ", "compile([expr1, expr2, expr3, ...])"], description: "Parse and compile an expression. Returns a an object with a function evaluate([scope]) to evaluate the compiled expression.", examples: ['code1 = compile("sqrt(3^2 + 4^2)")', "code1.evaluate() ", 'code2 = compile("a * b")', "code2.evaluate({a: 3, b: 4})"], seealso: ["parser", "parse", "evaluate"] }, distance: { name: "distance", category: "Geometry", syntax: ["distance([x1, y1], [x2, y2])", "distance([[x1, y1], [x2, y2]])"], description: "Calculates the Euclidean distance between two points.", examples: ["distance([0,0], [4,4])", "distance([[0,0], [4,4]])"], seealso: [] }, intersect: { name: "intersect", category: "Geometry", syntax: ["intersect(expr1, expr2, expr3, expr4)", "intersect(expr1, expr2, expr3)"], description: "Computes the intersection point of lines and/or planes.", examples: ["intersect([0, 0], [10, 10], [10, 0], [0, 10])", "intersect([1, 0, 1],  [4, -2, 2], [1, 1, 1, 6])"], seealso: [] }, and: { name: "and", category: "Logical", syntax: ["x and y", "and(x, y)"], description: "Logical and. Test whether two values are both defined with a nonzero/nonempty value.", examples: ["true and false", "true and true", "2 and 4"], seealso: ["not", "or", "xor"] }, not: { name: "not", category: "Logical", syntax: ["not x", "not(x)"], description: "Logical not. Flips the boolean value of given argument.", examples: ["not true", "not false", "not 2", "not 0"], seealso: ["and", "or", "xor"] }, nullish: { name: "nullish", category: "Logical", syntax: ["x ?? y", "nullish(x, y)"], description: "Nullish coalescing operator. Returns the right-hand operand when the left-hand operand is null or undefined, and otherwise returns the left-hand operand.", examples: ["null ?? 42", "undefined ?? 42", "0 ?? 42", "false ?? 42", "null ?? undefined ?? 42"], seealso: ["and", "or", "not"] }, or: { name: "or", category: "Logical", syntax: ["x or y", "or(x, y)"], description: "Logical or. Test if at least one value is defined with a nonzero/nonempty value.", examples: ["true or false", "false or false", "0 or 4"], seealso: ["not", "and", "xor"] }, xor: { name: "xor", category: "Logical", syntax: ["x xor y", "xor(x, y)"], description: "Logical exclusive or, xor. Test whether one and only one value is defined with a nonzero/nonempty value.", examples: ["true xor false", "false xor false", "true xor true", "0 xor 4"], seealso: ["not", "and", "or"] }, mapSlices: { name: "mapSlices", category: "Matrix", syntax: ["mapSlices(A, dim, callback)"], description: "Generate a matrix one dimension less than A by applying callback to each slice of A along dimension dim.", examples: ["A = [[1, 2], [3, 4]]", "mapSlices(A, 1, sum)", "mapSlices(A, 2, prod)"], seealso: ["map", "forEach"] }, concat: { name: "concat", category: "Matrix", syntax: ["concat(A, B, C, ...)", "concat(A, B, C, ..., dim)"], description: "Concatenate matrices. By default, the matrices are concatenated by the last dimension. The dimension on which to concatenate can be provided as last argument.", examples: ["A = [1, 2; 5, 6]", "B = [3, 4; 7, 8]", "concat(A, B)", "concat(A, B, 1)", "concat(A, B, 2)"], seealso: ["det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, count: { name: "count", category: "Matrix", syntax: ["count(x)"], description: "Count the number of elements of a matrix, array or string.", examples: ["a = [1, 2; 3, 4; 5, 6]", "count(a)", "size(a)", 'count("hello world")'], seealso: ["size"] }, cross: { name: "cross", category: "Matrix", syntax: ["cross(A, B)"], description: "Calculate the cross product for two vectors in three dimensional space.", examples: ["cross([1, 1, 0],  [0, 1, 1])", "cross([3, -3, 1], [4, 9, 2])", "cross([2, 3, 4],  [5, 6, 7])"], seealso: ["multiply", "dot"] }, column: { name: "column", category: "Matrix", syntax: ["column(x, index)"], description: "Return a column from a matrix or array.", examples: ["A = [[1, 2], [3, 4]]", "column(A, 1)", "column(A, 2)"], seealso: ["row", "matrixFromColumns"] }, ctranspose: { name: "ctranspose", category: "Matrix", syntax: ["x'", "ctranspose(x)"], description: "Complex Conjugate and Transpose a matrix", examples: ["a = [1, 2, 3; 4, 5, 6]", "a'", "ctranspose(a)"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "zeros"] }, det: { name: "det", category: "Matrix", syntax: ["det(x)"], description: "Calculate the determinant of a matrix", examples: ["det([1, 2; 3, 4])", "det([-2, 2, 3; -1, 1, 3; 2, 0, -1])"], seealso: ["concat", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, diag: { name: "diag", category: "Matrix", syntax: ["diag(x)", "diag(x, k)"], description: "Create a diagonal matrix or retrieve the diagonal of a matrix. When x is a vector, a matrix with the vector values on the diagonal will be returned. When x is a matrix, a vector with the diagonal values of the matrix is returned. When k is provided, the k-th diagonal will be filled in or retrieved, if k is positive, the values are placed on the super diagonal. When k is negative, the values are placed on the sub diagonal.", examples: ["diag(1:3)", "diag(1:3, 1)", "a = [1, 2, 3; 4, 5, 6; 7, 8, 9]", "diag(a)"], seealso: ["concat", "det", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, diff: { name: "diff", category: "Matrix", syntax: ["diff(arr)", "diff(arr, dim)"], description: ["Create a new matrix or array with the difference of the passed matrix or array.", "Dim parameter is optional and used to indicate the dimension of the array/matrix to apply the difference", "If no dimension parameter is passed it is assumed as dimension 0", "Dimension is zero-based in javascript and one-based in the parser", "Arrays must be 'rectangular' meaning arrays like [1, 2]", "If something is passed as a matrix it will be returned as a matrix but other than that all matrices are converted to arrays"], examples: ["A = [1, 2, 4, 7, 0]", "diff(A)", "diff(A, 1)", "B = [[1, 2], [3, 4]]", "diff(B)", "diff(B, 1)", "diff(B, 2)", "diff(B, bignumber(2))", "diff([[1, 2], matrix([3, 4])], 2)"], seealso: ["subtract", "partitionSelect"] }, dot: { name: "dot", category: "Matrix", syntax: ["dot(A, B)", "A * B"], description: "Calculate the dot product of two vectors. The dot product of A = [a1, a2, a3, ..., an] and B = [b1, b2, b3, ..., bn] is defined as dot(A, B) = a1 * b1 + a2 * b2 + a3 * b3 + ... + an * bn", examples: ["dot([2, 4, 1], [2, 2, 3])", "[2, 4, 1] * [2, 2, 3]"], seealso: ["multiply", "cross"] }, getMatrixDataType: { name: "getMatrixDataType", category: "Matrix", syntax: ["getMatrixDataType(x)"], description: 'Find the data type of all elements in a matrix or array, for example "number" if all items are a number and "Complex" if all values are complex numbers. If a matrix contains more than one data type, it will return "mixed".', examples: ["getMatrixDataType([1, 2, 3])", "getMatrixDataType([[5 cm], [2 inch]])", 'getMatrixDataType([1, "text"])', "getMatrixDataType([1, bignumber(4)])"], seealso: ["matrix", "sparse", "typeOf"] }, identity: { name: "identity", category: "Matrix", syntax: ["identity(n)", "identity(m, n)", "identity([m, n])"], description: "Returns the identity matrix with size m-by-n. The matrix has ones on the diagonal and zeros elsewhere.", examples: ["identity(3)", "identity(3, 5)", "a = [1, 2, 3; 4, 5, 6]", "identity(size(a))"], seealso: ["concat", "det", "diag", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, filter: { name: "filter", category: "Matrix", syntax: ["filter(x, test)"], description: "Filter items in a matrix.", examples: ["isPositive(x) = x > 0", "filter([6, -2, -1, 4, 3], isPositive)", "filter([6, -2, 0, 1, 0], x != 0)"], seealso: ["sort", "map", "forEach"] }, flatten: { name: "flatten", category: "Matrix", syntax: ["flatten(x)"], description: "Flatten a multi dimensional matrix into a single dimensional matrix.", examples: ["a = [1, 2, 3; 4, 5, 6]", "size(a)", "b = flatten(a)", "size(b)"], seealso: ["concat", "resize", "size", "squeeze"] }, forEach: { name: "forEach", category: "Matrix", syntax: ["forEach(x, callback)"], description: "Iterates over all elements of a matrix/array, and executes the given callback function.", examples: ["numberOfPets = {}", "addPet(n) = numberOfPets[n] = (numberOfPets[n] ? numberOfPets[n]:0 ) + 1;", 'forEach(["Dog","Cat","Cat"], addPet)', "numberOfPets"], seealso: ["map", "sort", "filter"] }, inv: { name: "inv", category: "Matrix", syntax: ["inv(x)"], description: "Calculate the inverse of a matrix", examples: ["inv([1, 2; 3, 4])", "inv(4)", "1 / 4"], seealso: ["concat", "det", "diag", "identity", "ones", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, pinv: { name: "pinv", category: "Matrix", syntax: ["pinv(x)"], description: "Calculate the Moore–Penrose inverse of a matrix", examples: ["pinv([1, 2; 3, 4])", "pinv([[1, 0], [0, 1], [0, 1]])", "pinv(4)"], seealso: ["inv"] }, eigs: { name: "eigs", category: "Matrix", syntax: ["eigs(x)"], description: "Calculate the eigenvalues and optionally eigenvectors of a square matrix", examples: ["eigs([[5, 2.3], [2.3, 1]])", "eigs([[1, 2, 3], [4, 5, 6], [7, 8, 9]], { precision: 1e-6, eigenvectors: false })"], seealso: ["inv"] }, kron: { name: "kron", category: "Matrix", syntax: ["kron(x, y)"], description: "Calculates the Kronecker product of 2 matrices or vectors.", examples: ["kron([[1, 0], [0, 1]], [[1, 2], [3, 4]])", "kron([1,1], [2,3,4])"], seealso: ["multiply", "dot", "cross"] }, matrixFromFunction: { name: "matrixFromFunction", category: "Matrix", syntax: ["matrixFromFunction(size, fn)", "matrixFromFunction(size, fn, format)", "matrixFromFunction(size, fn, format, datatype)", "matrixFromFunction(size, format, fn)", "matrixFromFunction(size, format, datatype, fn)"], description: "Create a matrix by evaluating a generating function at each index.", examples: ["f(I) = I[1] - I[2]", "matrixFromFunction([3,3], f)", "g(I) = I[1] - I[2] == 1 ? 4 : 0", 'matrixFromFunction([100, 100], "sparse", g)', "matrixFromFunction([5], random)"], seealso: ["matrix", "matrixFromRows", "matrixFromColumns", "zeros"] }, matrixFromRows: { name: "matrixFromRows", category: "Matrix", syntax: ["matrixFromRows(...arr)", "matrixFromRows(row1, row2)", "matrixFromRows(row1, row2, row3)"], description: "Create a dense matrix from vectors as individual rows.", examples: ["matrixFromRows([1, 2, 3], [[4],[5],[6]])"], seealso: ["matrix", "matrixFromColumns", "matrixFromFunction", "zeros"] }, matrixFromColumns: { name: "matrixFromColumns", category: "Matrix", syntax: ["matrixFromColumns(...arr)", "matrixFromColumns(row1, row2)", "matrixFromColumns(row1, row2, row3)"], description: "Create a dense matrix from vectors as individual columns.", examples: ["matrixFromColumns([1, 2, 3], [[4],[5],[6]])"], seealso: ["matrix", "matrixFromRows", "matrixFromFunction", "zeros"] }, map: { name: "map", category: "Matrix", syntax: ["map(x, callback)", "map(x, y, ..., callback)"], description: "Create a new matrix or array with the results of the callback function executed on each entry of the matrix/array or the matrices/arrays.", examples: ["map([1, 2, 3], square)", "map([1, 2], [3, 4], f(a,b) = a + b)"], seealso: ["filter", "forEach"] }, ones: { name: "ones", category: "Matrix", syntax: ["ones(m)", "ones(m, n)", "ones(m, n, p, ...)", "ones([m])", "ones([m, n])", "ones([m, n, p, ...])"], description: "Create a matrix containing ones.", examples: ["ones(3)", "ones(3, 5)", "ones([2,3]) * 4.5", "a = [1, 2, 3; 4, 5, 6]", "ones(size(a))"], seealso: ["concat", "det", "diag", "identity", "inv", "range", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, partitionSelect: { name: "partitionSelect", category: "Matrix", syntax: ["partitionSelect(x, k)", "partitionSelect(x, k, compare)"], description: "Partition-based selection of an array or 1D matrix. Will find the kth smallest value, and mutates the input array. Uses Quickselect.", examples: ["partitionSelect([5, 10, 1], 2)", 'partitionSelect(["C", "B", "A", "D"], 1, compareText)', "arr = [5, 2, 1]", "partitionSelect(arr, 0) # returns 1, arr is now: [1, 2, 5]", "arr", "partitionSelect(arr, 1, 'desc') # returns 2, arr is now: [5, 2, 1]", "arr"], seealso: ["sort"] }, range: { name: "range", category: "Type", syntax: ["start:end", "start:step:end", "range(start, end)", "range(start, end, step)", "range(string)"], description: "Create a range. Lower bound of the range is included, upper bound is excluded.", examples: ["1:5", "3:-1:-3", "range(3, 7)", "range(0, 12, 2)", 'range("4:10")', "range(1m, 1m, 3m)", "a = [1, 2, 3, 4; 5, 6, 7, 8]", "a[1:2, 1:2]"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "size", "squeeze", "subset", "trace", "transpose", "zeros"] }, resize: { name: "resize", category: "Matrix", syntax: ["resize(x, size)", "resize(x, size, defaultValue)"], description: "Resize a matrix.", examples: ["resize([1,2,3,4,5], [3])", "resize([1,2,3], [5])", "resize([1,2,3], [5], -1)", "resize(2, [2, 3])", 'resize("hello", [8], "!")'], seealso: ["size", "subset", "squeeze", "reshape"] }, reshape: { name: "reshape", category: "Matrix", syntax: ["reshape(x, sizes)"], description: "Reshape a multi dimensional array to fit the specified dimensions.", examples: ["reshape([1, 2, 3, 4, 5, 6], [2, 3])", "reshape([[1, 2], [3, 4]], [1, 4])", "reshape([[1, 2], [3, 4]], [4])", "reshape([1, 2, 3, 4], [-1, 2])"], seealso: ["size", "squeeze", "resize"] }, rotate: { name: "rotate", category: "Matrix", syntax: ["rotate(w, theta)", "rotate(w, theta, v)"], description: "Returns a 2-D rotation matrix (2x2) for a given angle (in radians). Returns a 2-D rotation matrix (3x3) of a given angle (in radians) around given axis.", examples: ["rotate([1, 0], pi / 2)", 'rotate(matrix([1, 0]), unit("35deg"))', 'rotate([1, 0, 0], unit("90deg"), [0, 0, 1])', 'rotate(matrix([1, 0, 0]), unit("90deg"), matrix([0, 0, 1]))'], seealso: ["matrix", "rotationMatrix"] }, rotationMatrix: { name: "rotationMatrix", category: "Matrix", syntax: ["rotationMatrix(theta)", "rotationMatrix(theta, v)", "rotationMatrix(theta, v, format)"], description: "Returns a 2-D rotation matrix (2x2) for a given angle (in radians). Returns a 2-D rotation matrix (3x3) of a given angle (in radians) around given axis.", examples: ["rotationMatrix(pi / 2)", 'rotationMatrix(unit("45deg"), [0, 0, 1])', 'rotationMatrix(1, matrix([0, 0, 1]), "sparse")'], seealso: ["cos", "sin"] }, row: { name: "row", category: "Matrix", syntax: ["row(x, index)"], description: "Return a row from a matrix or array.", examples: ["A = [[1, 2], [3, 4]]", "row(A, 1)", "row(A, 2)"], seealso: ["column", "matrixFromRows"] }, size: { name: "size", category: "Matrix", syntax: ["size(x)"], description: "Calculate the size of a matrix.", examples: ["size(2.3)", 'size("hello world")', "a = [1, 2; 3, 4; 5, 6]", "size(a)", "size(1:6)"], seealso: ["concat", "count", "det", "diag", "identity", "inv", "ones", "range", "squeeze", "subset", "trace", "transpose", "zeros"] }, sort: { name: "sort", category: "Matrix", syntax: ["sort(x)", "sort(x, compare)"], description: 'Sort the items in a matrix. Compare can be a string "asc", "desc", "natural", or a custom sort function.', examples: ["sort([5, 10, 1])", 'sort(["C", "B", "A", "D"], "natural")', "sortByLength(a, b) = size(a)[1] - size(b)[1]", 'sort(["Langdon", "Tom", "Sara"], sortByLength)', 'sort(["10", "1", "2"], "natural")'], seealso: ["map", "filter", "forEach"] }, squeeze: { name: "squeeze", category: "Matrix", syntax: ["squeeze(x)"], description: "Remove inner and outer singleton dimensions from a matrix.", examples: ["a = zeros(3,2,1)", "size(squeeze(a))", "b = zeros(1,1,3)", "size(squeeze(b))"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "subset", "trace", "transpose", "zeros"] }, subset: { name: "subset", category: "Matrix", syntax: ["value(index)", "value(index) = replacement", "subset(value, [index])", "subset(value, [index], replacement)"], description: "Get or set a subset of the entries of a matrix or characters of a string. Indexes are one-based. There should be one index specification for each dimension of the target. Each specification can be a single index, a list of indices, or a range in colon notation `l:u`. In a range, both the lower bound l and upper bound u are included; and if a bound is omitted it defaults to the most extreme valid value. The cartesian product of the indices specified in each dimension determines the target of the operation.", examples: ["d = [1, 2; 3, 4]", "e = []", "e[1, 1:2] = [5, 6]", "e[2, :] = [7, 8]", "f = d * e", "f[2, 1]", "f[:, 1]", "f[[1,2], [1,3]] = [9, 10; 11, 12]", "f"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "trace", "transpose", "zeros"] }, trace: { name: "trace", category: "Matrix", syntax: ["trace(A)"], description: "Calculate the trace of a matrix: the sum of the elements on the main diagonal of a square matrix.", examples: ["A = [1, 2, 3; -1, 2, 3; 2, 0, 3]", "trace(A)"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "transpose", "zeros"] }, transpose: { name: "transpose", category: "Matrix", syntax: ["x'", "transpose(x)"], description: "Transpose a matrix", examples: ["a = [1, 2, 3; 4, 5, 6]", "a'", "transpose(a)"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "zeros"] }, zeros: { name: "zeros", category: "Matrix", syntax: ["zeros(m)", "zeros(m, n)", "zeros(m, n, p, ...)", "zeros([m])", "zeros([m, n])", "zeros([m, n, p, ...])"], description: "Create a matrix containing zeros.", examples: ["zeros(3)", "zeros(3, 5)", "a = [1, 2, 3; 4, 5, 6]", "zeros(size(a))"], seealso: ["concat", "det", "diag", "identity", "inv", "ones", "range", "size", "squeeze", "subset", "trace", "transpose"] }, fft: { name: "fft", category: "Matrix", syntax: ["fft(x)"], description: "Calculate N-dimensional Fourier transform", examples: ["fft([[1, 0], [1, 0]])"], seealso: ["ifft"] }, ifft: { name: "ifft", category: "Matrix", syntax: ["ifft(x)"], description: "Calculate N-dimensional inverse Fourier transform", examples: ["ifft([[2, 2], [0, 0]])"], seealso: ["fft"] }, sylvester: { name: "sylvester", category: "Algebra", syntax: ["sylvester(A,B,C)"], description: "Solves the real-valued Sylvester equation AX+XB=C for X", examples: ["sylvester([[-1, -2], [1, 1]], [[-2, 1], [-1, 2]], [[-3, 2], [3, 0]])", "A = [[-1, -2], [1, 1]]; B = [[2, -1], [1, -2]]; C = [[-3, 2], [3, 0]]", "sylvester(A, B, C)"], seealso: ["schur", "lyap"] }, schur: { name: "schur", category: "Algebra", syntax: ["schur(A)"], description: "Performs a real Schur decomposition of the real matrix A = UTU'", examples: ["schur([[1, 0], [-4, 3]])", "A = [[1, 0], [-4, 3]]", "schur(A)"], seealso: ["lyap", "sylvester"] }, lyap: { name: "lyap", category: "Algebra", syntax: ["lyap(A,Q)"], description: "Solves the Continuous-time Lyapunov equation AP+PA'+Q=0 for P", examples: ["lyap([[-2, 0], [1, -4]], [[3, 1], [1, 3]])", "A = [[-2, 0], [1, -4]]", "Q = [[3, 1], [1, 3]]", "lyap(A,Q)"], seealso: ["schur", "sylvester"] }, solveODE: { name: "solveODE", category: "Numeric", syntax: ["solveODE(func, tspan, y0)", "solveODE(func, tspan, y0, options)"], description: "Numerical Integration of Ordinary Differential Equations.", examples: ["f(t,y) = y", "tspan = [0, 4]", "solveODE(f, tspan, 1)", "solveODE(f, tspan, [1, 2])", 'solveODE(f, tspan, 1, { method:"RK23", maxStep:0.1 })'], seealso: ["derivative", "simplifyCore"] }, bernoulli: { name: "bernoulli", category: "Probability", syntax: ["bernoulli(n)"], description: "The nth Bernoulli number", examples: ["bernoulli(4)", "bernoulli(fraction(12))"], seealso: ["combinations", "gamma", "stirlingS2"] }, combinations: { name: "combinations", category: "Probability", syntax: ["combinations(n, k)"], description: "Compute the number of combinations of n items taken k at a time", examples: ["combinations(7, 5)"], seealso: ["combinationsWithRep", "permutations", "factorial"] }, combinationsWithRep: { name: "combinationsWithRep", category: "Probability", syntax: ["combinationsWithRep(n, k)"], description: "Compute the number of combinations of n items taken k at a time with replacements.", examples: ["combinationsWithRep(7, 5)"], seealso: ["combinations", "permutations", "factorial"] }, factorial: { name: "factorial", category: "Probability", syntax: ["n!", "factorial(n)"], description: "Compute the factorial of a value", examples: ["5!", "5 * 4 * 3 * 2 * 1", "3!"], seealso: ["combinations", "combinationsWithRep", "permutations", "gamma"] }, gamma: { name: "gamma", category: "Probability", syntax: ["gamma(n)"], description: "Compute the gamma function. For small values, the Lanczos approximation is used, and for large values the extended Stirling approximation.", examples: ["gamma(4)", "3!", "gamma(1/2)", "sqrt(pi)"], seealso: ["factorial"] }, kldivergence: { name: "kldivergence", category: "Probability", syntax: ["kldivergence(x, y)"], description: "Calculate the Kullback-Leibler (KL) divergence  between two distributions.", examples: ["kldivergence([0.7,0.5,0.4], [0.2,0.9,0.5])"], seealso: [] }, lgamma: { name: "lgamma", category: "Probability", syntax: ["lgamma(n)"], description: "Logarithm of the gamma function for real, positive numbers and complex numbers, using Lanczos approximation for numbers and Stirling series for complex numbers.", examples: ["lgamma(4)", "lgamma(1/2)", "lgamma(i)", "lgamma(complex(1.1, 2))"], seealso: ["gamma"] }, multinomial: { name: "multinomial", category: "Probability", syntax: ["multinomial(A)"], description: "Multinomial Coefficients compute the number of ways of picking a1, a2, ..., ai unordered outcomes from `n` possibilities. multinomial takes one array of integers as an argument. The following condition must be enforced: every ai > 0.", examples: ["multinomial([1, 2, 1])"], seealso: ["combinations", "factorial"] }, permutations: { name: "permutations", category: "Probability", syntax: ["permutations(n)", "permutations(n, k)"], description: "Compute the number of permutations of n items taken k at a time", examples: ["permutations(5)", "permutations(5, 3)"], seealso: ["combinations", "combinationsWithRep", "factorial"] }, pickRandom: { name: "pickRandom", category: "Probability", syntax: ["pickRandom(array)", "pickRandom(array, number)", "pickRandom(array, weights)", "pickRandom(array, number, weights)", "pickRandom(array, weights, number)"], description: "Pick a random entry from a given array.", examples: ["pickRandom(0:10)", "pickRandom([1, 3, 1, 6])", "pickRandom([1, 3, 1, 6], 2)", "pickRandom([1, 3, 1, 6], [2, 3, 2, 1])", "pickRandom([1, 3, 1, 6], 2, [2, 3, 2, 1])", "pickRandom([1, 3, 1, 6], [2, 3, 2, 1], 2)"], seealso: ["random", "randomInt"] }, random: { name: "random", category: "Probability", syntax: ["random()", "random(max)", "random(min, max)", "random(size)", "random(size, max)", "random(size, min, max)"], description: "Return a random number.", examples: ["random()", "random(10, 20)", "random([2, 3])"], seealso: ["pickRandom", "randomInt"] }, randomInt: { name: "randomInt", category: "Probability", syntax: ["randomInt(max)", "randomInt(min, max)", "randomInt(size)", "randomInt(size, max)", "randomInt(size, min, max)"], description: "Return a random integer number", examples: ["randomInt(10, 20)", "randomInt([2, 3], 10)"], seealso: ["pickRandom", "random"] }, compare: { name: "compare", category: "Relational", syntax: ["compare(x, y)"], description: "Compare two values. Returns 1 when x > y, -1 when x < y, and 0 when x == y.", examples: ["compare(2, 3)", "compare(3, 2)", "compare(2, 2)", "compare(5cm, 40mm)", "compare(2, [1, 2, 3])"], seealso: ["equal", "unequal", "smaller", "smallerEq", "largerEq", "compareNatural", "compareText"] }, compareNatural: { name: "compareNatural", category: "Relational", syntax: ["compareNatural(x, y)"], description: "Compare two values of any type in a deterministic, natural way. Returns 1 when x > y, -1 when x < y, and 0 when x == y.", examples: ["compareNatural(2, 3)", "compareNatural(3, 2)", "compareNatural(2, 2)", "compareNatural(5cm, 40mm)", 'compareNatural("2", "10")', "compareNatural(2 + 3i, 2 + 4i)", "compareNatural([1, 2, 4], [1, 2, 3])", "compareNatural([1, 5], [1, 2, 3])", "compareNatural([1, 2], [1, 2])", "compareNatural({a: 2}, {a: 4})"], seealso: ["equal", "unequal", "smaller", "smallerEq", "largerEq", "compare", "compareText"] }, compareText: { name: "compareText", category: "Relational", syntax: ["compareText(x, y)"], description: "Compare two strings lexically. Comparison is case sensitive. Returns 1 when x > y, -1 when x < y, and 0 when x == y.", examples: ['compareText("B", "A")', 'compareText("A", "B")', 'compareText("A", "A")', 'compareText("2", "10")', 'compare("2", "10")', "compare(2, 10)", 'compareNatural("2", "10")', 'compareText("B", ["A", "B", "C"])'], seealso: ["compare", "compareNatural"] }, deepEqual: { name: "deepEqual", category: "Relational", syntax: ["deepEqual(x, y)"], description: "Check equality of two matrices element wise. Returns true if the size of both matrices is equal and when and each of the elements are equal.", examples: ["deepEqual([1,3,4], [1,3,4])", "deepEqual([1,3,4], [1,3])"], seealso: ["equal", "unequal", "smaller", "larger", "smallerEq", "largerEq", "compare"] }, equal: { name: "equal", category: "Relational", syntax: ["x == y", "equal(x, y)"], description: "Check equality of two values. Returns true if the values are equal, and false if not.", examples: ["2+2 == 3", "2+2 == 4", "a = 3.2", "b = 6-2.8", "a == b", "50cm == 0.5m"], seealso: ["unequal", "smaller", "larger", "smallerEq", "largerEq", "compare", "deepEqual", "equalText"] }, equalText: { name: "equalText", category: "Relational", syntax: ["equalText(x, y)"], description: "Check equality of two strings. Comparison is case sensitive. Returns true if the values are equal, and false if not.", examples: ['equalText("Hello", "Hello")', 'equalText("a", "A")', 'equal("2e3", "2000")', 'equalText("2e3", "2000")', 'equalText("B", ["A", "B", "C"])'], seealso: ["compare", "compareNatural", "compareText", "equal"] }, larger: { name: "larger", category: "Relational", syntax: ["x > y", "larger(x, y)"], description: "Check if value x is larger than y. Returns true if x is larger than y, and false if not. Comparing a value with NaN returns false.", examples: ["2 > 3", "5 > 2*2", "a = 3.3", "b = 6-2.8", "(a > b)", "(b < a)", "5 cm > 2 inch"], seealso: ["equal", "unequal", "smaller", "smallerEq", "largerEq", "compare"] }, largerEq: { name: "largerEq", category: "Relational", syntax: ["x >= y", "largerEq(x, y)"], description: "Check if value x is larger or equal to y. Returns true if x is larger or equal to y, and false if not.", examples: ["2 >= 1+1", "2 > 1+1", "a = 3.2", "b = 6-2.8", "(a >= b)"], seealso: ["equal", "unequal", "smallerEq", "smaller", "compare"] }, smaller: { name: "smaller", category: "Relational", syntax: ["x < y", "smaller(x, y)"], description: "Check if value x is smaller than value y. Returns true if x is smaller than y, and false if not. Comparing a value with NaN returns false.", examples: ["2 < 3", "5 < 2*2", "a = 3.3", "b = 6-2.8", "(a < b)", "5 cm < 2 inch"], seealso: ["equal", "unequal", "larger", "smallerEq", "largerEq", "compare"] }, smallerEq: { name: "smallerEq", category: "Relational", syntax: ["x <= y", "smallerEq(x, y)"], description: "Check if value x is smaller or equal to value y. Returns true if x is smaller than y, and false if not.", examples: ["2 <= 1+1", "2 < 1+1", "a = 3.2", "b = 6-2.8", "(a <= b)"], seealso: ["equal", "unequal", "larger", "smaller", "largerEq", "compare"] }, unequal: { name: "unequal", category: "Relational", syntax: ["x != y", "unequal(x, y)"], description: "Check unequality of two values. Returns true if the values are unequal, and false if they are equal.", examples: ["2+2 != 3", "2+2 != 4", "a = 3.2", "b = 6-2.8", "a != b", "50cm != 0.5m", "5 cm != 2 inch"], seealso: ["equal", "smaller", "larger", "smallerEq", "largerEq", "compare", "deepEqual"] }, setCartesian: { name: "setCartesian", category: "Set", syntax: ["setCartesian(set1, set2)"], description: "Create the cartesian product of two (multi)sets. Multi-dimension arrays will be converted to single-dimension arrays and the values will be sorted in ascending order before the operation.", examples: ["setCartesian([1, 2], [3, 4])"], seealso: ["setUnion", "setIntersect", "setDifference", "setPowerset"] }, setDifference: { name: "setDifference", category: "Set", syntax: ["setDifference(set1, set2)"], description: "Create the difference of two (multi)sets: every element of set1, that is not the element of set2. Multi-dimension arrays will be converted to single-dimension arrays before the operation.", examples: ["setDifference([1, 2, 3, 4], [3, 4, 5, 6])", "setDifference([[1, 2], [3, 4]], [[3, 4], [5, 6]])"], seealso: ["setUnion", "setIntersect", "setSymDifference"] }, setDistinct: { name: "setDistinct", category: "Set", syntax: ["setDistinct(set)"], description: "Collect the distinct elements of a multiset. A multi-dimension array will be converted to a single-dimension array before the operation.", examples: ["setDistinct([1, 1, 1, 2, 2, 3])"], seealso: ["setMultiplicity"] }, setIntersect: { name: "setIntersect", category: "Set", syntax: ["setIntersect(set1, set2)"], description: "Create the intersection of two (multi)sets. Multi-dimension arrays will be converted to single-dimension arrays before the operation.", examples: ["setIntersect([1, 2, 3, 4], [3, 4, 5, 6])", "setIntersect([[1, 2], [3, 4]], [[3, 4], [5, 6]])"], seealso: ["setUnion", "setDifference"] }, setIsSubset: { name: "setIsSubset", category: "Set", syntax: ["setIsSubset(set1, set2)"], description: "Check whether a (multi)set is a subset of another (multi)set: every element of set1 is the element of set2. Multi-dimension arrays will be converted to single-dimension arrays before the operation.", examples: ["setIsSubset([1, 2], [3, 4, 5, 6])", "setIsSubset([3, 4], [3, 4, 5, 6])"], seealso: ["setUnion", "setIntersect", "setDifference"] }, setMultiplicity: { name: "setMultiplicity", category: "Set", syntax: ["setMultiplicity(element, set)"], description: "Count the multiplicity of an element in a multiset. A multi-dimension array will be converted to a single-dimension array before the operation.", examples: ["setMultiplicity(1, [1, 2, 2, 4])", "setMultiplicity(2, [1, 2, 2, 4])"], seealso: ["setDistinct", "setSize"] }, setPowerset: { name: "setPowerset", category: "Set", syntax: ["setPowerset(set)"], description: "Create the powerset of a (multi)set: the powerset contains very possible subsets of a (multi)set. A multi-dimension array will be converted to a single-dimension array before the operation.", examples: ["setPowerset([1, 2, 3])"], seealso: ["setCartesian"] }, setSize: { name: "setSize", category: "Set", syntax: ["setSize(set)", "setSize(set, unique)"], description: 'Count the number of elements of a (multi)set. When the second parameter "unique" is true, count only the unique values. A multi-dimension array will be converted to a single-dimension array before the operation.', examples: ["setSize([1, 2, 2, 4])", "setSize([1, 2, 2, 4], true)"], seealso: ["setUnion", "setIntersect", "setDifference"] }, setSymDifference: { name: "setSymDifference", category: "Set", syntax: ["setSymDifference(set1, set2)"], description: "Create the symmetric difference of two (multi)sets. Multi-dimension arrays will be converted to single-dimension arrays before the operation.", examples: ["setSymDifference([1, 2, 3, 4], [3, 4, 5, 6])", "setSymDifference([[1, 2], [3, 4]], [[3, 4], [5, 6]])"], seealso: ["setUnion", "setIntersect", "setDifference"] }, setUnion: { name: "setUnion", category: "Set", syntax: ["setUnion(set1, set2)"], description: "Create the union of two (multi)sets. Multi-dimension arrays will be converted to single-dimension arrays before the operation.", examples: ["setUnion([1, 2, 3, 4], [3, 4, 5, 6])", "setUnion([[1, 2], [3, 4]], [[3, 4], [5, 6]])"], seealso: ["setIntersect", "setDifference"] }, zpk2tf: { name: "zpk2tf", category: "Signal", syntax: ["zpk2tf(z, p, k)"], description: "Compute the transfer function of a zero-pole-gain model.", examples: ["zpk2tf([1, 2], [-1, -2], 1)", "zpk2tf([1, 2], [-1, -2])", "zpk2tf([1 - 3i, 2 + 2i], [-1, -2])"], seealso: [] }, freqz: { name: "freqz", category: "Signal", syntax: ["freqz(b, a)", "freqz(b, a, w)"], description: "Calculates the frequency response of a filter given its numerator and denominator coefficients.", examples: ["freqz([1, 2], [1, 2, 3])", "freqz([1, 2], [1, 2, 3], [0, 1])", "freqz([1, 2], [1, 2, 3], 512)"], seealso: [] }, erf: { name: "erf", category: "Special", syntax: ["erf(x)"], description: "Compute the erf function of a value using a rational Chebyshev approximations for different intervals of x", examples: ["erf(0.2)", "erf(-0.5)", "erf(4)"], seealso: [] }, zeta: { name: "zeta", category: "Special", syntax: ["zeta(s)"], description: "Compute the Riemann Zeta Function using an infinite series and Riemann's Functional Equation for the entire complex plane", examples: ["zeta(0.2)", "zeta(-0.5)", "zeta(4)"], seealso: [] }, cumsum: { name: "cumsum", category: "Statistics", syntax: ["cumsum(a, b, c, ...)", "cumsum(A)"], description: "Compute the cumulative sum of all values.", examples: ["cumsum(2, 3, 4, 1)", "cumsum([2, 3, 4, 1])", "cumsum([1, 2; 3, 4])", "cumsum([1, 2; 3, 4], 1)", "cumsum([1, 2; 3, 4], 2)"], seealso: ["max", "mean", "median", "min", "prod", "std", "sum", "variance"] }, mad: { name: "mad", category: "Statistics", syntax: ["mad(a, b, c, ...)", "mad(A)"], description: "Compute the median absolute deviation of a matrix or a list with values. The median absolute deviation is defined as the median of the absolute deviations from the median.", examples: ["mad(10, 20, 30)", "mad([1, 2, 3])"], seealso: ["mean", "median", "std", "abs"] }, max: { name: "max", category: "Statistics", syntax: ["max(a, b, c, ...)", "max(A)", "max(A, dimension)"], description: "Compute the maximum value of a list of values. If any NaN values are found, the function yields the last NaN in the input.", examples: ["max(2, 3, 4, 1)", "max([2, 3, 4, 1])", "max([2, 5; 4, 3])", "max([2, 5; 4, 3], 1)", "max([2, 5; 4, 3], 2)", "max(2.7, 7.1, -4.5, 2.0, 4.1)", "min(2.7, 7.1, -4.5, 2.0, 4.1)"], seealso: ["mean", "median", "min", "prod", "std", "sum", "variance"] }, mean: { name: "mean", category: "Statistics", syntax: ["mean(a, b, c, ...)", "mean(A)", "mean(A, dimension)"], description: "Compute the arithmetic mean of a list of values.", examples: ["mean(2, 3, 4, 1)", "mean([2, 3, 4, 1])", "mean([2, 5; 4, 3])", "mean([2, 5; 4, 3], 1)", "mean([2, 5; 4, 3], 2)", "mean([1.0, 2.7, 3.2, 4.0])"], seealso: ["max", "median", "min", "prod", "std", "sum", "variance"] }, median: { name: "median", category: "Statistics", syntax: ["median(a, b, c, ...)", "median(A)"], description: "Compute the median of all values. The values are sorted and the middle value is returned. In case of an even number of values, the average of the two middle values is returned.", examples: ["median(5, 2, 7)", "median([3, -1, 5, 7])"], seealso: ["max", "mean", "min", "prod", "std", "sum", "variance", "quantileSeq"] }, min: { name: "min", category: "Statistics", syntax: ["min(a, b, c, ...)", "min(A)", "min(A, dimension)"], description: "Compute the minimum value of a list of values. If any NaN values are found, the function yields the last NaN in the input.", examples: ["min(2, 3, 4, 1)", "min([2, 3, 4, 1])", "min([2, 5; 4, 3])", "min([2, 5; 4, 3], 1)", "min([2, 5; 4, 3], 2)", "min(2.7, 7.1, -4.5, 2.0, 4.1)", "max(2.7, 7.1, -4.5, 2.0, 4.1)"], seealso: ["max", "mean", "median", "prod", "std", "sum", "variance"] }, mode: { name: "mode", category: "Statistics", syntax: ["mode(a, b, c, ...)", "mode(A)", "mode(A, a, b, B, c, ...)"], description: "Computes the mode of all values as an array. In case mode being more than one, multiple values are returned in an array.", examples: ["mode(2, 1, 4, 3, 1)", "mode([1, 2.7, 3.2, 4, 2.7])", "mode(1, 4, 6, 1, 6)"], seealso: ["max", "mean", "min", "median", "prod", "std", "sum", "variance"] }, prod: { name: "prod", category: "Statistics", syntax: ["prod(a, b, c, ...)", "prod(A)"], description: "Compute the product of all values.", examples: ["prod(2, 3, 4)", "prod([2, 3, 4])", "prod([2, 5; 4, 3])"], seealso: ["max", "mean", "min", "median", "min", "std", "sum", "variance"] }, quantileSeq: { name: "quantileSeq", category: "Statistics", syntax: ["quantileSeq(A, prob[, sorted])", "quantileSeq(A, [prob1, prob2, ...][, sorted])", "quantileSeq(A, N[, sorted])"], description: "Compute the prob order quantile of a matrix or a list with values. The sequence is sorted and the middle value is returned. Supported types of sequence values are: Number, BigNumber, Unit Supported types of probability are: Number, BigNumber. \n\nIn case of a (multi dimensional) array or matrix, the prob order quantile of all elements will be calculated.", examples: ["quantileSeq([3, -1, 5, 7], 0.5)", "quantileSeq([3, -1, 5, 7], [1/3, 2/3])", "quantileSeq([3, -1, 5, 7], 2)", "quantileSeq([-1, 3, 5, 7], 0.5, true)"], seealso: ["mean", "median", "min", "max", "prod", "std", "sum", "variance"] }, std: { name: "std", category: "Statistics", syntax: ["std(a, b, c, ...)", "std(A)", "std(A, dimension)", "std(A, normalization)", "std(A, dimension, normalization)"], description: 'Compute the standard deviation of all values, defined as std(A) = sqrt(variance(A)). Optional parameter normalization can be "unbiased" (default), "uncorrected", or "biased".', examples: ["std(2, 4, 6)", "std([2, 4, 6, 8])", 'std([2, 4, 6, 8], "uncorrected")', 'std([2, 4, 6, 8], "biased")', "std([1, 2, 3; 4, 5, 6])"], seealso: ["max", "mean", "min", "median", "prod", "sum", "variance"] }, sum: { name: "sum", category: "Statistics", syntax: ["sum(a, b, c, ...)", "sum(A)", "sum(A, dimension)"], description: "Compute the sum of all values.", examples: ["sum(2, 3, 4, 1)", "sum([2, 3, 4, 1])", "sum([2, 5; 4, 3])"], seealso: ["max", "mean", "median", "min", "prod", "std", "variance"] }, variance: { name: "variance", category: "Statistics", syntax: ["variance(a, b, c, ...)", "variance(A)", "variance(A, dimension)", "variance(A, normalization)", "variance(A, dimension, normalization)"], description: 'Compute the variance of all values. Optional parameter normalization can be "unbiased" (default), "uncorrected", or "biased".', examples: ["variance(2, 4, 6)", "variance([2, 4, 6, 8])", 'variance([2, 4, 6, 8], "uncorrected")', 'variance([2, 4, 6, 8], "biased")', "variance([1, 2, 3; 4, 5, 6])"], seealso: ["max", "mean", "min", "median", "min", "prod", "std", "sum"] }, corr: { name: "corr", category: "Statistics", syntax: ["corr(A,B)"], description: "Compute the correlation coefficient of a two list with values, For matrices, the matrix correlation coefficient is calculated.", examples: ["corr([2, 4, 6, 8],[1, 2, 3, 6])", "corr(matrix([[1, 2.2, 3, 4.8, 5], [1, 2, 3, 4, 5]]), matrix([[4, 5.3, 6.6, 7, 8], [1, 2, 3, 4, 5]]))"], seealso: ["max", "mean", "min", "median", "min", "prod", "std", "sum"] }, acos: { name: "acos", category: "Trigonometry", syntax: ["acos(x)"], description: "Compute the inverse cosine of a value in radians.", examples: ["acos(0.5)", "acos(cos(2.3))"], seealso: ["cos", "atan", "asin"] }, acosh: { name: "acosh", category: "Trigonometry", syntax: ["acosh(x)"], description: "Calculate the hyperbolic arccos of a value, defined as `acosh(x) = ln(sqrt(x^2 - 1) + x)`.", examples: ["acosh(1.5)"], seealso: ["cosh", "asinh", "atanh"] }, acot: { name: "acot", category: "Trigonometry", syntax: ["acot(x)"], description: "Calculate the inverse cotangent of a value.", examples: ["acot(0.5)", "acot(cot(0.5))", "acot(2)"], seealso: ["cot", "atan"] }, acoth: { name: "acoth", category: "Trigonometry", syntax: ["acoth(x)"], description: "Calculate the inverse hyperbolic tangent of a value, defined as `acoth(x) = (ln((x+1)/x) + ln(x/(x-1))) / 2`.", examples: ["acoth(2)", "acoth(0.5)"], seealso: ["acsch", "asech"] }, acsc: { name: "acsc", category: "Trigonometry", syntax: ["acsc(x)"], description: "Calculate the inverse cotangent of a value.", examples: ["acsc(2)", "acsc(csc(0.5))", "acsc(0.5)"], seealso: ["csc", "asin", "asec"] }, acsch: { name: "acsch", category: "Trigonometry", syntax: ["acsch(x)"], description: "Calculate the inverse hyperbolic cosecant of a value, defined as `acsch(x) = ln(1/x + sqrt(1/x^2 + 1))`.", examples: ["acsch(0.5)"], seealso: ["asech", "acoth"] }, asec: { name: "asec", category: "Trigonometry", syntax: ["asec(x)"], description: "Calculate the inverse secant of a value.", examples: ["asec(0.5)", "asec(sec(0.5))", "asec(2)"], seealso: ["acos", "acot", "acsc"] }, asech: { name: "asech", category: "Trigonometry", syntax: ["asech(x)"], description: "Calculate the inverse secant of a value.", examples: ["asech(0.5)"], seealso: ["acsch", "acoth"] }, asin: { name: "asin", category: "Trigonometry", syntax: ["asin(x)"], description: "Compute the inverse sine of a value in radians.", examples: ["asin(0.5)", "asin(sin(0.5))"], seealso: ["sin", "acos", "atan"] }, asinh: { name: "asinh", category: "Trigonometry", syntax: ["asinh(x)"], description: "Calculate the hyperbolic arcsine of a value, defined as `asinh(x) = ln(x + sqrt(x^2 + 1))`.", examples: ["asinh(0.5)"], seealso: ["acosh", "atanh"] }, atan: { name: "atan", category: "Trigonometry", syntax: ["atan(x)"], description: "Compute the inverse tangent of a value in radians.", examples: ["atan(0.5)", "atan(tan(0.5))"], seealso: ["tan", "acos", "asin"] }, atanh: { name: "atanh", category: "Trigonometry", syntax: ["atanh(x)"], description: "Calculate the hyperbolic arctangent of a value, defined as `atanh(x) = ln((1 + x)/(1 - x)) / 2`.", examples: ["atanh(0.5)"], seealso: ["acosh", "asinh"] }, atan2: { name: "atan2", category: "Trigonometry", syntax: ["atan2(y, x)"], description: "Computes the principal value of the arc tangent of y/x in radians.", examples: ["atan2(2, 2) / pi", "angle = 60 deg in rad", "x = cos(angle)", "y = sin(angle)", "atan2(y, x)"], seealso: ["sin", "cos", "tan"] }, cos: { name: "cos", category: "Trigonometry", syntax: ["cos(x)"], description: "Compute the cosine of x in radians.", examples: ["cos(2)", "cos(pi / 4) ^ 2", "cos(180 deg)", "cos(60 deg)", "sin(0.2)^2 + cos(0.2)^2"], seealso: ["acos", "sin", "tan"] }, cosh: { name: "cosh", category: "Trigonometry", syntax: ["cosh(x)"], description: "Compute the hyperbolic cosine of x in radians.", examples: ["cosh(0.5)"], seealso: ["sinh", "tanh", "coth"] }, cot: { name: "cot", category: "Trigonometry", syntax: ["cot(x)"], description: "Compute the cotangent of x in radians. Defined as 1/tan(x)", examples: ["cot(2)", "1 / tan(2)"], seealso: ["sec", "csc", "tan"] }, coth: { name: "coth", category: "Trigonometry", syntax: ["coth(x)"], description: "Compute the hyperbolic cotangent of x in radians.", examples: ["coth(2)", "1 / tanh(2)"], seealso: ["sech", "csch", "tanh"] }, csc: { name: "csc", category: "Trigonometry", syntax: ["csc(x)"], description: "Compute the cosecant of x in radians. Defined as 1/sin(x)", examples: ["csc(2)", "1 / sin(2)"], seealso: ["sec", "cot", "sin"] }, csch: { name: "csch", category: "Trigonometry", syntax: ["csch(x)"], description: "Compute the hyperbolic cosecant of x in radians. Defined as 1/sinh(x)", examples: ["csch(2)", "1 / sinh(2)"], seealso: ["sech", "coth", "sinh"] }, sec: { name: "sec", category: "Trigonometry", syntax: ["sec(x)"], description: "Compute the secant of x in radians. Defined as 1/cos(x)", examples: ["sec(2)", "1 / cos(2)"], seealso: ["cot", "csc", "cos"] }, sech: { name: "sech", category: "Trigonometry", syntax: ["sech(x)"], description: "Compute the hyperbolic secant of x in radians. Defined as 1/cosh(x)", examples: ["sech(2)", "1 / cosh(2)"], seealso: ["coth", "csch", "cosh"] }, sin: { name: "sin", category: "Trigonometry", syntax: ["sin(x)"], description: "Compute the sine of x in radians.", examples: ["sin(2)", "sin(pi / 4) ^ 2", "sin(90 deg)", "sin(30 deg)", "sin(0.2)^2 + cos(0.2)^2"], seealso: ["asin", "cos", "tan"] }, sinh: { name: "sinh", category: "Trigonometry", syntax: ["sinh(x)"], description: "Compute the hyperbolic sine of x in radians.", examples: ["sinh(0.5)"], seealso: ["cosh", "tanh"] }, tan: { name: "tan", category: "Trigonometry", syntax: ["tan(x)"], description: "Compute the tangent of x in radians.", examples: ["tan(0.5)", "sin(0.5) / cos(0.5)", "tan(pi / 4)", "tan(45 deg)"], seealso: ["atan", "sin", "cos"] }, tanh: { name: "tanh", category: "Trigonometry", syntax: ["tanh(x)"], description: "Compute the hyperbolic tangent of x in radians.", examples: ["tanh(0.5)", "sinh(0.5) / cosh(0.5)"], seealso: ["sinh", "cosh"] }, to: { name: "to", category: "Units", syntax: ["x to unit", "to(x, unit)"], description: "Change the unit of a value.", examples: ["5 inch to cm", "3.2kg to g", "16 bytes in bits"], seealso: [] }, toBest: { name: "toBest", category: "Units", syntax: ["toBest(x)", "toBest(x, unitList)", "toBest(x, unitList, options)"], description: "Converts to the most appropriate display unit.", examples: ['toBest(unit(5000, "m"))', 'toBest(unit(3500000, "W"))', 'toBest(unit(0.000000123, "A"))', 'toBest(unit(10, "m"), "cm")', 'toBest(unit(10, "m"), "mm,km", {offset: 1.5})'], seealso: [] }, clone: { name: "clone", category: "Utils", syntax: ["clone(x)"], description: "Clone a variable. Creates a copy of primitive variables, and a deep copy of matrices", examples: ["clone(3.5)", "clone(2 - 4i)", "clone(45 deg)", "clone([1, 2; 3, 4])", 'clone("hello world")'], seealso: [] }, format: { name: "format", category: "Utils", syntax: ["format(value)", "format(value, precision)"], description: "Format a value of any type as string.", examples: ["format(2.3)", "format(3 - 4i)", "format([])", "format(pi, 3)"], seealso: ["print"] }, bin: { name: "bin", category: "Utils", syntax: ["bin(value)"], description: "Format a number as binary", examples: ["bin(2)"], seealso: ["oct", "hex"] }, oct: { name: "oct", category: "Utils", syntax: ["oct(value)"], description: "Format a number as octal", examples: ["oct(56)"], seealso: ["bin", "hex"] }, hex: { name: "hex", category: "Utils", syntax: ["hex(value)"], description: "Format a number as hexadecimal", examples: ["hex(240)"], seealso: ["bin", "oct"] }, isNaN: { name: "isNaN", category: "Utils", syntax: ["isNaN(x)"], description: "Test whether a value is NaN (not a number)", examples: ["isNaN(2)", "isNaN(0 / 0)", "isNaN(NaN)", "isNaN(Infinity)"], seealso: ["isNegative", "isNumeric", "isPositive", "isZero", "isFinite", "isBounded"] }, isBounded: { name: "isBounded", category: "Utils", syntax: ["isBounded(x)"], description: "Test whether a value or its entries are bounded.", examples: ["isBounded(Infinity)", "isBounded(bigint(3))", "isBounded([3, -Infinity, -3])"], seealso: ["isFinite", "isNumeric", "isNaN", "isNegative", "isPositive"] }, isFinite: { name: "isFinite", category: "Utils", syntax: ["isFinite(x)"], description: "Test whether a value is finite, elementwise on collections.", examples: ["isFinite(Infinity)", "isFinite(bigint(3))", "isFinite([3, -Infinity, -3])"], seealso: ["isBounded", "isNumeric", "isNaN", "isNegative", "isPositive"] }, isInteger: { name: "isInteger", category: "Utils", syntax: ["isInteger(x)"], description: "Test whether a value is an integer number.", examples: ["isInteger(2)", "isInteger(3.5)", "isInteger([3, 0.5, -2])"], seealso: ["isNegative", "isNumeric", "isPositive", "isZero"] }, isNegative: { name: "isNegative", category: "Utils", syntax: ["isNegative(x)"], description: "Test whether a value is negative: smaller than zero.", examples: ["isNegative(2)", "isNegative(0)", "isNegative(-4)", "isNegative([3, 0.5, -2])"], seealso: ["isInteger", "isNumeric", "isPositive", "isZero"] }, isNumeric: { name: "isNumeric", category: "Utils", syntax: ["isNumeric(x)"], description: "Test whether a value is a numeric value. Returns true when the input is a number, BigNumber, Fraction, or boolean.", examples: ["isNumeric(2)", 'isNumeric("2")', 'hasNumericValue("2")', "isNumeric(0)", "isNumeric(bignumber(500))", "isNumeric(fraction(0.125))", "isNumeric(2 + 3i)", 'isNumeric([2.3, "foo", false])'], seealso: ["isInteger", "isZero", "isNegative", "isPositive", "isNaN", "hasNumericValue", "isFinite", "isBounded"] }, hasNumericValue: { name: "hasNumericValue", category: "Utils", syntax: ["hasNumericValue(x)"], description: "Test whether a value is an numeric value. In case of a string, true is returned if the string contains a numeric value.", examples: ["hasNumericValue(2)", 'hasNumericValue("2")', 'isNumeric("2")', "hasNumericValue(0)", "hasNumericValue(bignumber(500))", "hasNumericValue(fraction(0.125))", "hasNumericValue(2 + 3i)", 'hasNumericValue([2.3, "foo", false])'], seealso: ["isInteger", "isZero", "isNegative", "isPositive", "isNaN", "isNumeric"] }, isPositive: { name: "isPositive", category: "Utils", syntax: ["isPositive(x)"], description: "Test whether a value is positive: larger than zero.", examples: ["isPositive(2)", "isPositive(0)", "isPositive(-4)", "isPositive([3, 0.5, -2])"], seealso: ["isInteger", "isNumeric", "isNegative", "isZero"] }, isPrime: { name: "isPrime", category: "Utils", syntax: ["isPrime(x)"], description: "Test whether a value is prime: has no divisors other than itself and one.", examples: ["isPrime(3)", "isPrime(-2)", "isPrime([2, 17, 100])"], seealso: ["isInteger", "isNumeric", "isNegative", "isZero"] }, isZero: { name: "isZero", category: "Utils", syntax: ["isZero(x)"], description: "Test whether a value is zero.", examples: ["isZero(2)", "isZero(0)", "isZero(-4)", "isZero([3, 0, -2, 0])"], seealso: ["isInteger", "isNumeric", "isNegative", "isPositive"] }, print: { name: "print", category: "Utils", syntax: ["print(template, values)", "print(template, values, precision)"], description: "Interpolate values into a string template.", examples: ['print("Lucy is $age years old", {age: 5})', 'print("The value of pi is $pi", {pi: pi}, 3)', 'print("Hello, $user.name!", {user: {name: "John"}})', 'print("Values: $1, $2, $3", [6, 9, 4])'], seealso: ["format"] }, typeOf: { name: "typeOf", category: "Utils", syntax: ["typeOf(x)"], description: "Get the type of a variable.", examples: ["typeOf(3.5)", "typeOf(2 - 4i)", "typeOf(45 deg)", 'typeOf("hello world")'], seealso: ["getMatrixDataType"] }, numeric: { name: "numeric", category: "Utils", syntax: ["numeric(x)"], description: "Convert a numeric input to a specific numeric type: number, BigNumber, bigint, or Fraction.", examples: ['numeric("4")', 'numeric("4", "number")', 'numeric("4", "bigint")', 'numeric("4", "BigNumber")', 'numeric("4", "Fraction")', 'numeric(4, "Fraction")', 'numeric(fraction(2, 5), "number")'], seealso: ["number", "bigint", "fraction", "bignumber", "string", "format"] } }, md = "help", dd = de(md, ["typed", "mathWithTransform", "Help"], (e3) => {
      let { typed: t3, mathWithTransform: n2, Help: r2 } = e3;
      return t3(md, { any: function(e4) {
        let t4, o2 = e4;
        if ("string" != typeof e4) {
          for (t4 in n2) if (me(n2, t4) && e4 === n2[t4]) {
            o2 = t4;
            break;
          }
        }
        const a2 = i(pd, o2);
        if (!a2) {
          const e5 = "function" == typeof o2 ? o2.name : o2;
          throw new Error('No documentation found on "' + e5 + '"');
        }
        return new r2(a2);
      } });
    }), hd = "chain", gd = de(hd, ["typed", "Chain"], (e3) => {
      let { typed: t3, Chain: n2 } = e3;
      return t3(hd, { "": function() {
        return new n2();
      }, any: function(e4) {
        return new n2(e4);
      } });
    }), yd = de("det", ["typed", "matrix", "subtractScalar", "multiply", "divideScalar", "isZero", "unaryMinus"], (e3) => {
      let { typed: t3, matrix: n2, subtractScalar: r2, multiply: i2, divideScalar: o2, isZero: a2, unaryMinus: s2 } = e3;
      return t3("det", { any: function(e4) {
        return ae(e4);
      }, "Array | Matrix": function(e4) {
        let t4;
        switch (t4 = E(e4) ? e4.size() : Array.isArray(e4) ? (e4 = n2(e4)).size() : [], t4.length) {
          case 0:
            return ae(e4);
          case 1:
            if (1 === t4[0]) return ae(e4.valueOf()[0]);
            if (0 === t4[0]) return 1;
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          case 2: {
            const n3 = t4[0], u2 = t4[1];
            if (n3 === u2) return function(e5, t5) {
              if (1 === t5) return ae(e5[0][0]);
              if (2 === t5) return r2(i2(e5[0][0], e5[1][1]), i2(e5[1][0], e5[0][1]));
              {
                let n4 = false;
                const u3 = new Array(t5).fill(0).map((e6, t6) => t6);
                for (let s3 = 0; s3 < t5; s3++) {
                  let c3 = u3[s3];
                  if (a2(e5[c3][s3])) {
                    let r3;
                    for (r3 = s3 + 1; r3 < t5; r3++) if (!a2(e5[u3[r3]][s3])) {
                      c3 = u3[r3], u3[r3] = u3[s3], u3[s3] = c3, n4 = !n4;
                      break;
                    }
                    if (r3 === t5) return e5[c3][s3];
                  }
                  const l2 = e5[c3][s3], f2 = 0 === s3 ? 1 : e5[u3[s3 - 1]][s3 - 1];
                  for (let n5 = s3 + 1; n5 < t5; n5++) {
                    const a3 = u3[n5];
                    for (let n6 = s3 + 1; n6 < t5; n6++) e5[a3][n6] = o2(r2(i2(e5[a3][n6], l2), i2(e5[a3][s3], e5[c3][n6])), f2);
                  }
                }
                const c2 = e5[u3[t5 - 1]][t5 - 1];
                return n4 ? s2(c2) : c2;
              }
            }(e4.clone().valueOf(), n3);
            if (0 === u2) return 1;
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          }
          default:
            throw new RangeError("Matrix must be two dimensional (size: " + pr(t4) + ")");
        }
      } });
    }), xd = de("inv", ["typed", "matrix", "divideScalar", "addScalar", "multiply", "unaryMinus", "det", "identity", "abs"], (e3) => {
      let { typed: t3, matrix: n2, divideScalar: r2, addScalar: i2, multiply: o2, unaryMinus: a2, det: s2, identity: u2, abs: c2 } = e3;
      return t3("inv", { "Array | Matrix": function(e4) {
        const t4 = E(e4) ? e4.size() : wr(e4);
        switch (t4.length) {
          case 1:
            if (1 === t4[0]) return E(e4) ? n2([r2(1, e4.valueOf()[0])]) : [r2(1, e4[0])];
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          case 2: {
            const r3 = t4[0], i3 = t4[1];
            if (r3 === i3) return E(e4) ? n2(l2(e4.valueOf(), r3, i3), e4.storage()) : l2(e4, r3, i3);
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          }
          default:
            throw new RangeError("Matrix must be two dimensional (size: " + pr(t4) + ")");
        }
      }, any: function(e4) {
        return r2(1, e4);
      } });
      function l2(e4, t4, n3) {
        let l3, f2, p2, m2, d2;
        if (1 === t4) {
          if (m2 = e4[0][0], 0 === m2) throw Error("Cannot calculate inverse, determinant is zero");
          return [[r2(1, m2)]];
        }
        if (2 === t4) {
          const t5 = s2(e4);
          if (0 === t5) throw Error("Cannot calculate inverse, determinant is zero");
          return [[r2(e4[1][1], t5), r2(a2(e4[0][1]), t5)], [r2(a2(e4[1][0]), t5), r2(e4[0][0], t5)]];
        }
        {
          const s3 = e4.concat();
          for (l3 = 0; l3 < t4; l3++) s3[l3] = s3[l3].concat();
          const m3 = u2(t4).valueOf();
          for (let e5 = 0; e5 < n3; e5++) {
            let u3 = c2(s3[e5][e5]), h2 = e5;
            for (l3 = e5 + 1; l3 < t4; ) c2(s3[l3][e5]) > u3 && (u3 = c2(s3[l3][e5]), h2 = l3), l3++;
            if (0 === u3) throw Error("Cannot calculate inverse, determinant is zero");
            l3 = h2, l3 !== e5 && (d2 = s3[e5], s3[e5] = s3[l3], s3[l3] = d2, d2 = m3[e5], m3[e5] = m3[l3], m3[l3] = d2);
            const g2 = s3[e5], y2 = m3[e5];
            for (l3 = 0; l3 < t4; l3++) {
              const t5 = s3[l3], u4 = m3[l3];
              if (l3 !== e5) {
                if (0 !== t5[e5]) {
                  for (p2 = r2(a2(t5[e5]), g2[e5]), f2 = e5; f2 < n3; f2++) t5[f2] = i2(t5[f2], o2(p2, g2[f2]));
                  for (f2 = 0; f2 < n3; f2++) u4[f2] = i2(u4[f2], o2(p2, y2[f2]));
                }
              } else {
                for (p2 = g2[e5], f2 = e5; f2 < n3; f2++) t5[f2] = r2(t5[f2], p2);
                for (f2 = 0; f2 < n3; f2++) u4[f2] = r2(u4[f2], p2);
              }
            }
          }
          return m3;
        }
      }
    }), bd = "pinv", wd = de(bd, ["typed", "matrix", "inv", "deepEqual", "equal", "dotDivide", "dot", "ctranspose", "divideScalar", "multiply", "add", "Complex"], (e3) => {
      let { typed: t3, matrix: n2, inv: r2, deepEqual: i2, equal: o2, dotDivide: a2, dot: s2, ctranspose: u2, divideScalar: c2, multiply: l2, add: f2, Complex: p2 } = e3;
      return t3(bd, { "Array | Matrix": function(e4) {
        const t4 = E(e4) ? e4.size() : wr(e4);
        switch (t4.length) {
          case 1:
            return h2(e4) ? u2(e4) : 1 === t4[0] ? r2(e4) : a2(u2(e4), s2(e4, e4));
          case 2: {
            if (h2(e4)) return u2(e4);
            const i3 = t4[0], o3 = t4[1];
            if (i3 === o3) try {
              return r2(e4);
            } catch (e5) {
              if (!(e5 instanceof Error && e5.message.match(/Cannot calculate inverse, determinant is zero/))) throw e5;
            }
            return E(e4) ? n2(m2(e4.valueOf(), i3, o3), e4.storage()) : m2(e4, i3, o3);
          }
          default:
            throw new RangeError("Matrix must be two dimensional (size: " + pr(t4) + ")");
        }
      }, any: function(e4) {
        return o2(e4, 0) ? ae(e4) : c2(1, e4);
      } });
      function m2(e4, t4, n3) {
        const { C: i3, F: o3 } = function(e5, t5, n4) {
          const r3 = function(e6, t6, n5) {
            const r4 = ae(e6);
            let i4 = 0;
            for (let e7 = 0; e7 < t6; e7++) {
              if (n5 <= i4) return r4;
              let o4 = e7;
              for (; d2(r4[o4][i4]); ) if (o4++, t6 === o4 && (o4 = e7, i4++, n5 === i4)) return r4;
              [r4[o4], r4[e7]] = [r4[e7], r4[o4]];
              let s3 = r4[e7][i4];
              for (let t7 = 0; t7 < n5; t7++) r4[e7][t7] = a2(r4[e7][t7], s3);
              for (let o5 = 0; o5 < t6; o5++) if (o5 !== e7) {
                s3 = r4[o5][i4];
                for (let t7 = 0; t7 < n5; t7++) r4[o5][t7] = f2(r4[o5][t7], l2(-1, l2(s3, r4[e7][t7])));
              }
              i4++;
            }
            return r4;
          }(e5, t5, n4);
          return { C: e5.map((e6, n5) => e6.filter((e7, n6) => n6 < t5 && !d2(s2(r3[n6], r3[n6])))), F: r3.filter((e6, t6) => !d2(s2(r3[t6], r3[t6]))) };
        }(e4, t4, n3), c3 = l2(r2(l2(u2(i3), i3)), u2(i3)), p3 = l2(u2(o3), r2(l2(o3, u2(o3))));
        return l2(p3, c3);
      }
      function d2(e4) {
        return o2(f2(e4, p2(1, 1)), f2(0, p2(1, 1)));
      }
      function h2(e4) {
        return i2(f2(e4, p2(1, 1)), f2(l2(e4, 0), p2(1, 1)));
      }
    });
    const vd = de("eigs", ["config", "typed", "matrix", "addScalar", "equal", "subtract", "abs", "atan", "cos", "sin", "multiplyScalar", "divideScalar", "inv", "bignumber", "multiply", "add", "larger", "column", "flatten", "number", "complex", "sqrt", "diag", "size", "reshape", "qr", "usolve", "usolveAll", "im", "re", "smaller", "matrixFromColumns", "dot"], (e3) => {
      let { config: t3, typed: n2, matrix: r2, addScalar: i2, subtract: o2, equal: a2, abs: s2, atan: u2, cos: c2, sin: l2, multiplyScalar: f2, divideScalar: p2, inv: m2, bignumber: d2, multiply: y2, add: w2, larger: v2, column: N2, flatten: E2, number: A2, complex: S2, sqrt: M2, diag: C2, size: T2, reshape: B2, qr: F2, usolve: D2, usolveAll: O2, im: _2, re: z2, smaller: I2, matrixFromColumns: q2, dot: k2 } = e3;
      const R2 = function(e4) {
        let { config: t4, addScalar: n3, subtract: r3, abs: i3, atan: o3, cos: a3, sin: s3, multiplyScalar: u3, inv: c3, bignumber: l3, multiply: f3, add: p3 } = e4;
        function m3(e5, n4, r4) {
          const i4 = n4 - e5;
          return Math.abs(i4) <= t4.relTol ? Math.PI / 4 : 0.5 * Math.atan(2 * r4 / (n4 - e5));
        }
        function d3(e5, n4, a4) {
          const s4 = r3(n4, e5);
          return i3(s4) <= t4.relTol ? l3(-1).acos().div(4) : u3(0.5, o3(f3(2, a4, c3(s4))));
        }
        function h2(e5, t5, n4, r4) {
          const i4 = e5.length, o4 = Math.cos(t5), a4 = Math.sin(t5), s4 = Array(i4).fill(0), u4 = Array(i4).fill(0);
          for (let t6 = 0; t6 < i4; t6++) s4[t6] = o4 * e5[t6][n4] - a4 * e5[t6][r4], u4[t6] = a4 * e5[t6][n4] + o4 * e5[t6][r4];
          for (let t6 = 0; t6 < i4; t6++) e5[t6][n4] = s4[t6], e5[t6][r4] = u4[t6];
          return e5;
        }
        function g2(e5, t5, i4, o4) {
          const c4 = e5.length, f4 = a3(t5), p4 = s3(t5), m4 = Array(c4).fill(l3(0)), d4 = Array(c4).fill(l3(0));
          for (let t6 = 0; t6 < c4; t6++) m4[t6] = r3(u3(f4, e5[t6][i4]), u3(p4, e5[t6][o4])), d4[t6] = n3(u3(p4, e5[t6][i4]), u3(f4, e5[t6][o4]));
          for (let t6 = 0; t6 < c4; t6++) e5[t6][i4] = m4[t6], e5[t6][o4] = d4[t6];
          return e5;
        }
        function y3(e5, t5, i4, o4) {
          const c4 = e5.length, m4 = l3(a3(t5)), d4 = l3(s3(t5)), h3 = u3(m4, m4), g3 = u3(d4, d4), y4 = Array(c4).fill(l3(0)), x3 = Array(c4).fill(l3(0)), b3 = f3(l3(2), m4, d4, e5[i4][o4]), w4 = n3(r3(u3(h3, e5[i4][i4]), b3), u3(g3, e5[o4][o4])), v4 = p3(u3(g3, e5[i4][i4]), b3, u3(h3, e5[o4][o4]));
          for (let t6 = 0; t6 < c4; t6++) y4[t6] = r3(u3(m4, e5[i4][t6]), u3(d4, e5[o4][t6])), x3[t6] = n3(u3(d4, e5[i4][t6]), u3(m4, e5[o4][t6]));
          e5[i4][i4] = w4, e5[o4][o4] = v4, e5[i4][o4] = l3(0), e5[o4][i4] = l3(0);
          for (let t6 = 0; t6 < c4; t6++) t6 !== i4 && t6 !== o4 && (e5[i4][t6] = y4[t6], e5[t6][i4] = y4[t6], e5[o4][t6] = x3[t6], e5[t6][o4] = x3[t6]);
          return e5;
        }
        function x2(e5, t5, n4, r4) {
          const i4 = e5.length, o4 = Math.cos(t5), a4 = Math.sin(t5), s4 = o4 * o4, u4 = a4 * a4, c4 = Array(i4).fill(0), l4 = Array(i4).fill(0), f4 = s4 * e5[n4][n4] - 2 * o4 * a4 * e5[n4][r4] + u4 * e5[r4][r4], p4 = u4 * e5[n4][n4] + 2 * o4 * a4 * e5[n4][r4] + s4 * e5[r4][r4];
          for (let t6 = 0; t6 < i4; t6++) c4[t6] = o4 * e5[n4][t6] - a4 * e5[r4][t6], l4[t6] = a4 * e5[n4][t6] + o4 * e5[r4][t6];
          e5[n4][n4] = f4, e5[r4][r4] = p4, e5[n4][r4] = 0, e5[r4][n4] = 0;
          for (let t6 = 0; t6 < i4; t6++) t6 !== n4 && t6 !== r4 && (e5[n4][t6] = c4[t6], e5[t6][n4] = c4[t6], e5[r4][t6] = l4[t6], e5[t6][r4] = l4[t6]);
          return e5;
        }
        function b2(e5) {
          const t5 = e5.length;
          let n4 = 0, r4 = [0, 1];
          for (let i4 = 0; i4 < t5; i4++) for (let o4 = i4 + 1; o4 < t5; o4++) Math.abs(n4) < Math.abs(e5[i4][o4]) && (n4 = Math.abs(e5[i4][o4]), r4 = [i4, o4]);
          return [r4, n4];
        }
        function w3(e5) {
          const t5 = e5.length;
          let n4 = 0, r4 = [0, 1];
          for (let o4 = 0; o4 < t5; o4++) for (let a4 = o4 + 1; a4 < t5; a4++) i3(n4) < i3(e5[o4][a4]) && (n4 = i3(e5[o4][a4]), r4 = [o4, a4]);
          return [r4, n4];
        }
        function v3(e5, t5, n4) {
          const r4 = e5.length, o4 = Array(r4);
          let a4;
          if (n4) {
            a4 = Array(r4);
            for (let e6 = 0; e6 < r4; e6++) a4[e6] = Array(r4);
          }
          for (let s5 = 0; s5 < r4; s5++) {
            let u4 = 0, c4 = e5[0];
            for (let t6 = 0; t6 < e5.length; t6++) i3(e5[t6]) < i3(c4) && (u4 = t6, c4 = e5[u4]);
            if (o4[s5] = e5.splice(u4, 1)[0], n4) for (let e6 = 0; e6 < r4; e6++) a4[s5][e6] = t5[e6][u4], t5[e6].splice(u4, 1);
          }
          if (!n4) return { values: o4 };
          const s4 = a4.map((e6, t6) => ({ value: o4[t6], vector: e6 }));
          return { values: o4, eigenvectors: s4 };
        }
        return function(e5, n4) {
          let r4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t4.relTol, o4 = arguments.length > 3 ? arguments[3] : void 0, a4 = arguments.length > 4 ? arguments[4] : void 0;
          if ("number" === o4) return function(e6, t5, n5) {
            const r5 = e6.length, i4 = Math.abs(t5 / r5);
            let o5, a5;
            if (n5) {
              a5 = new Array(r5);
              for (let e7 = 0; e7 < r5; e7++) a5[e7] = Array(r5).fill(0), a5[e7][e7] = 1;
            }
            let s4 = b2(e6);
            for (; Math.abs(s4[1]) >= Math.abs(i4); ) {
              const t6 = s4[0][0], r6 = s4[0][1];
              o5 = m3(e6[t6][t6], e6[r6][r6], e6[t6][r6]), e6 = x2(e6, o5, t6, r6), n5 && (a5 = h2(a5, o5, t6, r6)), s4 = b2(e6);
            }
            const u4 = Array(r5).fill(0);
            for (let t6 = 0; t6 < r5; t6++) u4[t6] = e6[t6][t6];
            return v3(ae(u4), a5, n5);
          }(e5, r4, a4);
          if ("BigNumber" === o4) return function(e6, t5, n5) {
            const r5 = e6.length, o5 = i3(t5 / r5);
            let a5, s4;
            if (n5) {
              s4 = new Array(r5);
              for (let e7 = 0; e7 < r5; e7++) s4[e7] = Array(r5).fill(0), s4[e7][e7] = 1;
            }
            let u4 = w3(e6);
            for (; i3(u4[1]) >= i3(o5); ) {
              const t6 = u4[0][0], r6 = u4[0][1];
              a5 = d3(e6[t6][t6], e6[r6][r6], e6[t6][r6]), e6 = y3(e6, a5, t6, r6), n5 && (s4 = g2(s4, a5, t6, r6)), u4 = w3(e6);
            }
            const c4 = Array(r5).fill(0);
            for (let t6 = 0; t6 < r5; t6++) c4[t6] = e6[t6][t6];
            return v3(ae(c4), s4, n5);
          }(e5, r4, a4);
          throw TypeError("Unsupported data type: " + o4);
        };
      }({ config: t3, addScalar: i2, subtract: o2, column: N2, flatten: E2, equal: a2, abs: s2, atan: u2, cos: c2, sin: l2, multiplyScalar: f2, inv: m2, bignumber: d2, complex: S2, multiply: y2, add: w2 }), P2 = function(e4) {
        let { addScalar: t4, subtract: n3, flatten: r3, multiply: i3, multiplyScalar: o3, divideScalar: a3, sqrt: s3, abs: u3, bignumber: c3, diag: l3, size: f3, reshape: p3, inv: m3, qr: d3, usolve: h2, usolveAll: g2, equal: y3, complex: x2, larger: b2, smaller: w3, matrixFromColumns: v3, dot: N3 } = e4;
        function E3(e5, r4, i4, a4) {
          const u4 = t4(e5, a4), c4 = n3(o3(e5, a4), o3(r4, i4)), l4 = o3(u4, 0.5), f4 = o3(s3(n3(o3(u4, u4), o3(4, c4))), 0.5);
          return [t4(l4, f4), n3(l4, f4)];
        }
        function A3(e5, t5, r4, i4, o4, a4, s4, l4) {
          const f4 = "BigNumber" === l4, p4 = "Complex" === l4, m4 = f4 ? c3(0) : p4 ? x2(0) : 0, d4 = f4 ? c3(1) : p4 ? x2(1) : 1;
          if (w3(u3(r4), s4)) return [[d4, m4], [m4, d4]];
          if (b2(u3(n3(o4, a4)), s4)) return [[n3(o4, i4), n3(a4, i4)], [r4, r4]];
          const h3 = n3(e5, o4), g3 = n3(i4, o4);
          return w3(u3(t5), s4) && w3(u3(g3), s4) ? [[h3, d4], [r4, m4]] : [[t5, m4], [g3, d4]];
        }
        function S3(e5, t5) {
          for (let n4 = 0; n4 < e5.length; n4++) e5[n4].push(...Array(t5 - e5[n4].length).fill(0));
          for (let n4 = e5.length; n4 < t5; n4++) e5.push(Array(t5).fill(0)), e5[n4][n4] = 1;
          return e5;
        }
        function M3(e5, t5, n4) {
          for (let r4 = 0; r4 < e5.length; r4++) if (n4(e5[r4], t5)) return r4;
          return -1;
        }
        function C3(e5, t5, n4, r4, i4) {
          const o4 = "BigNumber" === i4 ? c3(1e3) : 1e3;
          let a4, s4 = 0;
          for (; s4 < 5; ++s4) {
            a4 = T3(t5, n4, i4);
            try {
              a4 = h2(e5, a4);
            } catch (e6) {
              continue;
            }
            if (b2(F3(a4), o4)) break;
          }
          if (s4 >= 5) return null;
          for (s4 = 0; ; ) {
            const t6 = h2(e5, a4);
            if (w3(F3(B3(a4, [t6])), r4)) break;
            if (++s4 >= 10) return null;
            a4 = D3(t6);
          }
          return a4;
        }
        function T3(e5, t5, n4) {
          const r4 = "BigNumber" === n4, i4 = "Complex" === n4;
          let o4 = Array(e5).fill(0).map((e6) => 2 * Math.random() - 1);
          return r4 && (o4 = o4.map((e6) => c3(e6))), i4 && (o4 = o4.map((e6) => x2(e6))), o4 = B3(o4, t5), D3(o4, n4);
        }
        function B3(e5, t5) {
          const r4 = f3(e5);
          for (let o4 of t5) o4 = p3(o4, r4), e5 = n3(e5, i3(a3(N3(o4, e5), N3(o4, o4)), o4));
          return e5;
        }
        function F3(e5) {
          return u3(s3(N3(e5, e5)));
        }
        function D3(e5, t5) {
          const n4 = "Complex" === t5, r4 = "BigNumber" === t5 ? c3(1) : n4 ? x2(1) : 1;
          return i3(a3(r4, F3(e5)), e5);
        }
        return function(e5, s4, f4, p4) {
          let h3 = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const v4 = function(e6, n4, r4, i4, s5) {
            const f5 = "BigNumber" === i4, p5 = "Complex" === i4, m4 = f5 ? c3(0) : 0, d4 = f5 ? c3(1) : p5 ? x2(1) : 1, h4 = f5 ? c3(1) : 1, g3 = f5 ? c3(10) : 2, v5 = o3(g3, g3);
            let N5;
            s5 && (N5 = Array(n4).fill(d4));
            let E4 = false;
            for (; !E4; ) {
              E4 = true;
              for (let r5 = 0; r5 < n4; r5++) {
                let i5 = m4, c4 = m4;
                for (let o4 = 0; o4 < n4; o4++) r5 !== o4 && (i5 = t4(i5, u3(e6[o4][r5])), c4 = t4(c4, u3(e6[r5][o4])));
                if (!y3(i5, 0) && !y3(c4, 0)) {
                  let u4 = h4, l4 = i5;
                  const f6 = a3(c4, g3), p6 = o3(c4, g3);
                  for (; w3(l4, f6); ) l4 = o3(l4, v5), u4 = o3(u4, g3);
                  for (; b2(l4, p6); ) l4 = a3(l4, v5), u4 = a3(u4, g3);
                  if (w3(a3(t4(l4, c4), u4), o3(t4(i5, c4), 0.95))) {
                    E4 = false;
                    const t5 = a3(1, u4);
                    for (let i6 = 0; i6 < n4; i6++) r5 !== i6 && (e6[r5][i6] = o3(e6[r5][i6], t5), e6[i6][r5] = o3(e6[i6][r5], u4));
                    s5 && (N5[r5] = o3(N5[r5], t5));
                  }
                }
              }
            }
            return s5 ? l3(N5) : null;
          }(e5, s4, 0, p4, h3);
          !function(e6, r4, i4, s5, l4, f5) {
            const p5 = "BigNumber" === s5, m4 = "Complex" === s5, d4 = p5 ? c3(0) : m4 ? x2(0) : 0;
            p5 && (i4 = c3(i4));
            for (let s6 = 0; s6 < r4 - 2; s6++) {
              let c4 = 0, p6 = d4;
              for (let t5 = s6 + 1; t5 < r4; t5++) {
                const n4 = e6[t5][s6];
                w3(u3(p6), u3(n4)) && (p6 = n4, c4 = t5);
              }
              if (!w3(u3(p6), i4)) {
                if (c4 !== s6 + 1) {
                  const t5 = e6[c4];
                  e6[c4] = e6[s6 + 1], e6[s6 + 1] = t5;
                  for (let t6 = 0; t6 < r4; t6++) {
                    const n4 = e6[t6][c4];
                    e6[t6][c4] = e6[t6][s6 + 1], e6[t6][s6 + 1] = n4;
                  }
                  if (l4) {
                    const e7 = f5[c4];
                    f5[c4] = f5[s6 + 1], f5[s6 + 1] = e7;
                  }
                }
                for (let i5 = s6 + 2; i5 < r4; i5++) {
                  const u4 = a3(e6[i5][s6], p6);
                  if (0 !== u4) {
                    for (let t5 = 0; t5 < r4; t5++) e6[i5][t5] = n3(e6[i5][t5], o3(u4, e6[s6 + 1][t5]));
                    for (let n4 = 0; n4 < r4; n4++) e6[n4][s6 + 1] = t4(e6[n4][s6 + 1], o3(u4, e6[n4][i5]));
                    if (l4) for (let e7 = 0; e7 < r4; e7++) f5[i5][e7] = n3(f5[i5][e7], o3(u4, f5[s6 + 1][e7]));
                  }
                }
              }
            }
          }(e5, s4, f4, p4, h3, v4);
          const { values: N4, C: T4 } = function(e6, r4, o4, a4, s5) {
            const f5 = "BigNumber" === a4, p5 = "Complex" === a4, m4 = f5 ? c3(1) : p5 ? x2(1) : 1;
            f5 && (o4 = c3(o4));
            let h4 = ae(e6);
            const g3 = [];
            let y4 = r4;
            const b3 = [];
            let v5 = s5 ? l3(Array(r4).fill(m4)) : void 0, N5 = s5 ? l3(Array(y4).fill(m4)) : void 0, M4 = 0;
            for (; M4 <= 100; ) {
              M4 += 1;
              const e7 = h4[y4 - 1][y4 - 1];
              for (let t5 = 0; t5 < y4; t5++) h4[t5][t5] = n3(h4[t5][t5], e7);
              const { Q: c4, R: f6 } = d3(h4);
              h4 = i3(f6, c4);
              for (let n4 = 0; n4 < y4; n4++) h4[n4][n4] = t4(h4[n4][n4], e7);
              if (s5 && (N5 = i3(N5, c4)), 1 === y4 || w3(u3(h4[y4 - 1][y4 - 2]), o4)) {
                M4 = 0, g3.push(h4[y4 - 1][y4 - 1]), s5 && (b3.unshift([[1]]), S3(N5, r4), v5 = i3(v5, N5), y4 > 1 && (N5 = l3(Array(y4 - 1).fill(m4)))), y4 -= 1, h4.pop();
                for (let e8 = 0; e8 < y4; e8++) h4[e8].pop();
              } else if (2 === y4 || w3(u3(h4[y4 - 2][y4 - 3]), o4)) {
                M4 = 0;
                const e8 = E3(h4[y4 - 2][y4 - 2], h4[y4 - 2][y4 - 1], h4[y4 - 1][y4 - 2], h4[y4 - 1][y4 - 1]);
                g3.push(...e8), s5 && (b3.unshift(A3(h4[y4 - 2][y4 - 2], h4[y4 - 2][y4 - 1], h4[y4 - 1][y4 - 2], h4[y4 - 1][y4 - 1], e8[0], e8[1], o4, a4)), S3(N5, r4), v5 = i3(v5, N5), y4 > 2 && (N5 = l3(Array(y4 - 2).fill(m4)))), y4 -= 2, h4.pop(), h4.pop();
                for (let e9 = 0; e9 < y4; e9++) h4[e9].pop(), h4[e9].pop();
              }
              if (0 === y4) break;
            }
            if (g3.sort((e7, t5) => +n3(u3(e7), u3(t5))), M4 > 100) {
              const e7 = Error("The eigenvalues failed to converge. Only found these eigenvalues: " + g3.join(", "));
              throw e7.values = g3, e7.vectors = [], e7;
            }
            const C4 = s5 ? i3(v5, function(e7, t5) {
              const n4 = [];
              for (let e8 = 0; e8 < t5; e8++) n4[e8] = Array(t5).fill(0);
              let r5 = 0;
              for (const t6 of e7) {
                const e8 = t6.length;
                for (let i4 = 0; i4 < e8; i4++) for (let o5 = 0; o5 < e8; o5++) n4[r5 + i4][r5 + o5] = t6[i4][o5];
                r5 += e8;
              }
              return n4;
            }(b3, r4)) : void 0;
            return { values: g3, C: C4 };
          }(e5, s4, f4, p4, h3);
          if (h3) {
            const t5 = function(e6, t6, o4, a4, s5, u4, f5) {
              const p5 = m3(o4), d4 = i3(p5, e6, o4), h4 = "BigNumber" === f5, b3 = "Complex" === f5, w4 = h4 ? c3(0) : b3 ? x2(0) : 0, v5 = h4 ? c3(1) : b3 ? x2(1) : 1, N5 = [], E4 = [];
              for (const e7 of s5) {
                const t7 = M3(N5, e7, y3);
                -1 === t7 ? (N5.push(e7), E4.push(1)) : E4[t7] += 1;
              }
              const A4 = [], S4 = N5.length, T5 = Array(t6).fill(w4), B4 = l3(Array(t6).fill(v5));
              for (let e7 = 0; e7 < S4; e7++) {
                const s6 = N5[e7], c4 = n3(d4, i3(s6, B4));
                let l4 = g2(c4, T5);
                for (l4.shift(); l4.length < E4[e7]; ) {
                  const e8 = C3(c4, t6, l4, u4, f5);
                  if (null === e8) break;
                  l4.push(e8);
                }
                const p6 = i3(m3(a4), o4);
                l4 = l4.map((e8) => i3(p6, e8)), A4.push(...l4.map((e8) => ({ value: s6, vector: r3(e8) })));
              }
              return A4;
            }(e5, s4, T4, v4, N4, f4, p4);
            return { values: N4, eigenvectors: t5 };
          }
          return { values: N4 };
        };
      }({ config: t3, addScalar: i2, subtract: o2, multiply: y2, multiplyScalar: f2, flatten: E2, divideScalar: p2, sqrt: M2, abs: s2, bignumber: d2, diag: C2, size: T2, reshape: B2, qr: F2, inv: m2, usolve: D2, usolveAll: O2, equal: a2, complex: S2, larger: v2, smaller: I2, matrixFromColumns: q2, dot: k2 });
      return n2("eigs", { Array: function(e4) {
        return U2(r2(e4));
      }, "Array, number|BigNumber": function(e4, t4) {
        return U2(r2(e4), { precision: t4 });
      }, "Array, Object": (e4, t4) => U2(r2(e4), t4), Matrix: function(e4) {
        return U2(e4, { matricize: true });
      }, "Matrix, number|BigNumber": function(e4, t4) {
        return U2(e4, { precision: t4, matricize: true });
      }, "Matrix, Object": function(e4, t4) {
        const n3 = { matricize: true };
        return sr(n3, t4), U2(e4, n3);
      } });
      function U2(e4) {
        var n3;
        let i3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const a3 = !("eigenvectors" in i3) || i3.eigenvectors, u3 = function(e5, t4, n4) {
          const r3 = e5.toArray(), i4 = e5.size();
          if (2 !== i4.length || i4[0] !== i4[1]) throw new RangeError(`Matrix must be square (size: ${pr(i4)})`);
          const a4 = i4[0];
          if (function(e6, t5, n5) {
            for (let r4 = 0; r4 < t5; r4++) for (let i5 = 0; i5 < t5; i5++) if (v2(d2(s2(_2(e6[r4][i5]))), n5)) return false;
            return true;
          }(r3, a4, t4) && (function(e6, t5) {
            for (let n5 = 0; n5 < t5; n5++) for (let r4 = 0; r4 < t5; r4++) e6[n5][r4] = z2(e6[n5][r4]);
          }(r3, a4), function(e6, t5, n5) {
            for (let r4 = 0; r4 < t5; r4++) for (let i5 = r4; i5 < t5; i5++) if (v2(d2(s2(o2(e6[r4][i5], e6[i5][r4]))), n5)) return false;
            return true;
          }(r3, a4, t4))) {
            const i5 = j2(e5, r3, a4);
            return R2(r3, a4, t4, i5, n4);
          }
          const u4 = j2(e5, r3, a4);
          return P2(r3, a4, t4, u4, n4);
        }(e4, null !== (n3 = i3.precision) && void 0 !== n3 ? n3 : t3.relTol, a3);
        return i3.matricize && (u3.values = r2(u3.values), a3 && (u3.eigenvectors = u3.eigenvectors.map((e5) => {
          let { value: t4, vector: n4 } = e5;
          return { value: t4, vector: r2(n4) };
        }))), a3 && Object.defineProperty(u3, "vectors", { enumerable: false, get: () => {
          throw new Error("eigs(M).vectors replaced with eigs(M).eigenvectors");
        } }), u3;
      }
      function j2(e4, t4, n3) {
        const r3 = e4.datatype();
        if ("number" === r3 || "BigNumber" === r3 || "Complex" === r3) return r3;
        let i3 = false, o3 = false, a3 = false;
        for (let e5 = 0; e5 < n3; e5++) for (let r4 = 0; r4 < n3; r4++) {
          const n4 = t4[e5][r4];
          if (h(n4) || b(n4)) i3 = true;
          else if (g(n4)) o3 = true;
          else {
            if (!x(n4)) throw TypeError("Unsupported type in Matrix: " + oe(n4));
            a3 = true;
          }
        }
        if (o3 && a3 && console.warn("Complex BigNumbers not supported, this operation will lose precission."), a3) {
          for (let e5 = 0; e5 < n3; e5++) for (let r4 = 0; r4 < n3; r4++) t4[e5][r4] = S2(t4[e5][r4]);
          return "Complex";
        }
        if (o3) {
          for (let e5 = 0; e5 < n3; e5++) for (let r4 = 0; r4 < n3; r4++) t4[e5][r4] = d2(t4[e5][r4]);
          return "BigNumber";
        }
        if (i3) {
          for (let e5 = 0; e5 < n3; e5++) for (let r4 = 0; r4 < n3; r4++) t4[e5][r4] = A2(t4[e5][r4]);
          return "number";
        }
        throw TypeError("Matrix contains unsupported types only.");
      }
    }), Nd = "expm", Ed = de(Nd, ["typed", "abs", "add", "identity", "inv", "multiply"], (e3) => {
      let { typed: t3, abs: n2, add: r2, identity: i2, inv: o2, multiply: a2 } = e3;
      return t3(Nd, { Matrix: function(e4) {
        const t4 = e4.size();
        if (2 !== t4.length || t4[0] !== t4[1]) throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
        const u2 = t4[0], c2 = function(e5) {
          const t5 = e5.size()[0];
          let r3 = 0;
          for (let i3 = 0; i3 < t5; i3++) {
            let o3 = 0;
            for (let r4 = 0; r4 < t5; r4++) o3 += n2(e5.get([i3, r4]));
            r3 = Math.max(o3, r3);
          }
          return r3;
        }(e4), l2 = function(e5) {
          for (let t5 = 0; t5 < 30; t5++) for (let n3 = 0; n3 <= t5; n3++) {
            const r3 = t5 - n3;
            if (s2(e5, n3, r3) < 1e-15) return { q: n3, j: r3 };
          }
          throw new Error("Could not find acceptable parameters to compute the matrix exponential (try increasing maxSearchSize in expm.js)");
        }(c2), f2 = l2.q, p2 = l2.j, m2 = a2(e4, Math.pow(2, -p2));
        let d2 = i2(u2), h2 = i2(u2), g2 = 1, y2 = m2, x2 = -1;
        for (let e5 = 1; e5 <= f2; e5++) e5 > 1 && (y2 = a2(y2, m2), x2 = -x2), g2 = g2 * (f2 - e5 + 1) / ((2 * f2 - e5 + 1) * e5), d2 = r2(d2, a2(g2, y2)), h2 = r2(h2, a2(g2 * x2, y2));
        let b2 = a2(o2(h2), d2);
        for (let e5 = 0; e5 < p2; e5++) b2 = a2(b2, b2);
        return M(e4) ? e4.createSparseMatrix(b2) : b2;
      } });
      function s2(e4, t4, n3) {
        let r3 = 1;
        for (let e5 = 2; e5 <= t4; e5++) r3 *= e5;
        let i3 = r3;
        for (let e5 = t4 + 1; e5 <= 2 * t4; e5++) i3 *= e5;
        const o3 = i3 * (2 * t4 + 1);
        return 8 * Math.pow(e4 / Math.pow(2, n3), 2 * t4) * r3 * r3 / (i3 * o3);
      }
    }), Ad = "sqrtm", Sd = de(Ad, ["typed", "abs", "add", "multiply", "map", "sqrt", "subtract", "inv", "size", "max", "identity"], (e3) => {
      let { typed: t3, abs: n2, add: r2, multiply: i2, map: o2, sqrt: a2, subtract: s2, inv: u2, size: c2, max: l2, identity: f2 } = e3;
      const p2 = 1e-6;
      function m2(e4) {
        let t4, o3 = 0, a3 = e4, m3 = f2(c2(e4));
        do {
          const e5 = a3;
          if (a3 = i2(0.5, r2(e5, u2(m3))), m3 = i2(0.5, r2(m3, u2(e5))), t4 = l2(n2(s2(a3, e5))), t4 > p2 && ++o3 > 1e3) throw new Error("computing square root of matrix: iterative method could not converge");
        } while (t4 > p2);
        return a3;
      }
      return t3(Ad, { "Array | Matrix": function(e4) {
        const t4 = E(e4) ? e4.size() : wr(e4);
        switch (t4.length) {
          case 1:
            if (1 === t4[0]) return o2(e4, a2);
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          case 2:
            if (t4[0] === t4[1]) return m2(e4);
            throw new RangeError("Matrix must be square (size: " + pr(t4) + ")");
          default:
            throw new RangeError("Matrix must be at most two dimensional (size: " + pr(t4) + ")");
        }
      } });
    }), Md = "sylvester", Cd = de(Md, ["typed", "schur", "matrixFromColumns", "matrix", "multiply", "range", "concat", "transpose", "index", "subset", "add", "subtract", "identity", "lusolve", "abs"], (e3) => {
      let { typed: t3, schur: n2, matrixFromColumns: r2, matrix: i2, multiply: o2, range: a2, concat: s2, transpose: u2, index: c2, subset: l2, add: f2, subtract: p2, identity: m2, lusolve: d2, abs: h2, config: g2 } = e3;
      return t3(Md, { "Matrix, Matrix, Matrix": y2, "Array, Matrix, Matrix": function(e4, t4, n3) {
        return y2(i2(e4), t4, n3);
      }, "Array, Array, Matrix": function(e4, t4, n3) {
        return y2(i2(e4), i2(t4), n3);
      }, "Array, Matrix, Array": function(e4, t4, n3) {
        return y2(i2(e4), t4, i2(n3));
      }, "Matrix, Array, Matrix": function(e4, t4, n3) {
        return y2(e4, i2(t4), n3);
      }, "Matrix, Array, Array": function(e4, t4, n3) {
        return y2(e4, i2(t4), i2(n3));
      }, "Matrix, Matrix, Array": function(e4, t4, n3) {
        return y2(e4, t4, i2(n3));
      }, "Array, Array, Array": function(e4, t4, n3) {
        return y2(i2(e4), i2(t4), i2(n3)).toArray();
      } });
      function y2(e4, t4, g3) {
        const y3 = t4.size()[0], x2 = e4.size()[0], b2 = n2(e4), w2 = b2.T, v2 = b2.U, N2 = n2(o2(-1, t4)), E2 = N2.T, A2 = N2.U, S2 = o2(o2(u2(v2), g3), A2), M2 = a2(0, x2), C2 = [], T2 = (e5, t5) => s2(e5, t5, 1), B2 = (e5, t5) => s2(e5, t5, 0);
        for (let e5 = 0; e5 < y3; e5++) if (e5 < y3 - 1 && h2(l2(E2, c2(e5 + 1, e5))) > 1e-5) {
          let t5 = B2(l2(S2, c2(M2, [e5])), l2(S2, c2(M2, [e5 + 1])));
          for (let n4 = 0; n4 < e5; n4++) t5 = f2(t5, B2(o2(C2[n4], l2(E2, c2(n4, e5))), o2(C2[n4], l2(E2, c2(n4, e5 + 1)))));
          const n3 = o2(m2(x2), o2(-1, l2(E2, c2(e5, e5)))), r3 = o2(m2(x2), o2(-1, l2(E2, c2(e5 + 1, e5)))), i3 = o2(m2(x2), o2(-1, l2(E2, c2(e5, e5 + 1)))), s3 = o2(m2(x2), o2(-1, l2(E2, c2(e5 + 1, e5 + 1)))), u3 = B2(T2(f2(w2, n3), r3), T2(i3, f2(w2, s3))), p3 = d2(u3, t5);
          C2[e5] = p3.subset(c2(a2(0, x2), [0])), C2[e5 + 1] = p3.subset(c2(a2(x2, 2 * x2), [0])), e5++;
        } else {
          let t5 = l2(S2, c2(M2, [e5]));
          for (let n4 = 0; n4 < e5; n4++) t5 = f2(t5, o2(C2[n4], l2(E2, c2(n4, e5))));
          const n3 = l2(E2, c2(e5, e5)), r3 = p2(w2, o2(n3, m2(x2)));
          C2[e5] = d2(r3, t5);
        }
        const F2 = i2(r2(...C2));
        return o2(v2, o2(F2, u2(A2)));
      }
    }), Td = "schur", Bd = de(Td, ["typed", "matrix", "identity", "multiply", "qr", "norm", "subtract"], (e3) => {
      let { typed: t3, matrix: n2, identity: r2, multiply: i2, qr: o2, norm: a2, subtract: s2 } = e3;
      return t3(Td, { Array: function(e4) {
        const t4 = u2(n2(e4));
        return { U: t4.U.valueOf(), T: t4.T.valueOf() };
      }, Matrix: function(e4) {
        return u2(e4);
      } });
      function u2(e4) {
        const t4 = e4.size()[0];
        let n3, u3 = e4, c2 = r2(t4), l2 = 0;
        do {
          n3 = u3;
          const e5 = o2(u3), t5 = e5.Q, r3 = e5.R;
          if (u3 = i2(r3, t5), c2 = i2(c2, t5), l2++ > 100) break;
        } while (a2(s2(u3, n3)) > 1e-4);
        return { U: c2, T: u3 };
      }
    }), Fd = "lyap", Dd = de(Fd, ["typed", "matrix", "sylvester", "multiply", "transpose"], (e3) => {
      let { typed: t3, matrix: n2, sylvester: r2, multiply: i2, transpose: o2 } = e3;
      return t3(Fd, { "Matrix, Matrix": function(e4, t4) {
        return r2(e4, o2(e4), i2(-1, t4));
      }, "Array, Matrix": function(e4, t4) {
        return r2(n2(e4), o2(n2(e4)), i2(-1, t4));
      }, "Matrix, Array": function(e4, t4) {
        return r2(e4, o2(n2(e4)), n2(i2(-1, t4)));
      }, "Array, Array": function(e4, t4) {
        return r2(n2(e4), o2(n2(e4)), n2(i2(-1, t4))).toArray();
      } });
    }), Od = de("divide", ["typed", "matrix", "multiply", "equalScalar", "divideScalar", "inv"], (e3) => {
      let { typed: t3, matrix: n2, multiply: r2, equalScalar: i2, divideScalar: o2, inv: a2 } = e3;
      const s2 = $o({ typed: t3, equalScalar: i2 }), u2 = Go({ typed: t3 });
      return t3("divide", se({ "Array | Matrix, Array | Matrix": function(e4, t4) {
        return r2(e4, a2(t4));
      }, "DenseMatrix, any": function(e4, t4) {
        return u2(e4, t4, o2, false);
      }, "SparseMatrix, any": function(e4, t4) {
        return s2(e4, t4, o2, false);
      }, "Array, any": function(e4, t4) {
        return u2(n2(e4), t4, o2, false).valueOf();
      }, "any, Array | Matrix": function(e4, t4) {
        return r2(e4, a2(t4));
      } }, o2.signatures));
    }), _d = "distance", zd = de(_d, ["typed", "addScalar", "subtractScalar", "divideScalar", "multiplyScalar", "deepEqual", "sqrt", "abs"], (e3) => {
      let { typed: t3, addScalar: n2, subtractScalar: r2, multiplyScalar: i2, divideScalar: o2, deepEqual: a2, sqrt: s2, abs: u2 } = e3;
      return t3(_d, { "Array, Array, Array": function(e4, t4, n3) {
        if (2 === e4.length && 2 === t4.length && 2 === n3.length) {
          if (!l2(e4)) throw new TypeError("Array with 2 numbers or BigNumbers expected for first argument");
          if (!l2(t4)) throw new TypeError("Array with 2 numbers or BigNumbers expected for second argument");
          if (!l2(n3)) throw new TypeError("Array with 2 numbers or BigNumbers expected for third argument");
          if (a2(t4, n3)) throw new TypeError("LinePoint1 should not be same with LinePoint2");
          const o3 = r2(n3[1], t4[1]), s3 = r2(t4[0], n3[0]), u3 = r2(i2(n3[0], t4[1]), i2(t4[0], n3[1]));
          return h2(e4[0], e4[1], o3, s3, u3);
        }
        throw new TypeError("Invalid Arguments: Try again");
      }, "Object, Object, Object": function(e4, t4, n3) {
        if (2 === Object.keys(e4).length && 2 === Object.keys(t4).length && 2 === Object.keys(n3).length) {
          if (!l2(e4)) throw new TypeError("Values of pointX and pointY should be numbers or BigNumbers");
          if (!l2(t4)) throw new TypeError("Values of lineOnePtX and lineOnePtY should be numbers or BigNumbers");
          if (!l2(n3)) throw new TypeError("Values of lineTwoPtX and lineTwoPtY should be numbers or BigNumbers");
          if (a2(d2(t4), d2(n3))) throw new TypeError("LinePoint1 should not be same with LinePoint2");
          if ("pointX" in e4 && "pointY" in e4 && "lineOnePtX" in t4 && "lineOnePtY" in t4 && "lineTwoPtX" in n3 && "lineTwoPtY" in n3) {
            const o3 = r2(n3.lineTwoPtY, t4.lineOnePtY), a3 = r2(t4.lineOnePtX, n3.lineTwoPtX), s3 = r2(i2(n3.lineTwoPtX, t4.lineOnePtY), i2(t4.lineOnePtX, n3.lineTwoPtY));
            return h2(e4.pointX, e4.pointY, o3, a3, s3);
          }
          throw new TypeError("Key names do not match");
        }
        throw new TypeError("Invalid Arguments: Try again");
      }, "Array, Array": function(e4, t4) {
        if (2 === e4.length && 3 === t4.length) {
          if (!l2(e4)) throw new TypeError("Array with 2 numbers or BigNumbers expected for first argument");
          if (!f2(t4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for second argument");
          return h2(e4[0], e4[1], t4[0], t4[1], t4[2]);
        }
        if (3 === e4.length && 6 === t4.length) {
          if (!f2(e4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for first argument");
          if (!m2(t4)) throw new TypeError("Array with 6 numbers or BigNumbers expected for second argument");
          return y2(e4[0], e4[1], e4[2], t4[0], t4[1], t4[2], t4[3], t4[4], t4[5]);
        }
        if (e4.length === t4.length && e4.length > 0) {
          if (!p2(e4)) throw new TypeError("All values of an array should be numbers or BigNumbers");
          if (!p2(t4)) throw new TypeError("All values of an array should be numbers or BigNumbers");
          return x2(e4, t4);
        }
        throw new TypeError("Invalid Arguments: Try again");
      }, "Object, Object": function(e4, t4) {
        if (2 === Object.keys(e4).length && 3 === Object.keys(t4).length) {
          if (!l2(e4)) throw new TypeError("Values of pointX and pointY should be numbers or BigNumbers");
          if (!f2(t4)) throw new TypeError("Values of xCoeffLine, yCoeffLine and constant should be numbers or BigNumbers");
          if ("pointX" in e4 && "pointY" in e4 && "xCoeffLine" in t4 && "yCoeffLine" in t4 && "constant" in t4) return h2(e4.pointX, e4.pointY, t4.xCoeffLine, t4.yCoeffLine, t4.constant);
          throw new TypeError("Key names do not match");
        }
        if (3 === Object.keys(e4).length && 6 === Object.keys(t4).length) {
          if (!f2(e4)) throw new TypeError("Values of pointX, pointY and pointZ should be numbers or BigNumbers");
          if (!m2(t4)) throw new TypeError("Values of x0, y0, z0, a, b and c should be numbers or BigNumbers");
          if ("pointX" in e4 && "pointY" in e4 && "x0" in t4 && "y0" in t4 && "z0" in t4 && "a" in t4 && "b" in t4 && "c" in t4) return y2(e4.pointX, e4.pointY, e4.pointZ, t4.x0, t4.y0, t4.z0, t4.a, t4.b, t4.c);
          throw new TypeError("Key names do not match");
        }
        if (2 === Object.keys(e4).length && 2 === Object.keys(t4).length) {
          if (!l2(e4)) throw new TypeError("Values of pointOneX and pointOneY should be numbers or BigNumbers");
          if (!l2(t4)) throw new TypeError("Values of pointTwoX and pointTwoY should be numbers or BigNumbers");
          if ("pointOneX" in e4 && "pointOneY" in e4 && "pointTwoX" in t4 && "pointTwoY" in t4) return x2([e4.pointOneX, e4.pointOneY], [t4.pointTwoX, t4.pointTwoY]);
          throw new TypeError("Key names do not match");
        }
        if (3 === Object.keys(e4).length && 3 === Object.keys(t4).length) {
          if (!f2(e4)) throw new TypeError("Values of pointOneX, pointOneY and pointOneZ should be numbers or BigNumbers");
          if (!f2(t4)) throw new TypeError("Values of pointTwoX, pointTwoY and pointTwoZ should be numbers or BigNumbers");
          if ("pointOneX" in e4 && "pointOneY" in e4 && "pointOneZ" in e4 && "pointTwoX" in t4 && "pointTwoY" in t4 && "pointTwoZ" in t4) return x2([e4.pointOneX, e4.pointOneY, e4.pointOneZ], [t4.pointTwoX, t4.pointTwoY, t4.pointTwoZ]);
          throw new TypeError("Key names do not match");
        }
        throw new TypeError("Invalid Arguments: Try again");
      }, Array: function(e4) {
        if (!function(e5) {
          if (2 === e5[0].length && c2(e5[0][0]) && c2(e5[0][1])) {
            if (e5.some((e6) => 2 !== e6.length || !c2(e6[0]) || !c2(e6[1]))) return false;
          } else {
            if (!(3 === e5[0].length && c2(e5[0][0]) && c2(e5[0][1]) && c2(e5[0][2]))) return false;
            if (e5.some((e6) => 3 !== e6.length || !c2(e6[0]) || !c2(e6[1]) || !c2(e6[2]))) return false;
          }
          return true;
        }(e4)) throw new TypeError("Incorrect array format entered for pairwise distance calculation");
        return function(e5) {
          const t4 = [];
          let n3 = [], r3 = [];
          for (let i3 = 0; i3 < e5.length - 1; i3++) for (let o3 = i3 + 1; o3 < e5.length; o3++) 2 === e5[0].length ? (n3 = [e5[i3][0], e5[i3][1]], r3 = [e5[o3][0], e5[o3][1]]) : 3 === e5[0].length && (n3 = [e5[i3][0], e5[i3][1], e5[i3][2]], r3 = [e5[o3][0], e5[o3][1], e5[o3][2]]), t4.push(x2(n3, r3));
          return t4;
        }(e4);
      } });
      function c2(e4) {
        return "number" == typeof e4 || g(e4);
      }
      function l2(e4) {
        return e4.constructor !== Array && (e4 = d2(e4)), c2(e4[0]) && c2(e4[1]);
      }
      function f2(e4) {
        return e4.constructor !== Array && (e4 = d2(e4)), c2(e4[0]) && c2(e4[1]) && c2(e4[2]);
      }
      function p2(e4) {
        return Array.isArray(e4) || (e4 = d2(e4)), e4.every(c2);
      }
      function m2(e4) {
        return e4.constructor !== Array && (e4 = d2(e4)), c2(e4[0]) && c2(e4[1]) && c2(e4[2]) && c2(e4[3]) && c2(e4[4]) && c2(e4[5]);
      }
      function d2(e4) {
        const t4 = Object.keys(e4), n3 = [];
        for (let r3 = 0; r3 < t4.length; r3++) n3.push(e4[t4[r3]]);
        return n3;
      }
      function h2(e4, t4, r3, a3, c3) {
        const l3 = u2(n2(n2(i2(r3, e4), i2(a3, t4)), c3)), f3 = s2(n2(i2(r3, r3), i2(a3, a3)));
        return o2(l3, f3);
      }
      function y2(e4, t4, a3, u3, c3, l3, f3, p3, m3) {
        let d3 = [r2(i2(r2(c3, t4), m3), i2(r2(l3, a3), p3)), r2(i2(r2(l3, a3), f3), i2(r2(u3, e4), m3)), r2(i2(r2(u3, e4), p3), i2(r2(c3, t4), f3))];
        d3 = s2(n2(n2(i2(d3[0], d3[0]), i2(d3[1], d3[1])), i2(d3[2], d3[2])));
        const h3 = s2(n2(n2(i2(f3, f3), i2(p3, p3)), i2(m3, m3)));
        return o2(d3, h3);
      }
      function x2(e4, t4) {
        const o3 = e4.length;
        let a3 = 0, u3 = 0;
        for (let s3 = 0; s3 < o3; s3++) u3 = r2(e4[s3], t4[s3]), a3 = n2(i2(u3, u3), a3);
        return s2(a3);
      }
    }), Id = de("intersect", ["typed", "config", "abs", "add", "addScalar", "matrix", "multiply", "multiplyScalar", "divideScalar", "subtract", "smaller", "equalScalar", "flatten", "isZero", "isNumeric"], (e3) => {
      let { typed: t3, config: n2, abs: r2, add: i2, addScalar: o2, matrix: a2, multiply: s2, multiplyScalar: u2, divideScalar: c2, subtract: l2, smaller: f2, equalScalar: p2, flatten: m2, isZero: d2, isNumeric: h2 } = e3;
      return t3("intersect", { "Array, Array, Array": g2, "Array, Array, Array, Array": y2, "Matrix, Matrix, Matrix": function(e4, t4, n3) {
        const r3 = g2(e4.valueOf(), t4.valueOf(), n3.valueOf());
        return null === r3 ? null : a2(r3);
      }, "Matrix, Matrix, Matrix, Matrix": function(e4, t4, n3, r3) {
        const i3 = y2(e4.valueOf(), t4.valueOf(), n3.valueOf(), r3.valueOf());
        return null === i3 ? null : a2(i3);
      } });
      function g2(e4, t4, n3) {
        if (e4 = x2(e4), t4 = x2(t4), n3 = x2(n3), !w2(e4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for first argument");
        if (!w2(t4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for second argument");
        if (!function(e5) {
          return 4 === e5.length && h2(e5[0]) && h2(e5[1]) && h2(e5[2]) && h2(e5[3]);
        }(n3)) throw new TypeError("Array with 4 numbers expected as third argument");
        return function(e5, t5, n4, r3, i3, a3, s3, f3, p3, m3) {
          const d3 = u2(e5, s3), h3 = u2(r3, s3), g3 = u2(t5, f3), y3 = u2(i3, f3), x3 = u2(n4, p3), b3 = u2(a3, p3), w3 = l2(l2(l2(m3, d3), g3), x3), v3 = l2(l2(l2(o2(o2(h3, y3), b3), d3), g3), x3), N2 = c2(w3, v3);
          return [o2(e5, u2(N2, l2(r3, e5))), o2(t5, u2(N2, l2(i3, t5))), o2(n4, u2(N2, l2(a3, n4)))];
        }(e4[0], e4[1], e4[2], t4[0], t4[1], t4[2], n3[0], n3[1], n3[2], n3[3]);
      }
      function y2(e4, t4, a3, m3) {
        if (e4 = x2(e4), t4 = x2(t4), a3 = x2(a3), m3 = x2(m3), 2 === e4.length) {
          if (!b2(e4)) throw new TypeError("Array with 2 numbers or BigNumbers expected for first argument");
          if (!b2(t4)) throw new TypeError("Array with 2 numbers or BigNumbers expected for second argument");
          if (!b2(a3)) throw new TypeError("Array with 2 numbers or BigNumbers expected for third argument");
          if (!b2(m3)) throw new TypeError("Array with 2 numbers or BigNumbers expected for fourth argument");
          return function(e5, t5, a4, p3) {
            const m4 = e5, h3 = a4, g3 = l2(m4, t5), y3 = l2(h3, p3), x3 = l2(u2(g3[0], y3[1]), u2(y3[0], g3[1]));
            if (d2(x3)) return null;
            if (f2(r2(x3), n2.relTol)) return null;
            const b3 = u2(y3[0], m4[1]), w3 = u2(y3[1], m4[0]), v3 = u2(y3[0], h3[1]), N2 = u2(y3[1], h3[0]), E2 = c2(o2(l2(l2(b3, w3), v3), N2), x3);
            return i2(s2(g3, E2), m4);
          }(e4, t4, a3, m3);
        }
        if (3 === e4.length) {
          if (!w2(e4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for first argument");
          if (!w2(t4)) throw new TypeError("Array with 3 numbers or BigNumbers expected for second argument");
          if (!w2(a3)) throw new TypeError("Array with 3 numbers or BigNumbers expected for third argument");
          if (!w2(m3)) throw new TypeError("Array with 3 numbers or BigNumbers expected for fourth argument");
          return function(e5, t5, n3, r3, i3, a4, s3, f3, m4, h3, g3, y3) {
            const x3 = v2(e5, s3, h3, s3, t5, f3, g3, f3, n3, m4, y3, m4), b3 = v2(h3, s3, r3, e5, g3, f3, i3, t5, y3, m4, a4, n3), w3 = v2(e5, s3, r3, e5, t5, f3, i3, t5, n3, m4, a4, n3), N2 = v2(h3, s3, h3, s3, g3, f3, g3, f3, y3, m4, y3, m4), E2 = v2(r3, e5, r3, e5, i3, t5, i3, t5, a4, n3, a4, n3), A2 = l2(u2(x3, b3), u2(w3, N2)), S2 = l2(u2(E2, N2), u2(b3, b3));
            if (d2(S2)) return null;
            const M2 = c2(A2, S2), C2 = c2(o2(x3, u2(M2, b3)), N2), T2 = o2(e5, u2(M2, l2(r3, e5))), B2 = o2(t5, u2(M2, l2(i3, t5))), F2 = o2(n3, u2(M2, l2(a4, n3))), D2 = o2(s3, u2(C2, l2(h3, s3))), O2 = o2(f3, u2(C2, l2(g3, f3))), _2 = o2(m4, u2(C2, l2(y3, m4)));
            return p2(T2, D2) && p2(B2, O2) && p2(F2, _2) ? [T2, B2, F2] : null;
          }(e4[0], e4[1], e4[2], t4[0], t4[1], t4[2], a3[0], a3[1], a3[2], m3[0], m3[1], m3[2]);
        }
        throw new TypeError("Arrays with two or thee dimensional points expected");
      }
      function x2(e4) {
        return 1 === e4.length ? e4[0] : e4.length > 1 && Array.isArray(e4[0]) && e4.every((e5) => Array.isArray(e5) && 1 === e5.length) ? m2(e4) : e4;
      }
      function b2(e4) {
        return 2 === e4.length && h2(e4[0]) && h2(e4[1]);
      }
      function w2(e4) {
        return 3 === e4.length && h2(e4[0]) && h2(e4[1]) && h2(e4[2]);
      }
      function v2(e4, t4, n3, r3, i3, a3, s3, c3, f3, p3, m3, d3) {
        const h3 = u2(l2(e4, t4), l2(n3, r3)), g3 = u2(l2(i3, a3), l2(s3, c3)), y3 = u2(l2(f3, p3), l2(m3, d3));
        return o2(o2(h3, g3), y3);
      }
    }), qd = de("sum", ["typed", "config", "add", "numeric"], (e3) => {
      let { typed: t3, config: n2, add: r2, numeric: i2 } = e3;
      return t3("sum", { "Array | Matrix": o2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        try {
          return ci(e4, t4, r2);
        } catch (e5) {
          throw nc(e5, "sum");
        }
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("Scalar values expected in function sum");
        return o2(e4);
      } });
      function o2(e4) {
        let t4;
        return si(e4, function(e5) {
          try {
            t4 = void 0 === t4 ? e5 : r2(t4, e5);
          } catch (t5) {
            throw nc(t5, "sum", e5);
          }
        }), void 0 === t4 && (t4 = i2(0, n2.number)), "string" == typeof t4 && (t4 = i2(t4, xe(t4, n2))), t4;
      }
    }), kd = "cumsum", Rd = de(kd, ["typed", "add", "unaryPlus"], (e3) => {
      let { typed: t3, add: n2, unaryPlus: r2 } = e3;
      return t3(kd, { Array: i2, Matrix: function(e4) {
        return e4.create(i2(e4.valueOf(), e4.datatype()));
      }, "Array, number | BigNumber": a2, "Matrix, number | BigNumber": function(e4, t4) {
        return e4.create(a2(e4.valueOf(), t4), e4.datatype());
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("All values expected to be scalar in function cumsum");
        return i2(e4);
      } });
      function i2(e4) {
        try {
          return o2(e4);
        } catch (e5) {
          throw nc(e5, kd);
        }
      }
      function o2(e4) {
        if (0 === e4.length) return [];
        const t4 = [r2(e4[0])];
        for (let r3 = 1; r3 < e4.length; ++r3) t4.push(n2(t4[r3 - 1], e4[r3]));
        return t4;
      }
      function a2(e4, t4) {
        const n3 = wr(e4);
        if (t4 < 0 || t4 >= n3.length) throw new br(t4, n3.length);
        try {
          return s2(e4, t4);
        } catch (e5) {
          throw nc(e5, kd);
        }
      }
      function s2(e4, t4) {
        let n3, r3, i3;
        if (t4 <= 0) {
          const a3 = e4[0][0];
          if (Array.isArray(a3)) {
            for (i3 = oi(e4), r3 = [], n3 = 0; n3 < i3.length; n3++) r3[n3] = s2(i3[n3], t4 - 1);
            return r3;
          }
          return o2(e4);
        }
        for (r3 = [], n3 = 0; n3 < e4.length; n3++) r3[n3] = s2(e4[n3], t4 - 1);
        return r3;
      }
    }), Pd = "mean", Ud = de(Pd, ["typed", "add", "divide"], (e3) => {
      let { typed: t3, add: n2, divide: r2 } = e3;
      return t3(Pd, { "Array | Matrix": i2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        try {
          const i3 = ci(e4, t4, n2), o2 = Array.isArray(e4) ? wr(e4) : e4.size();
          return r2(i3, o2[t4]);
        } catch (e5) {
          throw nc(e5, "mean");
        }
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("Scalar values expected in function mean");
        return i2(e4);
      } });
      function i2(e4) {
        let t4, i3 = 0;
        if (si(e4, function(e5) {
          try {
            t4 = void 0 === t4 ? e5 : n2(t4, e5), i3++;
          } catch (t5) {
            throw nc(t5, "mean", e5);
          }
        }), 0 === i3) throw new Error("Cannot calculate the mean of an empty array");
        return r2(t4, i3);
      }
    }), jd = "median", Ld = de(jd, ["typed", "add", "divide", "compare", "partitionSelect"], (e3) => {
      let { typed: t3, add: n2, divide: r2, compare: i2, partitionSelect: o2 } = e3;
      function a2(e4) {
        try {
          const t4 = (e4 = Ir(e4.valueOf())).length;
          if (0 === t4) throw new Error("Cannot calculate median of an empty array");
          if (t4 % 2 == 0) {
            const n3 = t4 / 2 - 1, r3 = o2(e4, n3 + 1);
            let a3 = e4[n3];
            for (let t5 = 0; t5 < n3; ++t5) i2(e4[t5], a3) > 0 && (a3 = e4[t5]);
            return u2(a3, r3);
          }
          {
            const n3 = o2(e4, (t4 - 1) / 2);
            return s2(n3);
          }
        } catch (e5) {
          throw nc(e5, "median");
        }
      }
      const s2 = t3({ "number | BigNumber | Complex | Unit": function(e4) {
        return e4;
      } }), u2 = t3({ "number | BigNumber | Complex | Unit, number | BigNumber | Complex | Unit": function(e4, t4) {
        return r2(n2(e4, t4), 2);
      } });
      return t3(jd, { "Array | Matrix": a2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        throw new Error("median(A, dim) is not yet supported");
      }, "...": function(e4) {
        if (ai(e4)) throw new TypeError("Scalar values expected in function median");
        return a2(e4);
      } });
    }), $d = de("mad", ["typed", "abs", "map", "median", "subtract"], (e3) => {
      let { typed: t3, abs: n2, map: r2, median: i2, subtract: o2 } = e3;
      return t3("mad", { "Array | Matrix": a2, "...": function(e4) {
        return a2(e4);
      } });
      function a2(e4) {
        if (0 === (e4 = Ir(e4.valueOf())).length) throw new Error("Cannot calculate median absolute deviation (mad) of an empty array");
        try {
          const t4 = i2(e4);
          return i2(r2(e4, function(e5) {
            return n2(o2(e5, t4));
          }));
        } catch (e5) {
          throw e5 instanceof TypeError && e5.message.includes("median") ? new TypeError(e5.message.replace("median", "mad")) : nc(e5, "mad");
        }
      }
    }), Hd = "unbiased", Gd = "variance", Zd = de(Gd, ["typed", "add", "subtract", "multiply", "divide", "mapSlices", "isNaN"], (e3) => {
      let { typed: t3, add: n2, subtract: r2, multiply: i2, divide: o2, mapSlices: a2, isNaN: s2 } = e3;
      return t3(Gd, { "Array | Matrix": function(e4) {
        return u2(e4, Hd);
      }, "Array | Matrix, string": u2, "Array | Matrix, number | BigNumber": function(e4, t4) {
        return c2(e4, t4, Hd);
      }, "Array | Matrix, number | BigNumber, string": c2, "...": function(e4) {
        return u2(e4, Hd);
      } });
      function u2(e4, t4) {
        let a3, u3 = 0;
        if (0 === e4.length) throw new SyntaxError("Function variance requires one or more parameters (0 provided)");
        if (si(e4, function(e5) {
          try {
            a3 = void 0 === a3 ? e5 : n2(a3, e5), u3++;
          } catch (t5) {
            throw nc(t5, "variance", e5);
          }
        }), 0 === u3) throw new Error("Cannot calculate variance of an empty array");
        const c3 = o2(a3, u3);
        if (a3 = void 0, si(e4, function(e5) {
          const t5 = r2(e5, c3);
          a3 = void 0 === a3 ? i2(t5, t5) : n2(a3, i2(t5, t5));
        }), s2(a3)) return a3;
        switch (t4) {
          case "uncorrected":
            return o2(a3, u3);
          case "biased":
            return o2(a3, u3 + 1);
          case "unbiased": {
            const e5 = g(a3) ? a3.mul(0) : 0;
            return 1 === u3 ? e5 : o2(a3, u3 - 1);
          }
          default:
            throw new Error('Unknown normalization "' + t4 + '". Choose "unbiased" (default), "uncorrected", or "biased".');
        }
      }
      function c2(e4, t4, n3) {
        try {
          if (0 === e4.length) throw new SyntaxError("Function variance requires one or more parameters (0 provided)");
          return a2(e4, t4, (e5) => u2(e5, n3));
        } catch (e5) {
          throw nc(e5, "variance");
        }
      }
    }), Vd = "quantileSeq", Wd = de(Vd, ["typed", "?bignumber", "add", "subtract", "divide", "multiply", "partitionSelect", "compare", "isInteger", "smaller", "smallerEq", "larger", "mapSlices"], (e3) => {
      let { typed: t3, bignumber: n2, add: r2, subtract: i2, divide: o2, multiply: a2, partitionSelect: s2, compare: u2, isInteger: c2, smaller: l2, smallerEq: f2, larger: p2, mapSlices: m2 } = e3;
      return t3(Vd, { "Array | Matrix, number | BigNumber": (e4, t4) => g2(e4, t4, false), "Array | Matrix, number | BigNumber, number": (e4, t4, n3) => d2(e4, t4, false, n3, g2), "Array | Matrix, number | BigNumber, boolean": g2, "Array | Matrix, number | BigNumber, boolean, number": (e4, t4, n3, r3) => d2(e4, t4, n3, r3, g2), "Array | Matrix, Array | Matrix": (e4, t4) => y2(e4, t4, false), "Array | Matrix, Array | Matrix, number": (e4, t4, n3) => d2(e4, t4, false, n3, y2), "Array | Matrix, Array | Matrix, boolean": y2, "Array | Matrix, Array | Matrix, boolean, number": (e4, t4, n3, r3) => d2(e4, t4, n3, r3, y2) });
      function d2(e4, t4, n3, r3, i3) {
        return m2(e4, r3, (e5) => i3(e5, t4, n3));
      }
      function g2(e4, t4, i3) {
        let a3;
        const s3 = e4.valueOf();
        if (l2(t4, 0)) throw new Error("N/prob must be non-negative");
        if (f2(t4, 1)) return h(t4) ? x2(s3, t4, i3) : n2(x2(s3, t4, i3));
        if (p2(t4, 1)) {
          if (!c2(t4)) throw new Error("N must be a positive integer");
          if (p2(t4, 4294967295)) throw new Error("N must be less than or equal to 2^32-1, as that is the maximum length of an Array");
          const e5 = r2(t4, 1);
          a3 = [];
          for (let n3 = 0; l2(n3, t4); n3++) {
            const t5 = o2(n3 + 1, e5);
            a3.push(x2(s3, t5, i3));
          }
          return h(t4) ? a3 : n2(a3);
        }
      }
      function y2(e4, t4, n3) {
        const r3 = e4.valueOf(), i3 = t4.valueOf(), o3 = [];
        for (let e5 = 0; e5 < i3.length; ++e5) o3.push(x2(r3, i3[e5], n3));
        return o3;
      }
      function x2(e4, t4, n3) {
        const o3 = Ir(e4), l3 = o3.length;
        if (0 === l3) throw new Error("Cannot calculate quantile of an empty sequence");
        const f3 = h(t4) ? t4 * (l3 - 1) : t4.times(l3 - 1), p3 = h(t4) ? Math.floor(f3) : f3.floor().toNumber(), m3 = h(t4) ? f3 % 1 : f3.minus(p3);
        if (c2(f3)) return n3 ? o3[f3] : s2(o3, h(t4) ? f3 : f3.valueOf());
        let d3, g3;
        if (n3) d3 = o3[p3], g3 = o3[p3 + 1];
        else {
          g3 = s2(o3, p3 + 1), d3 = o3[p3];
          for (let e5 = 0; e5 < p3; ++e5) u2(o3[e5], d3) > 0 && (d3 = o3[e5]);
        }
        return r2(a2(d3, i2(1, m3)), a2(g3, m3));
      }
    }), Yd = de("std", ["typed", "map", "sqrt", "variance"], (e3) => {
      let { typed: t3, map: n2, sqrt: r2, variance: i2 } = e3;
      return t3("std", { "Array | Matrix": o2, "Array | Matrix, string": o2, "Array | Matrix, number | BigNumber": o2, "Array | Matrix, number | BigNumber, string": o2, "...": function(e4) {
        return o2(e4);
      } });
      function o2(e4, t4) {
        if (0 === e4.length) throw new SyntaxError("Function std requires one or more parameters (0 provided)");
        try {
          const e5 = i2.apply(null, arguments);
          return A(e5) ? n2(e5, r2) : r2(e5);
        } catch (e5) {
          throw e5 instanceof TypeError && e5.message.includes(" variance") ? new TypeError(e5.message.replace(" variance", " std")) : e5;
        }
      }
    }), Jd = "corr", Xd = de(Jd, ["typed", "matrix", "mean", "sqrt", "sum", "add", "subtract", "multiply", "pow", "divide"], (e3) => {
      let { typed: t3, matrix: n2, sqrt: r2, sum: i2, add: o2, subtract: a2, multiply: s2, pow: u2, divide: c2 } = e3;
      return t3(Jd, { "Array, Array": function(e4, t4) {
        return l2(e4, t4);
      }, "Matrix, Matrix": function(e4, t4) {
        const r3 = l2(e4.toArray(), t4.toArray());
        return Array.isArray(r3) ? n2(r3) : r3;
      } });
      function l2(e4, t4) {
        const n3 = [];
        if (Array.isArray(e4[0]) && Array.isArray(t4[0])) {
          if (e4.length !== t4.length) throw new SyntaxError("Dimension mismatch. Array A and B must have the same length.");
          for (let r3 = 0; r3 < e4.length; r3++) {
            if (e4[r3].length !== t4[r3].length) throw new SyntaxError("Dimension mismatch. Array A and B must have the same number of elements.");
            n3.push(f2(e4[r3], t4[r3]));
          }
          return n3;
        }
        if (e4.length !== t4.length) throw new SyntaxError("Dimension mismatch. Array A and B must have the same number of elements.");
        return f2(e4, t4);
      }
      function f2(e4, t4) {
        const n3 = e4.length, l3 = i2(e4), f3 = i2(t4), p2 = e4.reduce((e5, n4, r3) => o2(e5, s2(n4, t4[r3])), 0), m2 = i2(e4.map((e5) => u2(e5, 2))), d2 = i2(t4.map((e5) => u2(e5, 2))), h2 = a2(s2(n3, p2), s2(l3, f3)), g2 = r2(s2(a2(s2(n3, m2), u2(l3, 2)), a2(s2(n3, d2), u2(f3, 2))));
        return c2(h2, g2);
      }
    }), Qd = "bernoulli", Kd = de(Qd, ["typed", "config", "isInteger", "number", "?BigNumber", "?Fraction"], (e3) => {
      let { typed: t3, config: n2, number: r2, BigNumber: i2, Fraction: o2 } = e3;
      const a2 = [void 0], s2 = [void 0];
      let u2 = [void 0], c2 = 50;
      return t3(Qd, { number: (e4) => eh(e4, (e5) => e5, a2, (e5, t4) => e5 + t4, (e5, t4) => e5 * t4, (e5, t4) => e5 / t4), "bigint | Fraction": (e4) => eh(r2(e4), (e5) => new o2(e5), s2, (e5, t4) => e5.add(t4), (e5, t4) => e5.mul(t4), (e5, t4) => e5.div(t4)), BigNumber: (e4) => (n2.precision !== c2 && (u2 = [void 0], c2 = n2.precision), eh(r2(e4), (e5) => new i2(e5), u2, (e5, t4) => e5.add(t4), (e5, t4) => e5.mul(t4), (e5, t4) => e5.div(t4))) });
    });
    function eh(e3, t3, n2, r2, i2, o2) {
      if (e3 < 0 || !ye(e3)) throw new RangeError("Bernoulli index must be nonnegative integer");
      if (0 === e3) return t3(1);
      if (1 === e3) return o2(t3(-1), t3(2));
      if (e3 % 2 == 1) return t3(0);
      const a2 = t3(1);
      1 === n2.length && n2.push([o2(a2, t3(-3)), o2(a2, t3(-2)), o2(a2, t3(6))]);
      const s2 = e3 / 2, u2 = t3(0), c2 = t3(2);
      for (; n2.length <= s2; ) {
        const e4 = n2.length, a3 = Math.floor((e4 + 1) / 2);
        let s3 = u2;
        for (let t4 = 1; t4 < a3; ++t4) s3 = r2(s3, i2(n2[t4][0], n2[e4 - t4][0]));
        s3 = i2(s3, c2), e4 % 2 == 0 && (s3 = r2(s3, i2(n2[a3][0], n2[a3][0]))), s3 = o2(s3, t3(-(2 * e4 + 1)));
        const l2 = o2(i2(n2[e4 - 1][1], t3(-e4 * (2 * e4 - 1))), c2);
        n2.push([s3, l2, i2(l2, s3)]);
      }
      return n2[s2][2];
    }
    function th(e3, t3) {
      if (t3 < e3) return 1;
      if (t3 === e3) return t3;
      const n2 = t3 + e3 >> 1;
      return th(e3, n2) * th(n2 + 1, t3);
    }
    function nh(e3, t3) {
      if (!ye(e3) || e3 < 0) throw new TypeError("Positive integer value expected in function combinations");
      if (!ye(t3) || t3 < 0) throw new TypeError("Positive integer value expected in function combinations");
      if (t3 > e3) throw new TypeError("k must be less than or equal to n");
      const n2 = e3 - t3;
      let r2 = 1, i2 = 2;
      const o2 = t3 < n2 ? t3 : n2;
      for (let a2 = t3 < n2 ? n2 + 1 : t3 + 1; a2 <= e3; ++a2) for (r2 *= a2; i2 <= o2 && r2 % i2 === 0; ) r2 /= i2, ++i2;
      return i2 <= o2 && (r2 /= th(i2, o2)), r2;
    }
    nh.signature = "number, number";
    const rh = "combinations", ih = de(rh, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(rh, { "number, number": nh, "BigNumber, BigNumber": function(e4, t4) {
        const n2 = e4.constructor;
        let r2, i2;
        const o2 = e4.minus(t4), a2 = new n2(1);
        if (!oh(e4) || !oh(t4)) throw new TypeError("Positive integer value expected in function combinations");
        if (t4.gt(e4)) throw new TypeError("k must be less than n in function combinations");
        if (r2 = a2, t4.lt(o2)) for (i2 = a2; i2.lte(o2); i2 = i2.plus(a2)) r2 = r2.times(t4.plus(i2)).dividedBy(i2);
        else for (i2 = a2; i2.lte(t4); i2 = i2.plus(a2)) r2 = r2.times(o2.plus(i2)).dividedBy(i2);
        return r2;
      } });
    });
    function oh(e3) {
      return e3.isInteger() && e3.gte(0);
    }
    const ah = "combinationsWithRep", sh = de(ah, ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return t3(ah, { "number, number": function(e4, t4) {
        if (!ye(e4) || e4 < 0) throw new TypeError("Positive integer value expected in function combinationsWithRep");
        if (!ye(t4) || t4 < 0) throw new TypeError("Positive integer value expected in function combinationsWithRep");
        if (e4 < 1) throw new TypeError("k must be less than or equal to n + k - 1");
        return t4 < e4 - 1 ? th(e4, e4 + t4 - 1) / th(1, t4) : th(t4 + 1, e4 + t4 - 1) / th(1, e4 - 1);
      }, "BigNumber, BigNumber": function(e4, t4) {
        let n2, r2;
        const i2 = new (0, e4.constructor)(1), o2 = e4.minus(i2);
        if (!uh(e4) || !uh(t4)) throw new TypeError("Positive integer value expected in function combinationsWithRep");
        if (e4.lt(i2)) throw new TypeError("k must be less than or equal to n + k - 1 in function combinationsWithRep");
        if (n2 = i2, t4.lt(o2)) for (r2 = i2; r2.lte(o2); r2 = r2.plus(i2)) n2 = n2.times(t4.plus(r2)).dividedBy(r2);
        else for (r2 = i2; r2.lte(t4); r2 = r2.plus(i2)) n2 = n2.times(o2.plus(r2)).dividedBy(r2);
        return n2;
      } });
    });
    function uh(e3) {
      return e3.isInteger() && e3.gte(0);
    }
    function ch(e3) {
      let t3;
      if (ye(e3)) return e3 <= 0 ? Number.isFinite(e3) ? 1 / 0 : NaN : e3 > 171 ? 1 / 0 : th(1, e3 - 1);
      if (e3 < 0.5) return Math.PI / (Math.sin(Math.PI * e3) * ch(1 - e3));
      if (e3 >= 171.35) return 1 / 0;
      if (e3 > 85) {
        const t4 = e3 * e3, n3 = t4 * e3, r2 = n3 * e3, i2 = r2 * e3;
        return Math.sqrt(2 * Math.PI / e3) * Math.pow(e3 / Math.E, e3) * (1 + 1 / (12 * e3) + 1 / (288 * t4) - 139 / (51840 * n3) - 571 / (2488320 * r2) + 163879 / (209018880 * i2) + 5246819 / (75246796800 * i2 * e3));
      }
      --e3, t3 = fh[0];
      for (let n3 = 1; n3 < fh.length; ++n3) t3 += fh[n3] / (e3 + n3);
      const n2 = e3 + lh + 0.5;
      return Math.sqrt(2 * Math.PI) * Math.pow(n2, e3 + 0.5) * Math.exp(-n2) * t3;
    }
    ch.signature = "number";
    const lh = 4.7421875, fh = [0.9999999999999971, 57.15623566586292, -59.59796035547549, 14.136097974741746, -0.4919138160976202, 3399464998481189e-20, 4652362892704858e-20, -9837447530487956e-20, 1580887032249125e-19, -21026444172410488e-20, 21743961811521265e-20, -1643181065367639e-19, 8441822398385275e-20, -26190838401581408e-21, 36899182659531625e-22], ph = 0.9189385332046728, mh = [1.000000000190015, 76.18009172947146, -86.50532032941678, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -5395239384953e-18];
    function dh(e3) {
      if (e3 < 0) return NaN;
      if (0 === e3) return 1 / 0;
      if (!Number.isFinite(e3)) return e3;
      if (e3 < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * e3)) - dh(1 - e3);
      const t3 = 5 + (e3 -= 1) + 0.5;
      let n2 = mh[0];
      for (let t4 = 6; t4 >= 1; t4--) n2 += mh[t4] / (e3 + t4);
      return ph + (e3 + 0.5) * Math.log(t3) - t3 + Math.log(n2);
    }
    dh.signature = "number";
    const hh = "gamma", gh = de(hh, ["typed", "config", "multiplyScalar", "pow", "BigNumber", "Complex"], (e3) => {
      let { typed: t3, config: n2, multiplyScalar: r2, pow: i2, BigNumber: o2, Complex: a2 } = e3;
      return t3(hh, { number: ch, Complex: function e4(t4) {
        if (0 === t4.im) return ch(t4.re);
        if (t4.re < 0.5) {
          const n4 = new a2(1 - t4.re, -t4.im), r4 = new a2(Math.PI * t4.re, Math.PI * t4.im);
          return new a2(Math.PI).div(r4.sin()).div(e4(n4));
        }
        t4 = new a2(t4.re - 1, t4.im);
        let n3 = new a2(fh[0], 0);
        for (let e5 = 1; e5 < fh.length; ++e5) {
          const r4 = new a2(fh[e5], 0);
          n3 = n3.add(r4.div(t4.add(e5)));
        }
        const r3 = new a2(t4.re + lh + 0.5, t4.im), i3 = Math.sqrt(2 * Math.PI), o3 = r3.pow(t4.add(0.5)), s3 = r3.neg().exp();
        return n3.mul(i3).mul(o3).mul(s3);
      }, BigNumber: function(e4) {
        if (e4.isInteger()) return e4.isNegative() || e4.isZero() ? new o2(1 / 0) : s2(e4.minus(1));
        if (!e4.isFinite()) return new o2(e4.isNegative() ? NaN : 1 / 0);
        throw new Error("Integer BigNumber expected");
      } });
      function s2(e4) {
        if (e4 < 8) return new o2([1, 1, 2, 6, 24, 120, 720, 5040][e4]);
        const t4 = n2.precision + (0 | Math.log(e4.toNumber())), r3 = o2.clone({ precision: t4 });
        if (e4 % 2 == 1) return e4.times(s2(new o2(e4 - 1)));
        let i3 = e4, a3 = new r3(e4), u2 = e4.toNumber();
        for (; i3 > 2; ) i3 -= 2, u2 += i3, a3 = a3.times(u2);
        return new o2(a3.toPrecision(o2.precision));
      }
    }), yh = "lgamma", xh = de(yh, ["Complex", "typed"], (e3) => {
      let { Complex: t3, typed: n2 } = e3;
      const r2 = [-0.029550653594771242, 0.00641025641025641, -0.0019175269175269176, 8417508417508417e-19, -5952380952380953e-19, 7936507936507937e-19, -0.002777777777777778, 0.08333333333333333];
      return n2(yh, { number: dh, Complex: function e4(n3) {
        if (n3.isNaN()) return new t3(NaN, NaN);
        if (0 === n3.im) return new t3(dh(n3.re), 0);
        if (n3.re >= 7 || Math.abs(n3.im) >= 7) return i2(n3);
        if (n3.re <= 0.1) {
          const i3 = (r3 = 6.283185307179586, (true ^ ((a2 = n3.im) > 0 || !(a2 < 0) && 1 / a2 == 1 / 0) ? -r3 : r3) * Math.floor(0.5 * n3.re + 0.25)), o3 = n3.mul(Math.PI).sin().log(), s2 = e4(new t3(1 - n3.re, -n3.im));
          return new t3(1.1447298858494002, i3).sub(o3).sub(s2);
        }
        return n3.im >= 0 ? o2(n3) : o2(n3.conjugate()).conjugate();
        var r3, a2;
      }, BigNumber: function() {
        throw new Error("mathjs doesn't yet provide an implementation of the algorithm lgamma for BigNumber");
      } });
      function i2(e4) {
        const n3 = e4.sub(0.5).mul(e4.log()).sub(e4).add(ph), i3 = new t3(1, 0).div(e4), o3 = i3.div(e4);
        let a2 = r2[0], s2 = r2[1];
        const u2 = 2 * o3.re, c2 = o3.re * o3.re + o3.im * o3.im;
        for (let e5 = 2; e5 < 8; e5++) {
          const t4 = s2;
          s2 = -c2 * a2 + r2[e5], a2 = u2 * a2 + t4;
        }
        const l2 = i3.mul(o3.mul(a2).add(s2));
        return n3.add(l2);
      }
      function o2(e4) {
        let n3 = 0, r3 = 0, o3 = e4;
        for (e4 = e4.add(1); e4.re <= 7; ) {
          o3 = o3.mul(e4);
          const t4 = o3.im < 0 ? 1 : 0;
          0 !== t4 && 0 === r3 && n3++, r3 = t4, e4 = e4.add(1);
        }
        return i2(e4).sub(o3.log()).sub(new t3(0, 2 * n3 * Math.PI * 1));
      }
    }), bh = "factorial", wh = de(bh, ["typed", "gamma"], (e3) => {
      let { typed: t3, gamma: n2 } = e3;
      return t3(bh, { number: function(e4) {
        if (e4 < 0) throw new Error("Value must be non-negative");
        return n2(e4 + 1);
      }, BigNumber: function(e4) {
        if (e4.isNegative()) throw new Error("Value must be non-negative");
        return n2(e4.plus(1));
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), vh = "kldivergence", Nh = de(vh, ["typed", "matrix", "divide", "sum", "multiply", "map", "dotDivide", "log", "isNumeric"], (e3) => {
      let { typed: t3, matrix: n2, divide: r2, sum: i2, multiply: o2, map: a2, dotDivide: s2, log: u2, isNumeric: c2 } = e3;
      return t3(vh, { "Array, Array": function(e4, t4) {
        return l2(n2(e4), n2(t4));
      }, "Matrix, Array": function(e4, t4) {
        return l2(e4, n2(t4));
      }, "Array, Matrix": function(e4, t4) {
        return l2(n2(e4), t4);
      }, "Matrix, Matrix": function(e4, t4) {
        return l2(e4, t4);
      } });
      function l2(e4, t4) {
        const n3 = t4.size().length, l3 = e4.size().length;
        if (n3 > 1) throw new Error("first object must be one dimensional");
        if (l3 > 1) throw new Error("second object must be one dimensional");
        if (n3 !== l3) throw new Error("Length of two vectors must be equal");
        if (0 === i2(e4)) throw new Error("Sum of elements in first object must be non zero");
        if (0 === i2(t4)) throw new Error("Sum of elements in second object must be non zero");
        const f2 = r2(e4, i2(e4)), p2 = r2(t4, i2(t4)), m2 = i2(o2(f2, a2(s2(f2, p2), (e5) => u2(e5))));
        return c2(m2) ? m2 : Number.NaN;
      }
    }), Eh = "multinomial", Ah = de(Eh, ["typed", "add", "divide", "multiply", "factorial", "isInteger", "isPositive"], (e3) => {
      let { typed: t3, add: n2, divide: r2, multiply: i2, factorial: o2, isInteger: a2, isPositive: s2 } = e3;
      return t3(Eh, { "Array | Matrix": function(e4) {
        let t4 = 0, u2 = 1;
        return si(e4, function(e5) {
          if (!a2(e5) || !s2(e5)) throw new TypeError("Positive integer value expected in function multinomial");
          t4 = n2(t4, e5), u2 = i2(u2, o2(e5));
        }), r2(o2(t4), u2);
      } });
    }), Sh = "permutations", Mh = de(Sh, ["typed", "factorial"], (e3) => {
      let { typed: t3, factorial: n2 } = e3;
      return t3(Sh, { "number | BigNumber": n2, "number, number": function(e4, t4) {
        if (!ye(e4) || e4 < 0) throw new TypeError("Positive integer value expected in function permutations");
        if (!ye(t4) || t4 < 0) throw new TypeError("Positive integer value expected in function permutations");
        if (t4 > e4) throw new TypeError("second argument k must be less than or equal to first argument n");
        return th(e4 - t4 + 1, e4);
      }, "BigNumber, BigNumber": function(e4, t4) {
        let n3, r2;
        if (!Ch(e4) || !Ch(t4)) throw new TypeError("Positive integer value expected in function permutations");
        if (t4.gt(e4)) throw new TypeError("second argument k must be less than or equal to first argument n");
        for (n3 = e4.mul(0).add(1), r2 = e4.minus(t4).plus(1); r2.lte(e4); r2 = r2.plus(1)) n3 = n3.times(r2);
        return n3;
      } });
    });
    function Ch(e3) {
      return e3.isInteger() && e3.gte(0);
    }
    var Th = n(391);
    const Bh = Th(Date.now());
    function Fh(e3) {
      let t3;
      var n2;
      return t3 = null === (n2 = e3) ? Bh : Th(String(n2)), function() {
        return t3();
      };
    }
    const Dh = "pickRandom", Oh = de(Dh, ["typed", "config", "?on"], (e3) => {
      let { typed: t3, config: n2, on: r2 } = e3, i2 = Fh(n2.randomSeed);
      return r2 && r2("config", function(e4, t4) {
        e4.randomSeed !== t4.randomSeed && (i2 = Fh(e4.randomSeed));
      }), t3(Dh, { "Array | Matrix": function(e4) {
        return o2(e4, {});
      }, "Array | Matrix, Object": function(e4, t4) {
        return o2(e4, t4);
      }, "Array | Matrix, number": function(e4, t4) {
        return o2(e4, { number: t4 });
      }, "Array | Matrix, Array | Matrix": function(e4, t4) {
        return o2(e4, { weights: t4 });
      }, "Array | Matrix, Array | Matrix, number": function(e4, t4, n3) {
        return o2(e4, { number: n3, weights: t4 });
      }, "Array | Matrix, number, Array | Matrix": function(e4, t4, n3) {
        return o2(e4, { number: t4, weights: n3 });
      } });
      function o2(e4, t4) {
        let { number: n3, weights: r3, elementWise: o3 = true } = t4;
        const a2 = void 0 === n3;
        a2 && (n3 = 1);
        const s2 = E(e4) ? e4.create : E(r3) ? r3.create : null;
        e4 = e4.valueOf(), r3 && (r3 = r3.valueOf()), true === o3 && (e4 = Ir(e4), r3 = Ir(r3));
        let u2 = 0;
        if (void 0 !== r3) {
          if (r3.length !== e4.length) throw new Error("Weights must have the same length as possibles");
          for (let e5 = 0, t5 = r3.length; e5 < t5; e5++) {
            if (!h(r3[e5]) || r3[e5] < 0) throw new Error("Weights must be an array of positive numbers");
            u2 += r3[e5];
          }
        }
        const c2 = e4.length, l2 = [];
        let f2;
        for (; l2.length < n3; ) {
          if (void 0 === r3) f2 = e4[Math.floor(i2() * c2)];
          else {
            let t5 = i2() * u2;
            for (let n4 = 0, i3 = e4.length; n4 < i3; n4++) if (t5 -= r3[n4], t5 < 0) {
              f2 = e4[n4];
              break;
            }
          }
          l2.push(f2);
        }
        return a2 ? l2[0] : s2 ? s2(l2) : l2;
      }
    });
    function _h(e3, t3) {
      const n2 = [];
      if ((e3 = e3.slice(0)).length > 1) for (let r2 = 0, i2 = e3.shift(); r2 < i2; r2++) n2.push(_h(e3, t3));
      else for (let r2 = 0, i2 = e3.shift(); r2 < i2; r2++) n2.push(t3());
      return n2;
    }
    const zh = "random", Ih = de(zh, ["typed", "config", "?on"], (e3) => {
      let { typed: t3, config: n2, on: r2 } = e3, i2 = Fh(n2.randomSeed);
      return r2 && r2("config", function(e4, t4) {
        e4.randomSeed !== t4.randomSeed && (i2 = Fh(e4.randomSeed));
      }), t3(zh, { "": () => a2(0, 1), number: (e4) => a2(0, e4), "number, number": (e4, t4) => a2(e4, t4), "Array | Matrix": (e4) => o2(e4, 0, 1), "Array | Matrix, number": (e4, t4) => o2(e4, 0, t4), "Array | Matrix, number, number": (e4, t4, n3) => o2(e4, t4, n3) });
      function o2(e4, t4, n3) {
        const r3 = _h(e4.valueOf(), () => a2(t4, n3));
        return E(e4) ? e4.create(r3, "number") : r3;
      }
      function a2(e4, t4) {
        return e4 + i2() * (t4 - e4);
      }
    }), qh = "randomInt", kh = de(qh, ["typed", "config", "log2", "?on"], (e3) => {
      let { typed: t3, config: n2, log2: r2, on: i2 } = e3, o2 = Fh(n2.randomSeed);
      return i2 && i2("config", function(e4, t4) {
        e4.randomSeed !== t4.randomSeed && (o2 = Fh(e4.randomSeed));
      }), t3(qh, { "": () => s2(0, 2), number: (e4) => s2(0, e4), "number, number": (e4, t4) => s2(e4, t4), bigint: (e4) => u2(0n, e4), "bigint, bigint": u2, "Array | Matrix": (e4) => a2(e4, 0, 1), "Array | Matrix, number": (e4, t4) => a2(e4, 0, t4), "Array | Matrix, number, number": (e4, t4, n3) => a2(e4, t4, n3) });
      function a2(e4, t4, n3) {
        const r3 = _h(e4.valueOf(), () => s2(t4, n3));
        return E(e4) ? e4.create(r3, "number") : r3;
      }
      function s2(e4, t4) {
        return Math.floor(e4 + o2() * (t4 - e4));
      }
      function u2(e4, t4) {
        const n3 = t4 - e4;
        if (n3 <= 2n ** 30n) return e4 + BigInt(s2(0, Number(n3)));
        const i3 = r2(n3);
        let a3 = n3;
        for (; a3 >= n3; ) {
          a3 = 0n;
          for (let e5 = 0; e5 < i3; ++e5) a3 = 2n * a3 + (o2() < 0.5 ? 0n : 1n);
        }
        return e4 + a3;
      }
    }), Rh = "stirlingS2", Ph = de(Rh, ["typed", "addScalar", "subtractScalar", "multiplyScalar", "divideScalar", "pow", "factorial", "combinations", "isNegative", "isInteger", "number", "?bignumber", "larger"], (e3) => {
      let { typed: t3, addScalar: n2, subtractScalar: r2, multiplyScalar: i2, divideScalar: o2, pow: a2, factorial: s2, combinations: u2, isNegative: c2, isInteger: l2, number: f2, bignumber: p2, larger: m2 } = e3;
      const d2 = [], g2 = [];
      return t3(Rh, { "number | BigNumber, number | BigNumber": function(e4, t4) {
        if (!l2(e4) || c2(e4) || !l2(t4) || c2(t4)) throw new TypeError("Non-negative integer value expected in function stirlingS2");
        if (m2(t4, e4)) throw new TypeError("k must be less than or equal to n in function stirlingS2");
        const r3 = !(h(e4) && h(t4)), o3 = r3 ? g2 : d2, a3 = r3 ? p2 : f2, s3 = f2(e4), u3 = f2(t4);
        if (o3[s3] && o3[s3].length > u3) return o3[s3][u3];
        for (let e5 = 0; e5 <= s3; ++e5) {
          if (o3[e5] || (o3[e5] = [a3(0 === e5 ? 1 : 0)]), 0 === e5) continue;
          const t5 = o3[e5], r4 = o3[e5 - 1];
          for (let o4 = t5.length; o4 <= e5 && o4 <= u3; ++o4) t5[o4] = o4 === e5 ? 1 : n2(i2(a3(o4), r4[o4]), r4[o4 - 1]);
        }
        return o3[s3][u3];
      } });
    }), Uh = "bellNumbers", jh = de(Uh, ["typed", "addScalar", "isNegative", "isInteger", "stirlingS2"], (e3) => {
      let { typed: t3, addScalar: n2, isNegative: r2, isInteger: i2, stirlingS2: o2 } = e3;
      return t3(Uh, { "number | BigNumber": function(e4) {
        if (!i2(e4) || r2(e4)) throw new TypeError("Non-negative integer value expected in function bellNumbers");
        let t4 = 0;
        for (let r3 = 0; r3 <= e4; r3++) t4 = n2(t4, o2(e4, r3));
        return t4;
      } });
    }), Lh = "catalan", $h = de(Lh, ["typed", "addScalar", "divideScalar", "multiplyScalar", "combinations", "isNegative", "isInteger"], (e3) => {
      let { typed: t3, addScalar: n2, divideScalar: r2, multiplyScalar: i2, combinations: o2, isNegative: a2, isInteger: s2 } = e3;
      return t3(Lh, { "number | BigNumber": function(e4) {
        if (!s2(e4) || a2(e4)) throw new TypeError("Non-negative integer value expected in function catalan");
        return r2(o2(i2(e4, 2), e4), n2(e4, 1));
      } });
    }), Hh = "composition", Gh = de(Hh, ["typed", "addScalar", "combinations", "isNegative", "isPositive", "isInteger", "larger"], (e3) => {
      let { typed: t3, addScalar: n2, combinations: r2, isPositive: i2, isNegative: o2, isInteger: a2, larger: s2 } = e3;
      return t3(Hh, { "number | BigNumber, number | BigNumber": function(e4, t4) {
        if (!(a2(e4) && i2(e4) && a2(t4) && i2(t4))) throw new TypeError("Positive integer value expected in function composition");
        if (s2(t4, e4)) throw new TypeError("k must be less than or equal to n in function composition");
        return r2(n2(e4, -1), n2(t4, -1));
      } });
    }), Zh = "leafCount", Vh = de(Zh, ["parse", "typed"], (e3) => {
      let { parse: t3, typed: n2 } = e3;
      function r2(e4) {
        let t4 = 0;
        return e4.forEach((e5) => {
          t4 += r2(e5);
        }), t4 || 1;
      }
      return n2(Zh, { Node: function(e4) {
        return r2(e4);
      } });
    });
    function Wh(e3) {
      return Z(e3) || K(e3) && e3.isUnary() && Z(e3.args[0]);
    }
    function Yh(e3) {
      return !!Z(e3) || !(!Y(e3) && !K(e3) || !e3.args.every(Yh)) || !(!ee(e3) || !Yh(e3.content));
    }
    const Jh = de("simplifyUtil", ["FunctionNode", "OperatorNode", "SymbolNode"], (e3) => {
      let { FunctionNode: t3, OperatorNode: n2, SymbolNode: r2 } = e3;
      const i2 = true, o2 = false, a2 = "defaultF", s2 = { add: { trivial: i2, total: i2, commutative: i2, associative: i2 }, unaryPlus: { trivial: i2, total: i2, commutative: i2, associative: i2 }, subtract: { trivial: o2, total: i2, commutative: o2, associative: o2 }, multiply: { trivial: i2, total: i2, commutative: i2, associative: i2 }, divide: { trivial: o2, total: i2, commutative: o2, associative: o2 }, paren: { trivial: i2, total: i2, commutative: i2, associative: o2 }, defaultF: { trivial: o2, total: i2, commutative: o2, associative: o2 } };
      function u2(e4, t4) {
        let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s2, r3 = a2;
        if ("string" == typeof e4 ? r3 = e4 : K(e4) ? r3 = e4.fn.toString() : Y(e4) ? r3 = e4.name : ee(e4) && (r3 = "paren"), me(n3, r3)) {
          const e5 = n3[r3];
          if (me(e5, t4)) return e5[t4];
          if (me(s2, r3)) return s2[r3][t4];
        }
        if (me(n3, a2)) {
          const e5 = n3[a2];
          return me(e5, t4) ? e5[t4] : s2[a2][t4];
        }
        if (me(s2, r3)) {
          const e5 = s2[r3];
          if (me(e5, t4)) return e5[t4];
        }
        return s2[a2][t4];
      }
      function c2(e4) {
        return u2(e4, "associative", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s2);
      }
      function l2(e4, t4) {
        let n3;
        const r3 = [], i3 = function(e5) {
          for (let t5 = 0; t5 < e5.args.length; t5++) {
            const o3 = e5.args[t5];
            K(o3) && n3 === o3.op ? i3(o3) : r3.push(o3);
          }
        };
        return c2(e4, t4) ? (n3 = e4.op, i3(e4), r3) : e4.args;
      }
      function f2(e4) {
        return K(e4) ? function(t4) {
          try {
            return new n2(e4.op, e4.fn, t4, e4.implicit);
          } catch (e5) {
            return console.error(e5), [];
          }
        } : function(n3) {
          return new t3(new r2(e4.name), n3);
        };
      }
      return { createMakeNodeFunction: f2, hasProperty: u2, isCommutative: function(e4) {
        return u2(e4, "commutative", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s2);
      }, isAssociative: c2, mergeContext: function(e4, t4) {
        const n3 = { ...e4 };
        for (const r3 in t4) me(e4, r3) ? n3[r3] = { ...t4[r3], ...e4[r3] } : n3[r3] = t4[r3];
        return n3;
      }, flatten: function e4(t4, n3) {
        if (!t4.args || 0 === t4.args.length) return t4;
        t4.args = l2(t4, n3);
        for (let r3 = 0; r3 < t4.args.length; r3++) e4(t4.args[r3], n3);
      }, allChildren: l2, unflattenr: function e4(t4, n3) {
        if (!t4.args || 0 === t4.args.length) return;
        const r3 = f2(t4), i3 = t4.args.length;
        for (let r4 = 0; r4 < i3; r4++) e4(t4.args[r4], n3);
        if (i3 > 2 && c2(t4, n3)) {
          let e5 = t4.args.pop();
          for (; t4.args.length > 0; ) e5 = r3([t4.args.pop(), e5]);
          t4.args = e5.args;
        }
      }, unflattenl: function e4(t4, n3) {
        if (!t4.args || 0 === t4.args.length) return;
        const r3 = f2(t4), i3 = t4.args.length;
        for (let r4 = 0; r4 < i3; r4++) e4(t4.args[r4], n3);
        if (i3 > 2 && c2(t4, n3)) {
          let e5 = t4.args.shift();
          for (; t4.args.length > 0; ) e5 = r3([e5, t4.args.shift()]);
          t4.args = e5.args;
        }
      }, defaultContext: s2, realContext: { divide: { total: o2 }, log: { total: o2 } }, positiveContext: { subtract: { total: o2 }, abs: { trivial: i2 }, log: { total: i2 } } };
    }), Xh = de("simplify", ["typed", "parse", "equal", "resolve", "simplifyConstant", "simplifyCore", "AccessorNode", "ArrayNode", "ConstantNode", "FunctionNode", "IndexNode", "ObjectNode", "OperatorNode", "ParenthesisNode", "SymbolNode", "replacer"], (e3) => {
      let { typed: t3, parse: n2, equal: r2, resolve: i2, simplifyConstant: o2, simplifyCore: a2, AccessorNode: s2, ArrayNode: u2, ConstantNode: c2, FunctionNode: l2, IndexNode: f2, ObjectNode: p2, OperatorNode: h2, ParenthesisNode: g2, SymbolNode: y2, replacer: x2 } = e3;
      const { hasProperty: b2, isCommutative: w2, isAssociative: v2, mergeContext: N2, flatten: E2, unflattenr: A2, unflattenl: S2, createMakeNodeFunction: M2, defaultContext: C2, realContext: T2, positiveContext: B2 } = Jh({ FunctionNode: l2, OperatorNode: h2, SymbolNode: y2 });
      t3.addConversion({ from: "Object", to: "Map", convert: d });
      const F2 = t3("simplify", { Node: q2, "Node, Map": (e4, t4) => q2(e4, false, t4), "Node, Map, Object": (e4, t4, n3) => q2(e4, false, t4, n3), "Node, Array": q2, "Node, Array, Map": q2, "Node, Array, Map, Object": q2 });
      function D2(e4) {
        return e4.transform(function(e5) {
          return ee(e5) ? D2(e5.content) : e5;
        });
      }
      t3.removeConversion({ from: "Object", to: "Map", convert: d }), F2.defaultContext = C2, F2.realContext = T2, F2.positiveContext = B2;
      const O2 = { true: true, false: true, e: true, i: true, Infinity: true, LN2: true, LN10: true, LOG2E: true, LOG10E: true, NaN: true, phi: true, pi: true, SQRT1_2: true, SQRT2: true, tau: true };
      function _2(e4, t4) {
        const r3 = {};
        if (e4.s) {
          const t5 = e4.s.split("->");
          if (2 !== t5.length) throw SyntaxError("Could not parse rule: " + e4.s);
          r3.l = t5[0], r3.r = t5[1];
        } else r3.l = e4.l, r3.r = e4.r;
        r3.l = D2(n2(r3.l)), r3.r = D2(n2(r3.r));
        for (const t5 of ["imposeContext", "repeat", "assuming"]) t5 in e4 && (r3[t5] = e4[t5]);
        if (e4.evaluate && (r3.evaluate = n2(e4.evaluate)), v2(r3.l, t4)) {
          const e5 = !w2(r3.l, t4);
          let n3;
          e5 && (n3 = I2());
          const i3 = M2(r3.l), o3 = I2();
          r3.expanded = {}, r3.expanded.l = i3([r3.l, o3]), E2(r3.expanded.l, t4), A2(r3.expanded.l, t4), r3.expanded.r = i3([r3.r, o3]), e5 && (r3.expandedNC1 = {}, r3.expandedNC1.l = i3([n3, r3.l]), r3.expandedNC1.r = i3([n3, r3.r]), r3.expandedNC2 = {}, r3.expandedNC2.l = i3([n3, r3.expanded.l]), r3.expandedNC2.r = i3([n3, r3.expanded.r]));
        }
        return r3;
      }
      F2.rules = [a2, { l: "log(e)", r: "1" }, { s: "n-n1 -> n+-n1", assuming: { subtract: { total: true } } }, { s: "n-n -> 0", assuming: { subtract: { total: false } } }, { s: "-(cl*v) -> v * (-cl)", assuming: { multiply: { commutative: true }, subtract: { total: true } } }, { s: "-(cl*v) -> (-cl) * v", assuming: { multiply: { commutative: false }, subtract: { total: true } } }, { s: "-(v*cl) -> v * (-cl)", assuming: { multiply: { commutative: false }, subtract: { total: true } } }, { l: "-(n1/n2)", r: "-n1/n2" }, { l: "-v", r: "v * (-1)" }, { l: "(n1 + n2)*(-1)", r: "n1*(-1) + n2*(-1)", repeat: true }, { l: "n/n1^n2", r: "n*n1^-n2" }, { l: "n/n1", r: "n*n1^-1" }, { s: "(n1*n2)^n3 -> n1^n3 * n2^n3", assuming: { multiply: { commutative: true } } }, { s: "(n1*n2)^(-1) -> n2^(-1) * n1^(-1)", assuming: { multiply: { commutative: false } } }, { s: "(n ^ n1) ^ n2 -> n ^ (n1 * n2)", assuming: { divide: { total: true } } }, { l: " vd   * ( vd   * n1 + n2)", r: "vd^2       * n1 +  vd   * n2" }, { s: " vd   * (vd^n4 * n1 + n2)   ->  vd^(1+n4)  * n1 +  vd   * n2", assuming: { divide: { total: true } } }, { s: "vd^n3 * ( vd   * n1 + n2)   ->  vd^(n3+1)  * n1 + vd^n3 * n2", assuming: { divide: { total: true } } }, { s: "vd^n3 * (vd^n4 * n1 + n2)   ->  vd^(n3+n4) * n1 + vd^n3 * n2", assuming: { divide: { total: true } } }, { l: "n*n", r: "n^2" }, { s: "n * n^n1 -> n^(n1+1)", assuming: { divide: { total: true } } }, { s: "n^n1 * n^n2 -> n^(n1+n2)", assuming: { divide: { total: true } } }, o2, { s: "n+n -> 2*n", assuming: { add: { total: true } } }, { l: "n+-n", r: "0" }, { l: "vd*n + vd", r: "vd*(n+1)" }, { l: "n3*n1 + n3*n2", r: "n3*(n1+n2)" }, { l: "n3^(-n4)*n1 +   n3  * n2", r: "n3^(-n4)*(n1 + n3^(n4+1) *n2)" }, { l: "n3^(-n4)*n1 + n3^n5 * n2", r: "n3^(-n4)*(n1 + n3^(n4+n5)*n2)" }, { s: "n*vd + vd -> (n+1)*vd", assuming: { multiply: { commutative: false } } }, { s: "vd + n*vd -> (1+n)*vd", assuming: { multiply: { commutative: false } } }, { s: "n1*n3 + n2*n3 -> (n1+n2)*n3", assuming: { multiply: { commutative: false } } }, { s: "n^n1 * n -> n^(n1+1)", assuming: { divide: { total: true }, multiply: { commutative: false } } }, { s: "n1*n3^(-n4) + n2 * n3    -> (n1 + n2*n3^(n4 +  1))*n3^(-n4)", assuming: { multiply: { commutative: false } } }, { s: "n1*n3^(-n4) + n2 * n3^n5 -> (n1 + n2*n3^(n4 + n5))*n3^(-n4)", assuming: { multiply: { commutative: false } } }, { l: "n*cd + cd", r: "(n+1)*cd" }, { s: "cd*n + cd -> cd*(n+1)", assuming: { multiply: { commutative: false } } }, { s: "cd + cd*n -> cd*(1+n)", assuming: { multiply: { commutative: false } } }, o2, { s: "(-n)*n1 -> -(n*n1)", assuming: { subtract: { total: true } } }, { s: "n1*(-n) -> -(n1*n)", assuming: { subtract: { total: true }, multiply: { commutative: false } } }, { s: "ce+ve -> ve+ce", assuming: { add: { commutative: true } }, imposeContext: { add: { commutative: false } } }, { s: "vd*cd -> cd*vd", assuming: { multiply: { commutative: true } }, imposeContext: { multiply: { commutative: false } } }, { l: "n+-n1", r: "n-n1" }, { l: "n+-(n1)", r: "n-(n1)" }, { s: "n*(n1^-1) -> n/n1", assuming: { multiply: { commutative: true } } }, { s: "n*n1^-n2 -> n/n1^n2", assuming: { multiply: { commutative: true } } }, { s: "n^-1 -> 1/n", assuming: { multiply: { commutative: true } } }, { l: "n^1", r: "n" }, { s: "n*(n1/n2) -> (n*n1)/n2", assuming: { multiply: { associative: true } } }, { s: "n-(n1+n2) -> n-n1-n2", assuming: { addition: { associative: true, commutative: true } } }, { l: "1*n", r: "n", imposeContext: { multiply: { commutative: true } } }, { s: "n1/(n2/n3) -> (n1*n3)/n2", assuming: { multiply: { associative: true } } }, { l: "n1/(-n2)", r: "-n1/n2" }];
      let z2 = 0;
      function I2() {
        return new y2("_p" + z2++);
      }
      function q2(e4, t4) {
        let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : m(), r3 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        const o3 = r3.consoleDebug;
        t4 = function(e5, t5) {
          const n4 = [];
          for (let r4 = 0; r4 < e5.length; r4++) {
            let i3, o4 = e5[r4];
            const a4 = typeof o4;
            switch (a4) {
              case "string":
                o4 = { s: o4 };
              case "object":
                i3 = _2(o4, t5);
                break;
              case "function":
                i3 = o4;
                break;
              default:
                throw TypeError("Unsupported type of rule: " + a4);
            }
            n4.push(i3);
          }
          return n4;
        }(t4 || F2.rules, r3.context);
        let a3 = i2(e4, n3);
        a3 = D2(a3);
        const s3 = {};
        let u3 = a3.toString({ parenthesis: "all" });
        for (; !s3[u3]; ) {
          s3[u3] = true, z2 = 0;
          let e5 = u3;
          o3 && console.log("Working on: ", u3);
          for (let n4 = 0; n4 < t4.length; n4++) {
            let i3 = "";
            if ("function" == typeof t4[n4] ? (a3 = t4[n4](a3, r3), o3 && (i3 = t4[n4].name)) : (E2(a3, r3.context), a3 = R2(a3, t4[n4], r3.context), o3 && (i3 = `${t4[n4].l.toString()} -> ${t4[n4].r.toString()}`)), o3) {
              const t5 = a3.toString({ parenthesis: "all" });
              t5 !== e5 && (console.log("Applying", i3, "produced", t5), e5 = t5);
            }
            S2(a3, r3.context);
          }
          u3 = a3.toString({ parenthesis: "all" });
        }
        return a3;
      }
      function k2(e4, t4, n3) {
        let r3 = e4;
        if (e4) for (let i3 = 0; i3 < e4.length; ++i3) {
          const o3 = R2(e4[i3], t4, n3);
          o3 !== e4[i3] && (r3 === e4 && (r3 = e4.slice()), r3[i3] = o3);
        }
        return r3;
      }
      function R2(e4, t4, n3) {
        if (t4.assuming) {
          for (const r4 in t4.assuming) for (const i4 in t4.assuming[r4]) if (b2(r4, i4, n3) !== t4.assuming[r4][i4]) return e4;
        }
        const r3 = N2(t4.imposeContext, n3);
        let i3 = e4;
        if (i3 instanceof h2 || i3 instanceof l2) {
          const e5 = k2(i3.args, t4, n3);
          e5 !== i3.args && (i3 = i3.clone(), i3.args = e5);
        } else if (i3 instanceof g2) {
          if (i3.content) {
            const e5 = R2(i3.content, t4, n3);
            e5 !== i3.content && (i3 = new g2(e5));
          }
        } else if (i3 instanceof u2) {
          const e5 = k2(i3.items, t4, n3);
          e5 !== i3.items && (i3 = new u2(e5));
        } else if (i3 instanceof s2) {
          let e5 = i3.object;
          i3.object && (e5 = R2(i3.object, t4, n3));
          let r4 = i3.index;
          i3.index && (r4 = R2(i3.index, t4, n3)), e5 === i3.object && r4 === i3.index || (i3 = new s2(e5, r4));
        } else if (i3 instanceof f2) {
          const e5 = k2(i3.dimensions, t4, n3);
          e5 !== i3.dimensions && (i3 = new f2(e5));
        } else if (i3 instanceof p2) {
          let e5 = false;
          const r4 = {};
          for (const o4 in i3.properties) r4[o4] = R2(i3.properties[o4], t4, n3), r4[o4] !== i3.properties[o4] && (e5 = true);
          e5 && (i3 = new p2(r4));
        }
        let o3 = t4.r, a3 = j2(t4.l, i3, r3)[0];
        if (!a3 && t4.expanded && (o3 = t4.expanded.r, a3 = j2(t4.expanded.l, i3, r3)[0]), !a3 && t4.expandedNC1 && (o3 = t4.expandedNC1.r, a3 = j2(t4.expandedNC1.l, i3, r3)[0], a3 || (o3 = t4.expandedNC2.r, a3 = j2(t4.expandedNC2.l, i3, r3)[0])), a3) {
          const e5 = i3.implicit;
          i3 = o3.clone(), e5 && "implicit" in o3 && (i3.implicit = true), i3 = i3.transform(function(e6) {
            return e6.isSymbolNode && me(a3.placeholders, e6.name) ? a3.placeholders[e6.name].clone() : e6;
          });
        }
        return t4.repeat && i3 !== e4 && (i3 = R2(i3, t4, n3)), i3;
      }
      function P2(e4, t4) {
        const n3 = { placeholders: {} };
        if (!e4.placeholders && !t4.placeholders) return n3;
        if (!e4.placeholders) return t4;
        if (!t4.placeholders) return e4;
        for (const r3 in e4.placeholders) if (me(e4.placeholders, r3) && (n3.placeholders[r3] = e4.placeholders[r3], me(t4.placeholders, r3) && !L2(e4.placeholders[r3], t4.placeholders[r3]))) return null;
        for (const e5 in t4.placeholders) me(t4.placeholders, e5) && (n3.placeholders[e5] = t4.placeholders[e5]);
        return n3;
      }
      function U2(e4, t4) {
        const n3 = [];
        if (0 === e4.length || 0 === t4.length) return n3;
        let r3;
        for (let i3 = 0; i3 < e4.length; i3++) for (let o3 = 0; o3 < t4.length; o3++) r3 = P2(e4[i3], t4[o3]), r3 && n3.push(r3);
        return n3;
      }
      function j2(e4, t4, n3, i3) {
        let o3 = [{ placeholders: {} }];
        if (e4 instanceof h2 && t4 instanceof h2 || e4 instanceof l2 && t4 instanceof l2) {
          if (e4 instanceof h2) {
            if (e4.op !== t4.op || e4.fn !== t4.fn) return [];
          } else if (e4 instanceof l2 && e4.name !== t4.name) return [];
          if (!(1 === t4.args.length && 1 === e4.args.length || !v2(t4, n3) && t4.args.length === e4.args.length || i3)) {
            if (t4.args.length >= 2 && 2 === e4.args.length) {
              const r3 = function(e5, t5) {
                const n4 = [];
                let r4, i5;
                const o4 = M2(e5);
                if (w2(e5, t5)) for (let t6 = 0; t6 < e5.args.length; t6++) i5 = e5.args.slice(0), i5.splice(t6, 1), r4 = 1 === i5.length ? i5[0] : o4(i5), n4.push(o4([e5.args[t6], r4]));
                else for (let t6 = 1; t6 < e5.args.length; t6++) {
                  let a3 = e5.args[0];
                  t6 > 1 && (a3 = o4(e5.args.slice(0, t6))), i5 = e5.args.slice(t6), r4 = 1 === i5.length ? i5[0] : o4(i5), n4.push(o4([a3, r4]));
                }
                return n4;
              }(t4, n3);
              let i4 = [];
              for (let t5 = 0; t5 < r3.length; t5++) {
                const o4 = j2(e4, r3[t5], n3, true);
                i4 = i4.concat(o4);
              }
              return i4;
            }
            if (e4.args.length > 2) throw Error("Unexpected non-binary associative function: " + e4.toString());
            return [];
          }
          {
            let r3 = [];
            for (let i4 = 0; i4 < e4.args.length; i4++) {
              const o4 = j2(e4.args[i4], t4.args[i4], n3);
              if (0 === o4.length) break;
              r3.push(o4);
            }
            if (r3.length !== e4.args.length) {
              if (!w2(t4, n3) || 1 === e4.args.length) return [];
              if (e4.args.length > 2) throw new Error("permuting >2 commutative non-associative rule arguments not yet implemented");
              const i4 = j2(e4.args[0], t4.args[1], n3);
              if (0 === i4.length) return [];
              const o4 = j2(e4.args[1], t4.args[0], n3);
              if (0 === o4.length) return [];
              r3 = [i4, o4];
            }
            o3 = function(e5) {
              if (0 === e5.length) return e5;
              const t5 = e5.reduce(U2), n4 = [], r4 = {};
              for (let e6 = 0; e6 < t5.length; e6++) {
                const i4 = JSON.stringify(t5[e6], x2);
                r4[i4] || (r4[i4] = true, n4.push(t5[e6]));
              }
              return n4;
            }(r3);
          }
        } else if (e4 instanceof y2) {
          if (0 === e4.name.length) throw new Error("Symbol in rule has 0 length...!?");
          if (O2[e4.name]) {
            if (e4.name !== t4.name) return [];
          } else switch (e4.name[1] >= "a" && e4.name[1] <= "z" ? e4.name.substring(0, 2) : e4.name[0]) {
            case "n":
            case "_p":
              o3[0].placeholders[e4.name] = t4;
              break;
            case "c":
            case "cl":
              if (!Z(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "v":
              if (Z(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "vl":
              if (!re(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "cd":
              if (!Wh(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "vd":
              if (Wh(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "ce":
              if (!Yh(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            case "ve":
              if (Yh(t4)) return [];
              o3[0].placeholders[e4.name] = t4;
              break;
            default:
              throw new Error("Invalid symbol in rule: " + e4.name);
          }
        } else {
          if (!(e4 instanceof c2)) return [];
          if (!r2(e4.value, t4.value)) return [];
        }
        return o3;
      }
      function L2(e4, t4) {
        if (e4 instanceof c2 && t4 instanceof c2) {
          if (!r2(e4.value, t4.value)) return false;
        } else if (e4 instanceof y2 && t4 instanceof y2) {
          if (e4.name !== t4.name) return false;
        } else {
          if (!(e4 instanceof h2 && t4 instanceof h2 || e4 instanceof l2 && t4 instanceof l2)) return false;
          if (e4 instanceof h2) {
            if (e4.op !== t4.op || e4.fn !== t4.fn) return false;
          } else if (e4 instanceof l2 && e4.name !== t4.name) return false;
          if (e4.args.length !== t4.args.length) return false;
          for (let n3 = 0; n3 < e4.args.length; n3++) if (!L2(e4.args[n3], t4.args[n3])) return false;
        }
        return true;
      }
      return F2;
    }), Qh = de("simplifyConstant", ["typed", "config", "mathWithTransform", "matrix", "isBounded", "?fraction", "?bignumber", "AccessorNode", "ArrayNode", "ConstantNode", "FunctionNode", "IndexNode", "ObjectNode", "OperatorNode", "SymbolNode"], (e3) => {
      let { typed: t3, config: n2, mathWithTransform: r2, matrix: i2, isBounded: o2, fraction: a2, bignumber: s2, AccessorNode: u2, ArrayNode: c2, ConstantNode: l2, FunctionNode: f2, IndexNode: p2, ObjectNode: m2, OperatorNode: d2, SymbolNode: h2 } = e3;
      const { isCommutative: g2, isAssociative: y2, allChildren: x2, createMakeNodeFunction: w2 } = Jh({ FunctionNode: f2, OperatorNode: d2, SymbolNode: h2 }), v2 = t3("simplifyConstant", { Node: (e4) => M2(D2(e4, {})), "Node, Object": function(e4, t4) {
        return M2(D2(e4, t4));
      } });
      function N2(e4) {
        return b(e4) ? e4.valueOf() : e4 instanceof Array ? e4.map(N2) : E(e4) ? i2(N2(e4.valueOf())) : e4;
      }
      function A2(e4, t4, n3) {
        try {
          return r2[e4].apply(null, t4);
        } catch (i3) {
          return t4 = t4.map(N2), T2(r2[e4].apply(null, t4), n3);
        }
      }
      const S2 = t3({ Fraction: function(e4) {
        const t4 = (e5) => "BigNumber" === n2.number && s2 ? s2(e5) : Number(e5), r3 = e4.s * e4.n, i3 = r3 < 0n ? new d2("-", "unaryMinus", [new l2(-t4(r3))]) : new l2(t4(r3));
        return 1n === e4.d ? i3 : new d2("/", "divide", [i3, new l2(t4(e4.d))]);
      }, number: function(e4) {
        return e4 < 0 ? B2(new l2(-e4)) : new l2(e4);
      }, BigNumber: function(e4) {
        return e4 < 0 ? B2(new l2(-e4)) : new l2(e4);
      }, bigint: function(e4) {
        return e4 < 0n ? B2(new l2(-e4)) : new l2(e4);
      }, Complex: function(e4) {
        throw new Error("Cannot convert Complex number to Node");
      }, string: function(e4) {
        return new l2(e4);
      }, Matrix: function(e4) {
        return new c2(e4.valueOf().map((e5) => S2(e5)));
      } });
      function M2(e4) {
        return X(e4) ? e4 : S2(e4);
      }
      function C2(e4, t4) {
        if (t4 && false !== t4.exactFractions && o2(e4) && a2) {
          const n3 = a2(e4), r3 = t4 && "number" == typeof t4.fractionsLimit ? t4.fractionsLimit : 1 / 0;
          if (n3.valueOf() === e4 && n3.n < r3 && n3.d < r3) return n3;
        }
        return e4;
      }
      const T2 = t3({ "string, Object": function(e4, t4) {
        const r3 = xe(e4, n2);
        return "BigNumber" === r3 ? (void 0 === s2 && du(), s2(e4)) : "bigint" === r3 ? BigInt(e4) : "Fraction" === r3 ? (void 0 === a2 && hu(), a2(e4)) : C2(parseFloat(e4), t4);
      }, "Fraction, Object": function(e4, t4) {
        return e4;
      }, "BigNumber, Object": function(e4, t4) {
        return e4;
      }, "number, Object": function(e4, t4) {
        return C2(e4, t4);
      }, "bigint, Object": function(e4, t4) {
        return e4;
      }, "Complex, Object": function(e4, t4) {
        return 0 !== e4.im ? e4 : C2(e4.re, t4);
      }, "Matrix, Object": function(e4, t4) {
        return i2(C2(e4.valueOf()));
      }, "Array, Object": function(e4, t4) {
        return e4.map(C2);
      } });
      function B2(e4) {
        return new d2("-", "unaryMinus", [e4]);
      }
      function F2(e4, t4, n3, r3) {
        const i3 = t4.shift(), o3 = t4.reduce((t5, i4) => {
          if (!X(i4)) {
            const n4 = t5.pop();
            if (X(n4)) return [n4, i4];
            try {
              return t5.push(A2(e4, [n4, i4], r3)), t5;
            } catch (e5) {
              t5.push(n4);
            }
          }
          t5.push(M2(t5.pop()));
          const o4 = 1 === t5.length ? t5[0] : n3(t5);
          return [n3([o4, M2(i4)])];
        }, [i3]);
        return 1 === o3.length ? o3[0] : n3([o3[0], S2(o3[1])]);
      }
      function D2(e4, t4) {
        switch (e4.type) {
          case "SymbolNode":
            return e4;
          case "ConstantNode":
            switch (typeof e4.value) {
              case "number":
              case "bigint":
                return T2(e4.value, t4);
              case "string":
                return e4.value;
              default:
                if (!isNaN(e4.value)) return T2(e4.value, t4);
            }
            return e4;
          case "FunctionNode":
            if (r2[e4.name] && r2[e4.name].rawArgs) return e4;
            if (!["add", "multiply"].includes(e4.name)) {
              const n3 = e4.args.map((e5) => D2(e5, t4));
              if (!n3.some(X)) try {
                return A2(e4.name, n3, t4);
              } catch (e5) {
              }
              if ("size" === e4.name && 1 === n3.length && L(n3[0])) {
                const e5 = [];
                let t5 = n3[0];
                for (; L(t5); ) e5.push(t5.items.length), t5 = t5.items[0];
                return i2(e5);
              }
              return new f2(e4.name, n3.map(M2));
            }
          case "OperatorNode": {
            const n3 = e4.fn.toString();
            let r3, i3;
            const o3 = w2(e4);
            if (K(e4) && e4.isUnary()) r3 = [D2(e4.args[0], t4)], i3 = X(r3[0]) ? o3(r3) : A2(n3, r3, t4);
            else if (y2(e4, t4.context)) if (r3 = x2(e4, t4.context), r3 = r3.map((e5) => D2(e5, t4)), g2(n3, t4.context)) {
              const e5 = [], a3 = [];
              for (let t5 = 0; t5 < r3.length; t5++) X(r3[t5]) ? a3.push(r3[t5]) : e5.push(r3[t5]);
              e5.length > 1 ? (i3 = F2(n3, e5, o3, t4), a3.unshift(i3), i3 = F2(n3, a3, o3, t4)) : i3 = F2(n3, r3, o3, t4);
            } else i3 = F2(n3, r3, o3, t4);
            else r3 = e4.args.map((e5) => D2(e5, t4)), i3 = F2(n3, r3, o3, t4);
            return i3;
          }
          case "ParenthesisNode":
            return D2(e4.content, t4);
          case "AccessorNode":
            return function(e5, t5, n3) {
              if (!J(t5)) return new u2(M2(e5), M2(t5));
              if (L(e5) || E(e5)) {
                const r3 = Array.from(t5.dimensions);
                for (; r3.length > 0; ) if (Z(r3[0]) && "string" != typeof r3[0].value) {
                  const t6 = T2(r3.shift().value, n3);
                  L(e5) ? e5 = e5.items[t6 - 1] : (e5 = e5.valueOf()[t6 - 1]) instanceof Array && (e5 = i2(e5));
                } else {
                  if (!(r3.length > 1 && Z(r3[1]) && "string" != typeof r3[1].value)) break;
                  {
                    const t6 = T2(r3[1].value, n3), o3 = [], a3 = L(e5) ? e5.items : e5.valueOf();
                    for (const n4 of a3) if (L(n4)) o3.push(n4.items[t6 - 1]);
                    else {
                      if (!E(e5)) break;
                      o3.push(n4[t6 - 1]);
                    }
                    if (o3.length !== a3.length) break;
                    e5 = L(e5) ? new c2(o3) : i2(o3), r3.splice(1, 1);
                  }
                }
                return r3.length === t5.dimensions.length ? new u2(M2(e5), t5) : r3.length > 0 ? (t5 = new p2(r3), new u2(M2(e5), t5)) : e5;
              }
              if (Q(e5) && 1 === t5.dimensions.length && Z(t5.dimensions[0])) {
                const n4 = t5.dimensions[0].value;
                return n4 in e5.properties ? e5.properties[n4] : new l2();
              }
              return new u2(M2(e5), t5);
            }(D2(e4.object, t4), D2(e4.index, t4), t4);
          case "ArrayNode": {
            const n3 = e4.items.map((e5) => D2(e5, t4));
            return n3.some(X) ? new c2(n3.map(M2)) : i2(n3);
          }
          case "IndexNode":
            return new p2(e4.dimensions.map((e5) => v2(e5, t4)));
          case "ObjectNode": {
            const n3 = {};
            for (const r3 in e4.properties) n3[r3] = v2(e4.properties[r3], t4);
            return new m2(n3);
          }
          default:
            throw new Error(`Unimplemented node type in simplifyConstant: ${e4.type}`);
        }
      }
      return v2;
    }), Kh = "simplifyCore", eg = de(Kh, ["typed", "parse", "equal", "isZero", "add", "subtract", "multiply", "divide", "pow", "AccessorNode", "ArrayNode", "ConstantNode", "FunctionNode", "IndexNode", "ObjectNode", "OperatorNode", "ParenthesisNode", "SymbolNode"], (e3) => {
      let { typed: t3, parse: n2, equal: r2, isZero: i2, add: o2, subtract: a2, multiply: s2, divide: u2, pow: c2, AccessorNode: l2, ArrayNode: f2, ConstantNode: p2, FunctionNode: m2, IndexNode: d2, ObjectNode: h2, OperatorNode: g2, ParenthesisNode: y2, SymbolNode: x2 } = e3;
      const b2 = new p2(0), w2 = new p2(1), v2 = new p2(true), N2 = new p2(false);
      function E2(e4) {
        return K(e4) && ["and", "not", "or"].includes(e4.op);
      }
      const { hasProperty: A2, isCommutative: S2 } = Jh({ FunctionNode: m2, OperatorNode: g2, SymbolNode: x2 });
      function M2(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const n3 = t4 ? t4.context : void 0;
        if (A2(e4, "trivial", n3)) {
          if (Y(e4) && 1 === e4.args.length) return M2(e4.args[0], t4);
          let n4 = false, r3 = 0;
          if (e4.forEach((e5) => {
            ++r3, 1 === r3 && (n4 = M2(e5, t4));
          }), 1 === r3) return n4;
        }
        let o3 = e4;
        if (Y(o3)) {
          const e5 = function(e6) {
            const t5 = "OperatorNode:" + e6;
            for (const e7 of Wp) if (t5 in e7) return e7[t5].op;
            return null;
          }(o3.name);
          if (!e5) return new m2(M2(o3.fn), o3.args.map((e6) => M2(e6, t4)));
          if (o3.args.length > 2 && A2(o3, "associative", n3)) for (; o3.args.length > 2; ) {
            const t5 = o3.args.pop(), n4 = o3.args.pop();
            o3.args.push(new g2(e5, o3.name, [t5, n4]));
          }
          o3 = new g2(e5, o3.name, o3.args);
        }
        if (K(o3) && o3.isUnary()) {
          const e5 = M2(o3.args[0], t4);
          if ("~" === o3.op && K(e5) && e5.isUnary() && "~" === e5.op) return e5.args[0];
          if ("not" === o3.op && K(e5) && e5.isUnary() && "not" === e5.op && E2(e5.args[0])) return e5.args[0];
          let n4 = true;
          if ("-" === o3.op && K(e5) && (e5.isBinary() && "subtract" === e5.fn && (o3 = new g2("-", "subtract", [e5.args[1], e5.args[0]]), n4 = false), e5.isUnary() && "-" === e5.op)) return e5.args[0];
          if (n4) return new g2(o3.op, o3.fn, [e5]);
        }
        if (K(o3) && o3.isBinary()) {
          const e5 = M2(o3.args[0], t4);
          let a3 = M2(o3.args[1], t4);
          if ("+" === o3.op) {
            if (Z(e5) && i2(e5.value)) return a3;
            if (Z(a3) && i2(a3.value)) return e5;
            K(a3) && a3.isUnary() && "-" === a3.op && (a3 = a3.args[0], o3 = new g2("-", "subtract", [e5, a3]));
          }
          if ("-" === o3.op) return K(a3) && a3.isUnary() && "-" === a3.op ? M2(new g2("+", "add", [e5, a3.args[0]]), t4) : Z(e5) && i2(e5.value) ? M2(new g2("-", "unaryMinus", [a3])) : Z(a3) && i2(a3.value) ? e5 : new g2(o3.op, o3.fn, [e5, a3]);
          if ("*" === o3.op) {
            if (Z(e5)) {
              if (i2(e5.value)) return b2;
              if (r2(e5.value, 1)) return a3;
            }
            if (Z(a3)) {
              if (i2(a3.value)) return b2;
              if (r2(a3.value, 1)) return e5;
              if (S2(o3, n3)) return new g2(o3.op, o3.fn, [a3, e5], o3.implicit);
            }
            return new g2(o3.op, o3.fn, [e5, a3], o3.implicit);
          }
          if ("/" === o3.op) return Z(e5) && i2(e5.value) ? b2 : Z(a3) && r2(a3.value, 1) ? e5 : new g2(o3.op, o3.fn, [e5, a3]);
          if ("^" === o3.op && Z(a3)) {
            if (i2(a3.value)) return w2;
            if (r2(a3.value, 1)) return e5;
          }
          if ("and" === o3.op) {
            if (Z(e5)) {
              if (!e5.value) return N2;
              if (E2(a3)) return a3;
              if (Z(a3)) return a3.value ? v2 : N2;
            }
            if (Z(a3)) {
              if (!a3.value) return N2;
              if (E2(e5)) return e5;
            }
          }
          if ("or" === o3.op) {
            if (Z(e5)) {
              if (e5.value) return v2;
              if (E2(a3)) return a3;
            }
            if (Z(a3)) {
              if (a3.value) return v2;
              if (E2(e5)) return e5;
            }
          }
          return new g2(o3.op, o3.fn, [e5, a3]);
        }
        if (K(o3)) return new g2(o3.op, o3.fn, o3.args.map((e5) => M2(e5, t4)));
        if (L(o3)) return new f2(o3.items.map((e5) => M2(e5, t4)));
        if (j(o3)) return new l2(M2(o3.object, t4), M2(o3.index, t4));
        if (J(o3)) return new d2(o3.dimensions.map((e5) => M2(e5, t4)));
        if (Q(o3)) {
          const e5 = {};
          for (const n4 in o3.properties) e5[n4] = M2(o3.properties[n4], t4);
          return new h2(e5);
        }
        return o3;
      }
      return t3(Kh, { Node: M2, "Node,Object": M2 });
    }), tg = de("resolve", ["typed", "parse", "ConstantNode", "FunctionNode", "OperatorNode", "ParenthesisNode"], (e3) => {
      let { typed: t3, parse: n2, ConstantNode: r2, FunctionNode: i2, OperatorNode: o2, ParenthesisNode: a2 } = e3;
      function s2(e4, t4) {
        let u2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : /* @__PURE__ */ new Set();
        if (!t4) return e4;
        if (re(e4)) {
          if (u2.has(e4.name)) {
            const e5 = Array.from(u2).join(", ");
            throw new ReferenceError(`recursive loop of variable definitions among {${e5}}`);
          }
          const i3 = t4.get(e4.name);
          if (X(i3)) {
            const n3 = new Set(u2);
            return n3.add(e4.name), s2(i3, t4, n3);
          }
          return "number" == typeof i3 ? n2(String(i3)) : void 0 !== i3 ? new r2(i3) : e4;
        }
        if (K(e4)) {
          const n3 = e4.args.map(function(e5) {
            return s2(e5, t4, u2);
          });
          return new o2(e4.op, e4.fn, n3, e4.implicit);
        }
        if (ee(e4)) return new a2(s2(e4.content, t4, u2));
        if (Y(e4)) {
          const n3 = e4.args.map(function(e5) {
            return s2(e5, t4, u2);
          });
          return new i2(e4.name, n3);
        }
        return e4.map((e5) => s2(e5, t4, u2));
      }
      return t3("resolve", { Node: s2, "Node, Map | null | undefined": s2, "Node, Object": (e4, t4) => s2(e4, d(t4)), "Array | Matrix": t3.referToSelf((e4) => (t4) => t4.map((t5) => e4(t5))), "Array | Matrix, null | undefined": t3.referToSelf((e4) => (t4) => t4.map((t5) => e4(t5))), "Array, Object": t3.referTo("Array,Map", (e4) => (t4, n3) => e4(t4, d(n3))), "Matrix, Object": t3.referTo("Matrix,Map", (e4) => (t4, n3) => e4(t4, d(n3))), "Array | Matrix, Map": t3.referToSelf((e4) => (t4, n3) => t4.map((t5) => e4(t5, n3))) });
    }), ng = "symbolicEqual", rg = de(ng, ["parse", "simplify", "typed", "OperatorNode"], (e3) => {
      let { parse: t3, simplify: n2, typed: r2, OperatorNode: i2 } = e3;
      function o2(e4, t4) {
        let r3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const o3 = new i2("-", "subtract", [e4, t4]), a2 = n2(o3, {}, r3);
        return Z(a2) && !a2.value;
      }
      return r2(ng, { "Node, Node": o2, "Node, Node, Object": o2 });
    }), ig = "derivative", og = de(ig, ["typed", "config", "parse", "simplify", "equal", "isZero", "numeric", "ConstantNode", "FunctionNode", "OperatorNode", "ParenthesisNode", "SymbolNode"], (e3) => {
      let { typed: t3, config: n2, parse: r2, simplify: i2, equal: o2, isZero: a2, numeric: s2, ConstantNode: u2, FunctionNode: c2, OperatorNode: l2, ParenthesisNode: f2, SymbolNode: p2 } = e3;
      function m2(e4, t4) {
        let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : { simplify: true };
        const r3 = /* @__PURE__ */ new Map(), o3 = t4.name, a3 = x2(e4, function e5(t5) {
          const n4 = r3.get(t5);
          if (void 0 !== n4) return n4;
          const i3 = y2(e5, t5, o3);
          return r3.set(t5, i3), i3;
        });
        return n3.simplify ? i2(a3) : a3;
      }
      function d2(e4) {
        const t4 = r2(e4);
        if (!t4.isSymbolNode) throw new TypeError(`Invalid variable. Cannot parse ${JSON.stringify(e4)} into a variable in function derivative`);
        return t4;
      }
      const h2 = t3(ig, { "Node, SymbolNode": m2, "Node, SymbolNode, Object": m2, "Node, string": (e4, t4) => m2(e4, d2(t4)), "Node, string, Object": (e4, t4, n3) => m2(e4, d2(t4), n3) });
      h2._simplify = true, h2.toTex = function(e4) {
        return g2.apply(null, e4.args);
      };
      const g2 = t3("_derivTex", { "Node, SymbolNode": function(e4, t4) {
        return Z(e4) && "string" === oe(e4.value) ? g2(r2(e4.value).toString(), t4.toString(), 1) : g2(e4.toTex(), t4.toString(), 1);
      }, "Node, ConstantNode": function(e4, t4) {
        if ("string" === oe(t4.value)) return g2(e4, r2(t4.value));
        throw new Error("The second parameter to 'derivative' is a non-string constant");
      }, "Node, SymbolNode, ConstantNode": function(e4, t4, n3) {
        return g2(e4.toString(), t4.name, n3.value);
      }, "string, string, number": function(e4, t4, n3) {
        let r3;
        return r3 = 1 === n3 ? "{d\\over d" + t4 + "}" : "{d^{" + n3 + "}\\over d" + t4 + "^{" + n3 + "}}", r3 + `\\left[${e4}\\right]`;
      } }), y2 = t3("_isConst", { "function, ConstantNode, string": function() {
        return true;
      }, "function, SymbolNode, string": function(e4, t4, n3) {
        return t4.name !== n3;
      }, "function, ParenthesisNode, string": function(e4, t4, n3) {
        return e4(t4.content, n3);
      }, "function, FunctionAssignmentNode, string": function(e4, t4, n3) {
        return !t4.params.includes(n3) || e4(t4.expr, n3);
      }, "function, FunctionNode | OperatorNode, string": function(e4, t4, n3) {
        return t4.args.every((t5) => e4(t5, n3));
      } }), x2 = t3("_derivative", { "ConstantNode, function": function() {
        return b2(0);
      }, "SymbolNode, function": function(e4, t4) {
        return t4(e4) ? b2(0) : b2(1);
      }, "ParenthesisNode, function": function(e4, t4) {
        return new f2(x2(e4.content, t4));
      }, "FunctionAssignmentNode, function": function(e4, t4) {
        return t4(e4) ? b2(0) : x2(e4.expr, t4);
      }, "FunctionNode, function": function(e4, t4) {
        if (t4(e4)) return b2(0);
        const n3 = e4.args[0];
        let r3, i3, o3, a3, s3 = false, u3 = false;
        switch (e4.name) {
          case "cbrt":
            s3 = true, i3 = new l2("*", "multiply", [b2(3), new l2("^", "pow", [n3, new l2("/", "divide", [b2(2), b2(3)])])]);
            break;
          case "sqrt":
          case "nthRoot":
            if (1 === e4.args.length) s3 = true, i3 = new l2("*", "multiply", [b2(2), new c2("sqrt", [n3])]);
            else if (2 === e4.args.length) return r3 = new l2("/", "divide", [b2(1), e4.args[1]]), x2(new l2("^", "pow", [n3, r3]), t4);
            break;
          case "log10":
            r3 = b2(10);
          case "log":
            if (r3 || 1 !== e4.args.length) {
              if (1 === e4.args.length && r3 || 2 === e4.args.length && t4(e4.args[1])) i3 = new l2("*", "multiply", [n3.clone(), new c2("log", [r3 || e4.args[1]])]), s3 = true;
              else if (2 === e4.args.length) return x2(new l2("/", "divide", [new c2("log", [n3]), new c2("log", [e4.args[1]])]), t4);
            } else i3 = n3.clone(), s3 = true;
            break;
          case "pow":
            if (2 === e4.args.length) return x2(new l2("^", "pow", [n3, e4.args[1]]), t4);
            break;
          case "exp":
            i3 = new c2("exp", [n3.clone()]);
            break;
          case "sin":
            i3 = new c2("cos", [n3.clone()]);
            break;
          case "cos":
            i3 = new l2("-", "unaryMinus", [new c2("sin", [n3.clone()])]);
            break;
          case "tan":
            i3 = new l2("^", "pow", [new c2("sec", [n3.clone()]), b2(2)]);
            break;
          case "sec":
            i3 = new l2("*", "multiply", [e4, new c2("tan", [n3.clone()])]);
            break;
          case "csc":
            u3 = true, i3 = new l2("*", "multiply", [e4, new c2("cot", [n3.clone()])]);
            break;
          case "cot":
            u3 = true, i3 = new l2("^", "pow", [new c2("csc", [n3.clone()]), b2(2)]);
            break;
          case "asin":
            s3 = true, i3 = new c2("sqrt", [new l2("-", "subtract", [b2(1), new l2("^", "pow", [n3.clone(), b2(2)])])]);
            break;
          case "acos":
            s3 = true, u3 = true, i3 = new c2("sqrt", [new l2("-", "subtract", [b2(1), new l2("^", "pow", [n3.clone(), b2(2)])])]);
            break;
          case "atan":
            s3 = true, i3 = new l2("+", "add", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)]);
            break;
          case "asec":
            s3 = true, i3 = new l2("*", "multiply", [new c2("abs", [n3.clone()]), new c2("sqrt", [new l2("-", "subtract", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)])])]);
            break;
          case "acsc":
            s3 = true, u3 = true, i3 = new l2("*", "multiply", [new c2("abs", [n3.clone()]), new c2("sqrt", [new l2("-", "subtract", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)])])]);
            break;
          case "acot":
            s3 = true, u3 = true, i3 = new l2("+", "add", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)]);
            break;
          case "sinh":
            i3 = new c2("cosh", [n3.clone()]);
            break;
          case "cosh":
            i3 = new c2("sinh", [n3.clone()]);
            break;
          case "tanh":
            i3 = new l2("^", "pow", [new c2("sech", [n3.clone()]), b2(2)]);
            break;
          case "sech":
            u3 = true, i3 = new l2("*", "multiply", [e4, new c2("tanh", [n3.clone()])]);
            break;
          case "csch":
            u3 = true, i3 = new l2("*", "multiply", [e4, new c2("coth", [n3.clone()])]);
            break;
          case "coth":
            u3 = true, i3 = new l2("^", "pow", [new c2("csch", [n3.clone()]), b2(2)]);
            break;
          case "asinh":
            s3 = true, i3 = new c2("sqrt", [new l2("+", "add", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)])]);
            break;
          case "acosh":
            s3 = true, i3 = new c2("sqrt", [new l2("-", "subtract", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)])]);
            break;
          case "atanh":
            s3 = true, i3 = new l2("-", "subtract", [b2(1), new l2("^", "pow", [n3.clone(), b2(2)])]);
            break;
          case "asech":
            s3 = true, u3 = true, i3 = new l2("*", "multiply", [n3.clone(), new c2("sqrt", [new l2("-", "subtract", [b2(1), new l2("^", "pow", [n3.clone(), b2(2)])])])]);
            break;
          case "acsch":
            s3 = true, u3 = true, i3 = new l2("*", "multiply", [new c2("abs", [n3.clone()]), new c2("sqrt", [new l2("+", "add", [new l2("^", "pow", [n3.clone(), b2(2)]), b2(1)])])]);
            break;
          case "acoth":
            s3 = true, u3 = true, i3 = new l2("-", "subtract", [b2(1), new l2("^", "pow", [n3.clone(), b2(2)])]);
            break;
          case "abs":
            i3 = new l2("/", "divide", [new c2(new p2("abs"), [n3.clone()]), n3.clone()]);
            break;
          default:
            throw new Error('Cannot process function "' + e4.name + '" in derivative: the function is not supported, undefined, or the number of arguments passed to it are not supported');
        }
        s3 ? (o3 = "/", a3 = "divide") : (o3 = "*", a3 = "multiply");
        let f3 = x2(n3, t4);
        return u3 && (f3 = new l2("-", "unaryMinus", [f3])), new l2(o3, a3, [f3, i3]);
      }, "OperatorNode, function": function(e4, t4) {
        if (t4(e4)) return b2(0);
        if ("+" === e4.op) return new l2(e4.op, e4.fn, e4.args.map(function(e5) {
          return x2(e5, t4);
        }));
        if ("-" === e4.op) {
          if (e4.isUnary()) return new l2(e4.op, e4.fn, [x2(e4.args[0], t4)]);
          if (e4.isBinary()) return new l2(e4.op, e4.fn, [x2(e4.args[0], t4), x2(e4.args[1], t4)]);
        }
        if ("*" === e4.op) {
          const n3 = e4.args.filter(function(e5) {
            return t4(e5);
          });
          if (n3.length > 0) {
            const r3 = e4.args.filter(function(e5) {
              return !t4(e5);
            }), i3 = 1 === r3.length ? r3[0] : new l2("*", "multiply", r3), o3 = n3.concat(x2(i3, t4));
            return new l2("*", "multiply", o3);
          }
          return new l2("+", "add", e4.args.map(function(n4) {
            return new l2("*", "multiply", e4.args.map(function(e5) {
              return e5 === n4 ? x2(e5, t4) : e5.clone();
            }));
          }));
        }
        if ("/" === e4.op && e4.isBinary()) {
          const n3 = e4.args[0], r3 = e4.args[1];
          return t4(r3) ? new l2("/", "divide", [x2(n3, t4), r3]) : t4(n3) ? new l2("*", "multiply", [new l2("-", "unaryMinus", [n3]), new l2("/", "divide", [x2(r3, t4), new l2("^", "pow", [r3.clone(), b2(2)])])]) : new l2("/", "divide", [new l2("-", "subtract", [new l2("*", "multiply", [x2(n3, t4), r3.clone()]), new l2("*", "multiply", [n3.clone(), x2(r3, t4)])]), new l2("^", "pow", [r3.clone(), b2(2)])]);
        }
        if ("^" === e4.op && e4.isBinary()) {
          const n3 = e4.args[0], r3 = e4.args[1];
          if (t4(n3)) return Z(n3) && (a2(n3.value) || o2(n3.value, 1)) ? b2(0) : new l2("*", "multiply", [e4, new l2("*", "multiply", [new c2("log", [n3.clone()]), x2(r3.clone(), t4)])]);
          if (t4(r3)) {
            if (Z(r3)) {
              if (a2(r3.value)) return b2(0);
              if (o2(r3.value, 1)) return x2(n3, t4);
            }
            const e5 = new l2("^", "pow", [n3.clone(), new l2("-", "subtract", [r3, b2(1)])]);
            return new l2("*", "multiply", [r3.clone(), new l2("*", "multiply", [x2(n3, t4), e5])]);
          }
          return new l2("*", "multiply", [new l2("^", "pow", [n3.clone(), r3.clone()]), new l2("+", "add", [new l2("*", "multiply", [x2(n3, t4), new l2("/", "divide", [r3.clone(), n3.clone()])]), new l2("*", "multiply", [x2(r3, t4), new c2("log", [n3.clone()])])])]);
        }
        throw new Error('Cannot process operator "' + e4.op + '" in derivative: the operator is not supported, undefined, or the number of arguments passed to it are not supported');
      } });
      function b2(e4, t4) {
        return new u2(s2(e4, t4 || xe(String(e4), n2)));
      }
      return h2;
    }), ag = "rationalize", sg = de(ag, ["config", "typed", "equal", "isZero", "add", "subtract", "multiply", "divide", "pow", "parse", "simplifyConstant", "simplifyCore", "simplify", "?bignumber", "?fraction", "mathWithTransform", "matrix", "AccessorNode", "ArrayNode", "ConstantNode", "FunctionNode", "IndexNode", "ObjectNode", "OperatorNode", "SymbolNode", "ParenthesisNode"], (e3) => {
      let { config: t3, typed: n2, equal: r2, isZero: i2, add: o2, subtract: a2, multiply: s2, divide: u2, pow: c2, parse: l2, simplifyConstant: f2, simplifyCore: p2, simplify: m2, fraction: d2, bignumber: h2, mathWithTransform: g2, matrix: y2, AccessorNode: x2, ArrayNode: b2, ConstantNode: w2, FunctionNode: v2, IndexNode: N2, ObjectNode: E2, OperatorNode: A2, SymbolNode: S2, ParenthesisNode: M2 } = e3;
      function C2(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n3 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const r3 = function() {
          const e5 = [p2, { l: "n+n", r: "2*n" }, { l: "n+-n", r: "0" }, f2, { l: "n*(n1^-1)", r: "n/n1" }, { l: "n*n1^-n2", r: "n/n1^n2" }, { l: "n1^-1", r: "1/n1" }, { l: "n*(n1/n2)", r: "(n*n1)/n2" }, { l: "1*n", r: "n" }], t5 = [{ l: "(-n1)/(-n2)", r: "n1/n2" }, { l: "(-n1)*(-n2)", r: "n1*n2" }, { l: "n1--n2", r: "n1+n2" }, { l: "n1-n2", r: "n1+(-n2)" }, { l: "(n1+n2)*n3", r: "(n1*n3 + n2*n3)" }, { l: "n1*(n2+n3)", r: "(n1*n2+n1*n3)" }, { l: "c1*n + c2*n", r: "(c1+c2)*n" }, { l: "c1*n + n", r: "(c1+1)*n" }, { l: "c1*n - c2*n", r: "(c1-c2)*n" }, { l: "c1*n - n", r: "(c1-1)*n" }, { l: "v/c", r: "(1/c)*v" }, { l: "v/-c", r: "-(1/c)*v" }, { l: "-v*-c", r: "c*v" }, { l: "-v*c", r: "-c*v" }, { l: "v*-c", r: "-c*v" }, { l: "v*c", r: "c*v" }, { l: "-(-n1*n2)", r: "(n1*n2)" }, { l: "-(n1*n2)", r: "(-n1*n2)" }, { l: "-(-n1+n2)", r: "(n1-n2)" }, { l: "-(n1+n2)", r: "(-n1-n2)" }, { l: "(n1^n2)^n3", r: "(n1^(n2*n3))" }, { l: "-(-n1/n2)", r: "(n1/n2)" }, { l: "-(n1/n2)", r: "(-n1/n2)" }], n4 = [{ l: "(n1/(n2/n3))", r: "((n1*n3)/n2)" }, { l: "(n1/n2/n3)", r: "(n1/(n2*n3))" }], r4 = {};
          return r4.firstRules = e5.concat(t5, n4), r4.distrDivRules = [{ l: "(n1/n2 + n3/n4)", r: "((n1*n4 + n3*n2)/(n2*n4))" }, { l: "(n1/n2 + n3)", r: "((n1 + n3*n2)/n2)" }, { l: "(n1 + n2/n3)", r: "((n1*n3 + n2)/n3)" }], r4.sucDivRules = n4, r4.firstRulesAgain = e5.concat(t5), r4.finalRules = [p2, { l: "n*-n", r: "-n^2" }, { l: "n*n", r: "n^2" }, f2, { l: "n*-n^n1", r: "-n^(n1+1)" }, { l: "n*n^n1", r: "n^(n1+1)" }, { l: "n^n1*-n^n2", r: "-n^(n1+n2)" }, { l: "n^n1*n^n2", r: "n^(n1+n2)" }, { l: "n^n1*-n", r: "-n^(n1+1)" }, { l: "n^n1*n", r: "n^(n1+1)" }, { l: "n^n1/-n", r: "-n^(n1-1)" }, { l: "n^n1/n", r: "n^(n1-1)" }, { l: "n/-n^n1", r: "-n^(1-n1)" }, { l: "n/n^n1", r: "n^(1-n1)" }, { l: "n^n1/-n^n2", r: "n^(n1-n2)" }, { l: "n^n1/n^n2", r: "n^(n1-n2)" }, { l: "n1+(-n2*n3)", r: "n1-n2*n3" }, { l: "v*(-c)", r: "-c*v" }, { l: "n1+-n2", r: "n1-n2" }, { l: "v*c", r: "c*v" }, { l: "(n1^n2)^n3", r: "(n1^(n2*n3))" }], r4;
        }(), i3 = function(e5, t5, n4, r4) {
          const i4 = [], o4 = m2(e5, r4, t5, { exactFractions: false }), a4 = "+-*" + ((n4 = !!n4) ? "/" : "");
          !function e6(t6) {
            const n5 = t6.type;
            if ("FunctionNode" === n5) throw new Error("There is an unsolved function call");
            if ("OperatorNode" === n5) if ("^" === t6.op) {
              if ("ConstantNode" !== t6.args[1].type || !ye(parseFloat(t6.args[1].value))) throw new Error("There is a non-integer exponent");
              e6(t6.args[0]);
            } else {
              if (!a4.includes(t6.op)) throw new Error("Operator " + t6.op + " invalid in polynomial expression");
              for (let n6 = 0; n6 < t6.args.length; n6++) e6(t6.args[n6]);
            }
            else if ("SymbolNode" === n5) {
              const e7 = t6.name;
              -1 === i4.indexOf(e7) && i4.push(e7);
            } else if ("ParenthesisNode" === n5) e6(t6.content);
            else if ("ConstantNode" !== n5) throw new Error("type " + n5 + " is not allowed in polynomial expression");
          }(o4);
          const s4 = {};
          return s4.expression = o4, s4.variables = i4, s4;
        }(e4, t4, true, r3.firstRules), o3 = i3.variables.length, a3 = { exactFractions: false }, s3 = { exactFractions: true };
        if (e4 = i3.expression, o3 >= 1) {
          let t5, n4;
          e4 = T2(e4);
          let i4, o4 = true, u4 = false;
          for (e4 = m2(e4, r3.firstRules, {}, a3); n4 = o4 ? r3.distrDivRules : r3.sucDivRules, o4 = !o4, i4 = (e4 = m2(e4, n4, {}, s3)).toString(), i4 !== t5; ) u4 = true, t5 = i4;
          u4 && (e4 = m2(e4, r3.firstRulesAgain, {}, a3)), e4 = m2(e4, r3.finalRules, {}, a3);
        }
        const u3 = [], c3 = {};
        return "OperatorNode" === e4.type && e4.isBinary() && "/" === e4.op ? (1 === o3 && (e4.args[0] = B2(e4.args[0], u3), e4.args[1] = B2(e4.args[1])), n3 && (c3.numerator = e4.args[0], c3.denominator = e4.args[1])) : (1 === o3 && (e4 = B2(e4, u3)), n3 && (c3.numerator = e4, c3.denominator = null)), n3 ? (c3.coefficients = u3, c3.variables = i3.variables, c3.expression = e4, c3) : e4;
      }
      return n2(ag, { Node: C2, "Node, boolean": (e4, t4) => C2(e4, {}, t4), "Node, Object": C2, "Node, Object, boolean": C2 });
      function T2(e4, t4, n3) {
        const r3 = e4.type, i3 = arguments.length > 1;
        if ("OperatorNode" === r3 && e4.isBinary()) {
          let r4, o3 = false;
          if ("^" === e4.op && ("ParenthesisNode" !== e4.args[0].type && "OperatorNode" !== e4.args[0].type || "ConstantNode" !== e4.args[1].type || (r4 = parseFloat(e4.args[1].value), o3 = r4 >= 2 && ye(r4))), o3) {
            if (r4 > 2) {
              const t5 = e4.args[0], n4 = new A2("^", "pow", [e4.args[0].cloneDeep(), new w2(r4 - 1)]);
              e4 = new A2("*", "multiply", [t5, n4]);
            } else e4 = new A2("*", "multiply", [e4.args[0], e4.args[0].cloneDeep()]);
            i3 && ("content" === n3 ? t4.content = e4 : t4.args[n3] = e4);
          }
        }
        if ("ParenthesisNode" === r3) T2(e4.content, e4, "content");
        else if ("ConstantNode" !== r3 && "SymbolNode" !== r3) for (let t5 = 0; t5 < e4.args.length; t5++) T2(e4.args[t5], e4, t5);
        if (!i3) return e4;
      }
      function B2(e4, t4) {
        void 0 === t4 && (t4 = []), t4[0] = 0;
        let n3 = 0, r3 = "";
        !function e5(i4, o4, a3) {
          const s3 = i4.type;
          if ("FunctionNode" === s3) throw new Error("There is an unsolved function call");
          if ("OperatorNode" === s3) {
            if (!"+-*^".includes(i4.op)) throw new Error("Operator " + i4.op + " invalid");
            if (null !== o4) {
              if (("unaryMinus" === i4.fn || "pow" === i4.fn) && "add" !== o4.fn && "subtract" !== o4.fn && "multiply" !== o4.fn) throw new Error("Invalid " + i4.op + " placing");
              if (("subtract" === i4.fn || "add" === i4.fn || "multiply" === i4.fn) && "add" !== o4.fn && "subtract" !== o4.fn) throw new Error("Invalid " + i4.op + " placing");
              if (("subtract" === i4.fn || "add" === i4.fn || "unaryMinus" === i4.fn) && 0 !== a3.noFil) throw new Error("Invalid " + i4.op + " placing");
            }
            "^" !== i4.op && "*" !== i4.op || (a3.fire = i4.op);
            for (let t5 = 0; t5 < i4.args.length; t5++) "unaryMinus" === i4.fn && (a3.oper = "-"), "+" !== i4.op && "subtract" !== i4.fn || (a3.fire = "", a3.cte = 1, a3.oper = 0 === t5 ? "+" : i4.op), a3.noFil = t5, e5(i4.args[t5], i4, a3);
          } else if ("SymbolNode" === s3) {
            if (i4.name !== r3 && "" !== r3) throw new Error("There is more than one variable");
            if (r3 = i4.name, null === o4) return void (t4[1] = 1);
            if ("^" === o4.op && 0 !== a3.noFil) throw new Error("In power the variable should be the first parameter");
            if ("*" === o4.op && 1 !== a3.noFil) throw new Error("In multiply the variable should be the second parameter");
            "" !== a3.fire && "*" !== a3.fire || (n3 < 1 && (t4[1] = 0), t4[1] += a3.cte * ("+" === a3.oper ? 1 : -1), n3 = Math.max(1, n3));
          } else {
            if ("ConstantNode" !== s3) throw new Error("Type " + s3 + " is not allowed");
            {
              const e6 = parseFloat(i4.value);
              if (null === o4) return void (t4[0] = e6);
              if ("^" === o4.op) {
                if (1 !== a3.noFil) throw new Error("Constant cannot be powered");
                if (!ye(e6) || e6 <= 0) throw new Error("Non-integer exponent is not allowed");
                for (let r4 = n3 + 1; r4 < e6; r4++) t4[r4] = 0;
                return e6 > n3 && (t4[e6] = 0), t4[e6] += a3.cte * ("+" === a3.oper ? 1 : -1), void (n3 = Math.max(e6, n3));
              }
              a3.cte = e6, "" === a3.fire && (t4[0] += a3.cte * ("+" === a3.oper ? 1 : -1));
            }
          }
        }(e4, null, { cte: 1, oper: "+", fire: "" }), n3 = t4.length - 1;
        let i3, o3 = true;
        for (let e5 = n3; e5 >= 0; e5--) {
          if (0 === t4[e5]) continue;
          let n4 = new w2(o3 ? t4[e5] : Math.abs(t4[e5]));
          const a3 = t4[e5] < 0 ? "-" : "+";
          if (e5 > 0) {
            let i4 = new S2(r3);
            if (e5 > 1) {
              const t5 = new w2(e5);
              i4 = new A2("^", "pow", [i4, t5]);
            }
            n4 = -1 === t4[e5] && o3 ? new A2("-", "unaryMinus", [i4]) : 1 === Math.abs(t4[e5]) ? i4 : new A2("*", "multiply", [n4, i4]);
          }
          i3 = o3 ? n4 : "+" === a3 ? new A2("+", "add", [i3, n4]) : new A2("-", "subtract", [i3, n4]), o3 = false;
        }
        return o3 ? new w2(0) : i3;
      }
    }), ug = "zpk2tf", cg = de(ug, ["typed", "add", "multiply", "Complex", "number"], (e3) => {
      let { typed: t3, add: n2, multiply: r2, Complex: i2, number: o2 } = e3;
      return t3(ug, { "Array,Array,number": function(e4, t4, n3) {
        return a2(e4, t4, n3);
      }, "Array,Array": function(e4, t4) {
        return a2(e4, t4, 1);
      }, "Matrix,Matrix,number": function(e4, t4, n3) {
        return a2(e4.valueOf(), t4.valueOf(), n3);
      }, "Matrix,Matrix": function(e4, t4) {
        return a2(e4.valueOf(), t4.valueOf(), 1);
      } });
      function a2(e4, t4, n3) {
        e4.some((e5) => "BigNumber" === e5.type) && (e4 = e4.map((e5) => o2(e5))), t4.some((e5) => "BigNumber" === e5.type) && (t4 = t4.map((e5) => o2(e5)));
        let a3 = [i2(1, 0)], u2 = [i2(1, 0)];
        for (let t5 = 0; t5 < e4.length; t5++) {
          let n4 = e4[t5];
          "number" == typeof n4 && (n4 = i2(n4, 0)), a3 = s2(a3, [i2(1, 0), i2(-n4.re, -n4.im)]);
        }
        for (let e5 = 0; e5 < t4.length; e5++) {
          let n4 = t4[e5];
          "number" == typeof n4 && (n4 = i2(n4, 0)), u2 = s2(u2, [i2(1, 0), i2(-n4.re, -n4.im)]);
        }
        for (let e5 = 0; e5 < a3.length; e5++) a3[e5] = r2(a3[e5], n3);
        return [a3, u2];
      }
      function s2(e4, t4) {
        const o3 = [];
        for (let a3 = 0; a3 < e4.length + t4.length - 1; a3++) {
          o3[a3] = i2(0, 0);
          for (let i3 = 0; i3 < e4.length; i3++) a3 - i3 >= 0 && a3 - i3 < t4.length && (o3[a3] = n2(o3[a3], r2(e4[i3], t4[a3 - i3])));
        }
        return o3;
      }
    }), lg = "freqz", fg = de(lg, ["typed", "add", "multiply", "Complex", "divide", "matrix"], (e3) => {
      let { typed: t3, add: n2, multiply: r2, Complex: i2, divide: o2, matrix: a2 } = e3;
      return t3(lg, { "Array, Array": function(e4, t4) {
        return s2(e4, t4, u2(512));
      }, "Array, Array, Array": function(e4, t4, n3) {
        return s2(e4, t4, n3);
      }, "Array, Array, number": function(e4, t4, n3) {
        if (n3 < 0) throw new Error("w must be a positive number");
        return s2(e4, t4, u2(n3));
      }, "Matrix, Matrix": function(e4, t4) {
        const n3 = u2(512), { w: r3, h: i3 } = s2(e4.valueOf(), t4.valueOf(), n3);
        return { w: a2(r3), h: a2(i3) };
      }, "Matrix, Matrix, Matrix": function(e4, t4, n3) {
        const { h: r3 } = s2(e4.valueOf(), t4.valueOf(), n3.valueOf());
        return { h: a2(r3), w: a2(n3) };
      }, "Matrix, Matrix, number": function(e4, t4, n3) {
        if (n3 < 0) throw new Error("w must be a positive number");
        const r3 = u2(n3), { h: i3 } = s2(e4.valueOf(), t4.valueOf(), r3);
        return { h: a2(i3), w: a2(r3) };
      } });
      function s2(e4, t4, a3) {
        const s3 = [], u3 = [];
        for (let o3 = 0; o3 < a3.length; o3++) {
          let c3 = i2(0, 0), l2 = i2(0, 0);
          for (let t5 = 0; t5 < e4.length; t5++) c3 = n2(c3, r2(e4[t5], i2(Math.cos(-t5 * a3[o3]), Math.sin(-t5 * a3[o3]))));
          for (let e5 = 0; e5 < t4.length; e5++) l2 = n2(l2, r2(t4[e5], i2(Math.cos(-e5 * a3[o3]), Math.sin(-e5 * a3[o3]))));
          s3.push(c3), u3.push(l2);
        }
        const c2 = [];
        for (let e5 = 0; e5 < s3.length; e5++) c2.push(o2(s3[e5], u3[e5]));
        return { h: c2, w: a3 };
      }
      function u2(e4) {
        const t4 = [];
        for (let n3 = 0; n3 < e4; n3++) t4.push(n3 / e4 * Math.PI);
        return t4;
      }
    }), pg = de("reviver", ["classes"], (e3) => {
      let { classes: t3 } = e3;
      return function(e4, n2) {
        const r2 = t3[n2 && n2.mathjs];
        return r2 && "function" == typeof r2.fromJSON ? r2.fromJSON(n2) : n2;
      };
    }), mg = de("replacer", [], () => function(e3, t3) {
      return "number" != typeof t3 || Number.isFinite(t3) && !isNaN(t3) ? "bigint" == typeof t3 ? { mathjs: "bigint", value: String(t3) } : t3 : { mathjs: "number", value: String(t3) };
    }), dg = Math.PI, hg = 2 * Math.PI, gg = Math.E, yg = de("true", [], () => true), xg = de("false", [], () => false), bg = de("null", [], () => null), wg = qg("Infinity", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(1 / 0) : 1 / 0;
    }), vg = qg("NaN", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(NaN) : NaN;
    }), Ng = qg("pi", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? Vl(n2) : dg;
    }), Eg = qg("tau", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? Wl(n2) : hg;
    }), Ag = qg("e", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? Gl(n2) : gg;
    }), Sg = qg("phi", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? Zl(n2) : 1.618033988749895;
    }), Mg = qg("LN2", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(2).ln() : Math.LN2;
    }), Cg = qg("LN10", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(10).ln() : Math.LN10;
    }), Tg = qg("LOG2E", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(1).div(new n2(2).ln()) : Math.LOG2E;
    }), Bg = qg("LOG10E", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(1).div(new n2(10).ln()) : Math.LOG10E;
    }), Fg = qg("SQRT1_2", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2("0.5").sqrt() : Math.SQRT1_2;
    }), Dg = qg("SQRT2", ["config", "?BigNumber"], (e3) => {
      let { config: t3, BigNumber: n2 } = e3;
      return "BigNumber" === t3.number ? new n2(2).sqrt() : Math.SQRT2;
    }), Og = qg("i", ["Complex"], (e3) => {
      let { Complex: t3 } = e3;
      return t3.I;
    }), _g = de("PI", ["pi"], (e3) => {
      let { pi: t3 } = e3;
      return t3;
    }), zg = de("E", ["e"], (e3) => {
      let { e: t3 } = e3;
      return t3;
    }), Ig = de("version", [], () => "15.2.0");
    function qg(e3, t3, n2) {
      return de(e3, t3, n2, { recreateOnConfigChange: true });
    }
    const kg = zy("speedOfLight", "299792458", "m s^-1"), Rg = zy("gravitationConstant", "6.67430e-11", "m^3 kg^-1 s^-2"), Pg = zy("planckConstant", "6.62607015e-34", "J s"), Ug = zy("reducedPlanckConstant", "1.0545718176461565e-34", "J s"), jg = zy("magneticConstant", "1.25663706212e-6", "N A^-2"), Lg = zy("electricConstant", "8.8541878128e-12", "F m^-1"), $g = zy("vacuumImpedance", "376.730313667", "ohm"), Hg = zy("coulomb", "8.987551792261171e9", "N m^2 C^-2"), Gg = zy("coulombConstant", "8.987551792261171e9", "N m^2 C^-2"), Zg = zy("elementaryCharge", "1.602176634e-19", "C"), Vg = zy("bohrMagneton", "9.2740100783e-24", "J T^-1"), Wg = zy("conductanceQuantum", "7.748091729863649e-5", "S"), Yg = zy("inverseConductanceQuantum", "12906.403729652257", "ohm"), Jg = zy("magneticFluxQuantum", "2.0678338484619295e-15", "Wb"), Xg = zy("nuclearMagneton", "5.0507837461e-27", "J T^-1"), Qg = zy("klitzing", "25812.807459304513", "ohm"), Kg = zy("bohrRadius", "5.29177210903e-11", "m"), ey = zy("classicalElectronRadius", "2.8179403262e-15", "m"), ty = zy("electronMass", "9.1093837015e-31", "kg"), ny = zy("fermiCoupling", "1.1663787e-5", "GeV^-2"), ry = Iy("fineStructure", 0.0072973525693), iy = zy("hartreeEnergy", "4.3597447222071e-18", "J"), oy = zy("protonMass", "1.67262192369e-27", "kg"), ay = zy("deuteronMass", "3.3435830926e-27", "kg"), sy = zy("neutronMass", "1.6749271613e-27", "kg"), uy = zy("quantumOfCirculation", "3.6369475516e-4", "m^2 s^-1"), cy = zy("rydberg", "10973731.568160", "m^-1"), ly = zy("thomsonCrossSection", "6.6524587321e-29", "m^2"), fy = Iy("weakMixingAngle", 0.2229), py = Iy("efimovFactor", 22.7), my = zy("atomicMass", "1.66053906660e-27", "kg"), dy = zy("avogadro", "6.02214076e23", "mol^-1"), hy = zy("boltzmann", "1.380649e-23", "J K^-1"), gy = zy("faraday", "96485.33212331001", "C mol^-1"), yy = zy("firstRadiation", "3.7417718521927573e-16", "W m^2"), xy = zy("loschmidt", "2.686780111798444e25", "m^-3"), by = zy("gasConstant", "8.31446261815324", "J K^-1 mol^-1"), wy = zy("molarPlanckConstant", "3.990312712893431e-10", "J s mol^-1"), vy = zy("molarVolume", "0.022413969545014137", "m^3 mol^-1"), Ny = Iy("sackurTetrode", -1.16487052358), Ey = zy("secondRadiation", "0.014387768775039337", "m K"), Ay = zy("stefanBoltzmann", "5.67037441918443e-8", "W m^-2 K^-4"), Sy = zy("wienDisplacement", "2.897771955e-3", "m K"), My = zy("molarMass", "0.99999999965e-3", "kg mol^-1"), Cy = zy("molarMassC12", "11.9999999958e-3", "kg mol^-1"), Ty = zy("gravity", "9.80665", "m s^-2"), By = zy("planckLength", "1.616255e-35", "m"), Fy = zy("planckMass", "2.176435e-8", "kg"), Dy = zy("planckTime", "5.391245e-44", "s"), Oy = zy("planckCharge", "1.87554603778e-18", "C"), _y = zy("planckTemperature", "1.416785e+32", "K");
    function zy(e3, t3, n2) {
      return de(e3, ["config", "Unit", "BigNumber"], (e4) => {
        let { config: r2, Unit: i2, BigNumber: o2 } = e4;
        const a2 = new i2("BigNumber" === r2.number ? new o2(t3) : parseFloat(t3), n2);
        return a2.fixPrefix = true, a2;
      });
    }
    function Iy(e3, t3) {
      return de(e3, ["config", "BigNumber"], (e4) => {
        let { config: n2, BigNumber: r2 } = e4;
        return "BigNumber" === n2.number ? new r2(t3) : t3;
      });
    }
    const qy = de("mapSlices", ["typed", "isInteger"], (e3) => {
      let { typed: t3, isInteger: n2 } = e3;
      const r2 = Io({ typed: t3, isInteger: n2 });
      return t3("mapSlices", { "...any": function(e4) {
        const t4 = e4[1];
        h(t4) ? e4[1] = t4 - 1 : g(t4) && (e4[1] = t4.minus(1));
        try {
          return r2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true, ...Io.meta }), ky = de("column", ["typed", "Index", "matrix", "range"], (e3) => {
      let { typed: t3, Index: n2, matrix: r2, range: i2 } = e3;
      const o2 = $s({ typed: t3, Index: n2, matrix: r2, range: i2 });
      return t3("column", { "...any": function(e4) {
        const t4 = e4.length - 1, n3 = e4[t4];
        h(n3) && (e4[t4] = n3 - 1);
        try {
          return o2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true });
    function Ry(e3, t3, n2) {
      const r2 = e3.filter(function(e4) {
        return re(e4) && !(e4.name in t3) && !n2.has(e4.name);
      })[0];
      if (!r2) throw new Error('No undefined variable found in inline expression "' + e3 + '"');
      const i2 = r2.name, o2 = /* @__PURE__ */ new Map(), a2 = new f(n2, o2, /* @__PURE__ */ new Set([i2])), s2 = e3.compile();
      return function(e4) {
        return o2.set(i2, e4), s2.evaluate(a2);
      };
    }
    const Py = de("transformCallback", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      return function(e4, r2) {
        return t3.isTypedFunction(e4) ? n2(e4, r2) : Uy(e4, e4.length, r2);
      };
      function n2(e4, r2) {
        const i2 = Object.fromEntries(Object.entries(e4.signatures).map((e5) => {
          let [i3, o2] = e5;
          const a2 = i3.split(",").length;
          return t3.isTypedFunction(o2) ? [i3, n2(o2, r2)] : [i3, Uy(o2, a2, r2)];
        }));
        return "string" == typeof e4.name ? t3(e4.name, i2) : t3(i2);
      }
    });
    function Uy(e3, t3, n2) {
      return t3 === n2 ? e3 : t3 === n2 + 1 ? function() {
        for (var t4 = arguments.length, r2 = new Array(t4), i2 = 0; i2 < t4; i2++) r2[i2] = arguments[i2];
        const o2 = r2.slice(0, n2), a2 = jy(r2[n2]);
        return e3(...o2, a2);
      } : t3 > n2 + 1 ? function() {
        for (var t4 = arguments.length, r2 = new Array(t4), i2 = 0; i2 < t4; i2++) r2[i2] = arguments[i2];
        const o2 = r2.slice(0, n2), a2 = jy(r2[n2]), s2 = r2.slice(n2 + 1);
        return e3(...o2, a2, ...s2);
      } : e3;
    }
    function jy(e3) {
      return e3.map((e4) => e4 + 1);
    }
    const Ly = de("filter", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      function n2(e4, n3, i2) {
        const o2 = Js({ typed: t3 }), a2 = Py({ typed: t3 });
        if (0 === e4.length) return o2();
        let s2 = e4[0];
        if (1 === e4.length) return o2(s2);
        const u2 = e4.length - 1;
        let c2 = e4[u2];
        return s2 && (s2 = r2(s2, i2)), c2 && (c2 = re(c2) || W(c2) ? r2(c2, i2) : Ry(c2, n3, i2)), o2(s2, a2(c2, u2));
      }
      function r2(e4, t4) {
        return e4.compile().evaluate(t4);
      }
      return n2.rawArgs = true, n2;
    }, { isTransformFunction: true }), $y = de("forEach", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = tu({ typed: t3 }), r2 = Py({ typed: t3 });
      function i2(e4, t4, i3) {
        if (0 === e4.length) return n2();
        let a2 = e4[0];
        if (1 === e4.length) return n2(a2);
        const s2 = e4.length - 1;
        let u2 = e4[s2];
        return a2 && (a2 = o2(a2, i3)), u2 && (u2 = re(u2) || W(u2) ? o2(u2, i3) : Ry(u2, t4, i3)), n2(a2, r2(u2, s2));
      }
      function o2(e4, t4) {
        return e4.compile().evaluate(t4);
      }
      return i2.rawArgs = true, i2;
    }, { isTransformFunction: true }), Hy = de("index", ["Index", "getMatrixDataType"], (e3) => {
      let { Index: t3, getMatrixDataType: n2 } = e3;
      return function() {
        const e4 = [];
        for (let t4 = 0, r3 = arguments.length; t4 < r3; t4++) {
          let r4 = arguments[t4];
          if (C(r4)) r4.start--, r4.end -= r4.step > 0 ? 0 : 2;
          else if (r4 && true === r4.isSet) r4 = r4.map(function(e5) {
            return e5 - 1;
          });
          else if (N(r4) || E(r4)) "boolean" !== n2(r4) && (r4 = r4.map(function(e5) {
            return e5 - 1;
          }));
          else if (h(r4) || y(r4)) r4--;
          else if (g(r4)) r4 = r4.toNumber() - 1;
          else if ("string" != typeof r4) throw new TypeError("Dimension must be an Array, Matrix, number, bigint, string, or Range");
          e4[t4] = r4;
        }
        const r2 = new t3();
        return t3.apply(r2, e4), r2;
      };
    }, { isTransformFunction: true }), Gy = de("map", ["typed"], (e3) => {
      let { typed: t3 } = e3;
      const n2 = lu({ typed: t3 }), r2 = Py({ typed: t3 });
      function i2(e4, t4, i3) {
        if (0 === e4.length) return n2();
        if (1 === e4.length) return n2(e4[0]);
        const o2 = e4.length - 1;
        let a2 = e4.slice(0, o2), s2 = e4[o2];
        return a2 = a2.map((e5) => u2(e5, i3)), s2 && (s2 = re(s2) || W(s2) ? u2(s2, i3) : Ry(s2, t4, i3)), n2(...a2, r2(s2, o2));
        function u2(e5, t5) {
          return e5.compile().evaluate(t5);
        }
      }
      return i2.rawArgs = true, i2;
    }, { isTransformFunction: true });
    function Zy(e3) {
      if (2 === e3.length && A(e3[0])) {
        const n2 = (e3 = e3.slice())[1];
        (h(t3 = n2) || g(t3)) && (e3[1] = function(e4) {
          return h(e4) ? e4 - 1 : g(e4) ? e4.minus(1) : e4;
        }(n2));
      }
      var t3;
      return e3;
    }
    const Vy = de("max", ["typed", "config", "numeric", "larger", "isNaN"], (e3) => {
      let { typed: t3, config: n2, numeric: r2, larger: i2, isNaN: o2 } = e3;
      const a2 = ql({ typed: t3, config: n2, numeric: r2, larger: i2, isNaN: o2 });
      return t3("max", { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return a2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), Wy = de("mean", ["typed", "add", "divide"], (e3) => {
      let { typed: t3, add: n2, divide: r2 } = e3;
      const i2 = Ud({ typed: t3, add: n2, divide: r2 });
      return t3("mean", { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return i2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), Yy = de("min", ["typed", "config", "numeric", "smaller", "isNaN"], (e3) => {
      let { typed: t3, config: n2, numeric: r2, smaller: i2, isNaN: o2 } = e3;
      const a2 = kl({ typed: t3, config: n2, numeric: r2, smaller: i2, isNaN: o2 });
      return t3("min", { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return a2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), Jy = de("range", ["typed", "config", "?matrix", "?bignumber", "equal", "smaller", "smallerEq", "larger", "largerEq", "add", "isZero", "isPositive"], (e3) => {
      let { typed: t3, config: n2, matrix: r2, bignumber: i2, equal: o2, smaller: a2, smallerEq: s2, larger: u2, largerEq: c2, add: l2, isZero: f2, isPositive: p2 } = e3;
      const m2 = yu({ typed: t3, config: n2, matrix: r2, bignumber: i2, equal: o2, smaller: a2, smallerEq: s2, larger: u2, largerEq: c2, add: l2, isZero: f2, isPositive: p2 });
      return t3("range", { "...any": function(e4) {
        return "boolean" != typeof e4[e4.length - 1] && e4.push(true), m2.apply(null, e4);
      } });
    }, { isTransformFunction: true }), Xy = de("row", ["typed", "Index", "matrix", "range"], (e3) => {
      let { typed: t3, Index: n2, matrix: r2, range: i2 } = e3;
      const o2 = Su({ typed: t3, Index: n2, matrix: r2, range: i2 });
      return t3("row", { "...any": function(e4) {
        const t4 = e4.length - 1, n3 = e4[t4];
        h(n3) && (e4[t4] = n3 - 1);
        try {
          return o2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), Qy = de("subset", ["typed", "matrix", "zeros", "add"], (e3) => {
      let { typed: t3, matrix: n2, zeros: r2, add: i2 } = e3;
      const o2 = Du({ typed: t3, matrix: n2, zeros: r2, add: i2 });
      return t3("subset", { "...any": function(e4) {
        try {
          return o2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), Ky = de("concat", ["typed", "matrix", "isInteger"], (e3) => {
      let { typed: t3, matrix: n2, isInteger: r2 } = e3;
      const i2 = js({ typed: t3, matrix: n2, isInteger: r2 });
      return t3("concat", { "...any": function(e4) {
        const t4 = e4.length - 1, n3 = e4[t4];
        h(n3) ? e4[t4] = n3 - 1 : g(n3) && (e4[t4] = n3.minus(1));
        try {
          return i2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), ex = "diff", tx = de(ex, ["typed", "matrix", "subtract", "number", "bignumber"], (e3) => {
      let { typed: t3, matrix: n2, subtract: r2, number: i2, bignumber: o2 } = e3;
      const a2 = pu({ typed: t3, matrix: n2, subtract: r2, number: i2, bignumber: o2 });
      return t3(ex, { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return a2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), nx = de("std", ["typed", "map", "sqrt", "variance"], (e3) => {
      let { typed: t3, map: n2, sqrt: r2, variance: i2 } = e3;
      const o2 = Yd({ typed: t3, map: n2, sqrt: r2, variance: i2 });
      return t3("std", { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return o2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), rx = de("sum", ["typed", "config", "add", "numeric"], (e3) => {
      let { typed: t3, config: n2, add: r2, numeric: i2 } = e3;
      const o2 = qd({ typed: t3, config: n2, add: r2, numeric: i2 });
      return t3("sum", { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return o2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), ix = de("quantileSeq", ["typed", "bignumber", "add", "subtract", "divide", "multiply", "partitionSelect", "compare", "isInteger", "smaller", "smallerEq", "larger", "mapSlices"], (e3) => {
      let { typed: t3, bignumber: n2, add: r2, subtract: i2, divide: o2, multiply: a2, partitionSelect: s2, compare: u2, isInteger: c2, smaller: l2, smallerEq: f2, larger: p2, mapSlices: m2 } = e3;
      const d2 = Wd({ typed: t3, bignumber: n2, add: r2, subtract: i2, divide: o2, multiply: a2, partitionSelect: s2, compare: u2, isInteger: c2, smaller: l2, smallerEq: f2, larger: p2, mapSlices: m2 });
      return t3("quantileSeq", { "Array | Matrix, number | BigNumber": d2, "Array | Matrix, number | BigNumber, number": (e4, t4, n3) => d2(e4, t4, h2(n3)), "Array | Matrix, number | BigNumber, boolean": d2, "Array | Matrix, number | BigNumber, boolean, number": (e4, t4, n3, r3) => d2(e4, t4, n3, h2(r3)), "Array | Matrix, Array | Matrix": d2, "Array | Matrix, Array | Matrix, number": (e4, t4, n3) => d2(e4, t4, h2(n3)), "Array | Matrix, Array | Matrix, boolean": d2, "Array | Matrix, Array | Matrix, boolean, number": (e4, t4, n3, r3) => d2(e4, t4, n3, h2(r3)) });
      function h2(e4) {
        return Zy([[], e4])[1];
      }
    }, { isTransformFunction: true }), ox = "cumsum", ax = de(ox, ["typed", "add", "unaryPlus"], (e3) => {
      let { typed: t3, add: n2, unaryPlus: r2 } = e3;
      const i2 = Rd({ typed: t3, add: n2, unaryPlus: r2 });
      return t3(ox, { "...any": function(e4) {
        if (2 === e4.length && A(e4[0])) {
          const t4 = e4[1];
          h(t4) ? e4[1] = t4 - 1 : g(t4) && (e4[1] = t4.minus(1));
        }
        try {
          return i2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), sx = "variance", ux = de(sx, ["typed", "add", "subtract", "multiply", "divide", "mapSlices", "isNaN"], (e3) => {
      let { typed: t3, add: n2, subtract: r2, multiply: i2, divide: o2, mapSlices: a2, isNaN: s2 } = e3;
      const u2 = Zd({ typed: t3, add: n2, subtract: r2, multiply: i2, divide: o2, mapSlices: a2, isNaN: s2 });
      return t3(sx, { "...any": function(e4) {
        e4 = Zy(e4);
        try {
          return u2.apply(null, e4);
        } catch (e5) {
          throw Lp(e5);
        }
      } });
    }, { isTransformFunction: true }), cx = "print", lx = de(cx, ["typed", "matrix", "zeros", "add"], (e3) => {
      let { typed: t3, matrix: n2, zeros: r2, add: i2 } = e3;
      const o2 = pc({ typed: t3, matrix: n2, zeros: r2, add: i2 });
      return t3(cx, { "string, Object | Array": function(e4, t4) {
        return o2(a2(e4), t4);
      }, "string, Object | Array, number | Object": function(e4, t4, n3) {
        return o2(a2(e4), t4, n3);
      } });
      function a2(e4) {
        return e4.replace(lc, (e5) => "$" + e5.slice(1).split(".").map(function(e6) {
          return !isNaN(e6) && e6.length > 0 ? parseInt(e6) - 1 : e6;
        }).join("."));
      }
    }, { isTransformFunction: true }), fx = de("and", ["typed", "matrix", "zeros", "add", "equalScalar", "not", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, not: o2, concat: a2 } = e3;
      const s2 = el({ typed: t3, matrix: n2, equalScalar: r2, zeros: i2, not: o2, concat: a2 });
      function u2(e4, t4, n3) {
        const r3 = e4[0].compile().evaluate(n3);
        if (!A(r3) && !s2(r3, true)) return false;
        const i3 = e4[1].compile().evaluate(n3);
        return s2(r3, i3);
      }
      return u2.rawArgs = true, u2;
    }, { isTransformFunction: true }), px = de("or", ["typed", "matrix", "equalScalar", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 } = e3;
      const a2 = Rs({ typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 });
      function s2(e4, t4, n3) {
        const r3 = e4[0].compile().evaluate(n3);
        if (!A(r3) && a2(r3, false)) return true;
        const i3 = e4[1].compile().evaluate(n3);
        return a2(r3, i3);
      }
      return s2.rawArgs = true, s2;
    }, { isTransformFunction: true }), mx = de("nullish", ["typed", "matrix", "size", "flatten", "deepEqual"], (e3) => {
      let { typed: t3, matrix: n2, size: r2, flatten: i2, deepEqual: o2 } = e3;
      const a2 = ks({ typed: t3, matrix: n2, size: r2, flatten: i2, deepEqual: o2 });
      function s2(e4, t4, n3) {
        const r3 = e4[0].compile().evaluate(n3);
        if (!A(r3) && null != r3 && void 0 !== r3) return r3;
        const i3 = e4[1].compile().evaluate(n3);
        return a2(r3, i3);
      }
      return s2.rawArgs = true, s2;
    }, { isTransformFunction: true }), dx = de("bitAnd", ["typed", "matrix", "zeros", "add", "equalScalar", "not", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, zeros: i2, not: o2, concat: a2 } = e3;
      const s2 = ys({ typed: t3, matrix: n2, equalScalar: r2, zeros: i2, not: o2, concat: a2 });
      function u2(e4, t4, n3) {
        const r3 = e4[0].compile().evaluate(n3);
        if (!A(r3)) {
          if (isNaN(r3)) return NaN;
          if (0 === r3 || false === r3) return 0;
        }
        const i3 = e4[1].compile().evaluate(n3);
        return s2(r3, i3);
      }
      return u2.rawArgs = true, u2;
    }, { isTransformFunction: true }), hx = de("bitOr", ["typed", "matrix", "equalScalar", "DenseMatrix", "concat"], (e3) => {
      let { typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 } = e3;
      const a2 = vs({ typed: t3, matrix: n2, equalScalar: r2, DenseMatrix: i2, concat: o2 });
      function s2(e4, t4, n3) {
        const r3 = e4[0].compile().evaluate(n3);
        if (!A(r3)) {
          if (isNaN(r3)) return NaN;
          if (-1 === r3) return -1;
          if (true === r3) return 1;
        }
        const i3 = e4[1].compile().evaluate(n3);
        return a2(r3, i3);
      }
      return s2.rawArgs = true, s2;
    }, { isTransformFunction: true }), gx = de("num", ["typed", "fraction"], (e3) => {
      let { typed: t3, fraction: n2 } = e3;
      return t3("num", { Fraction: (e4) => e4.s * e4.n, BigNumber: (e4) => {
        const t4 = n2(e4);
        return t4.s * t4.n;
      }, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    }), yx = de("den", ["typed", "fraction"], (e3) => {
      let { typed: t3, fraction: n2 } = e3;
      return t3("den", { Fraction: (e4) => e4.d, BigNumber: (e4) => n2(e4).d, "Array | Matrix": t3.referToSelf((e4) => (t4) => ui(t4, e4)) });
    });
    var xx = n(504);
    const bx = { relTol: 1e-12, absTol: 1e-15, matrix: "Matrix", number: "number", numberFallback: "number", precision: 64, predictable: false, randomSeed: null, legacySubset: false }, wx = ["Matrix", "Array"], vx = ["number", "BigNumber", "bigint", "Fraction"];
    function Nx(e3, t3) {
      function n2(r2) {
        if (r2) {
          if (void 0 !== r2.epsilon) {
            console.warn('Warning: The configuration option "epsilon" is deprecated. Use "relTol" and "absTol" instead.');
            const e4 = ae(r2);
            return e4.relTol = r2.epsilon, e4.absTol = 1e-3 * r2.epsilon, delete e4.epsilon, n2(e4);
          }
          true === r2.legacySubset && console.warn('Warning: The configuration option "legacySubset" is for compatibility only and might be deprecated in the future.');
          const i2 = ae(e3);
          Ex(r2, "matrix", wx), Ex(r2, "number", vx), ue(e3, r2);
          const o2 = ae(e3), a2 = ae(r2);
          return t3("config", o2, i2, a2), o2;
        }
        return ae(e3);
      }
      return n2.MATRIX_OPTIONS = wx, n2.NUMBER_OPTIONS = vx, Object.keys(bx).forEach((t4) => {
        Object.defineProperty(n2, t4, { get: () => e3[t4], enumerable: true, configurable: true });
      }), n2;
    }
    function Ex(e3, t3, n2) {
      void 0 === e3[t3] || n2.includes(e3[t3]) || console.warn('Warning: Unknown value "' + e3[t3] + '" for configuration option "' + t3 + '". Available options: ' + n2.map((e4) => JSON.stringify(e4)).join(", ") + ".");
    }
    const Ax = function e3(n2, r2) {
      const i2 = sr({}, bx, r2);
      if ("function" != typeof Object.create) throw new Error("ES5 not supported by this JavaScript engine. Please load the es5-shim and es5-sham library for compatibility.");
      const o2 = function(e4) {
        const t3 = new xx();
        return e4.on = t3.on.bind(t3), e4.off = t3.off.bind(t3), e4.once = t3.once.bind(t3), e4.emit = t3.emit.bind(t3), e4;
      }({ isNumber: h, isComplex: x, isBigNumber: g, isBigInt: y, isFraction: b, isUnit: w, isString: v, isArray: N, isMatrix: E, isCollection: A, isDenseMatrix: S, isSparseMatrix: M, isRange: C, isIndex: T, isBoolean: B, isResultSet: F, isHelp: D, isFunction: O, isDate: _, isRegExp: z, isObject: I, isMap: q, isPartitionedMap: k, isObjectWrappingMap: R, isNull: P, isUndefined: U, isAccessorNode: j, isArrayNode: L, isAssignmentNode: $, isBlockNode: H, isConditionalNode: G, isConstantNode: Z, isFunctionAssignmentNode: W, isFunctionNode: Y, isIndexNode: J, isNode: X, isObjectNode: Q, isOperatorNode: K, isParenthesisNode: ee, isRangeNode: te, isRelationalNode: ne, isSymbolNode: re, isChain: ie });
      o2.config = Nx(i2, o2.emit), o2.expression = { transform: {}, mathWithTransform: { config: o2.config } };
      const a2 = {};
      function s2() {
        for (var e4 = arguments.length, t3 = new Array(e4), n3 = 0; n3 < e4; n3++) t3[n3] = arguments[n3];
        return o2.typed.apply(o2.typed, t3);
      }
      s2.isTypedFunction = t2.isTypedFunction;
      const u2 = /* @__PURE__ */ function(e4, t3, n3, r3) {
        function i3(t4, i4, a4) {
          var s4, u4;
          if (a4.wrap && "function" == typeof i4 && (i4 = function(e5) {
            const t5 = function() {
              const t6 = [];
              for (let e6 = 0, n4 = arguments.length; e6 < n4; e6++) {
                const n5 = arguments[e6];
                t6[e6] = n5 && n5.valueOf();
              }
              return e5.apply(n3, t6);
            };
            return e5.transform && (t5.transform = e5.transform), t5;
          }(i4)), "function" == typeof (u4 = i4) && "string" == typeof u4.signature && (i4 = e4(t4, { [i4.signature]: i4 })), e4.isTypedFunction(n3[t4]) && e4.isTypedFunction(i4)) return i4 = a4.override ? e4(t4, i4.signatures) : e4(n3[t4], i4), n3[t4] = i4, delete r3[t4], o3(t4, i4), void n3.emit("import", t4, function() {
            return i4;
          });
          const c3 = void 0 !== n3[t4], l3 = null === (s4 = n3.Unit) || void 0 === s4 ? void 0 : s4.isValuelessUnit(t4);
          if (!c3 && !l3 || a4.override) return n3[t4] = i4, delete r3[t4], o3(t4, i4), void n3.emit("import", t4, function() {
            return i4;
          });
          if (!a4.silent) throw new Error('Cannot import "' + t4 + '": already exists');
        }
        function o3(e5, t4) {
          t4 && "function" == typeof t4.transform ? (n3.expression.transform[e5] = t4.transform, c2(e5) && (n3.expression.mathWithTransform[e5] = t4.transform)) : (delete n3.expression.transform[e5], c2(e5) && (n3.expression.mathWithTransform[e5] = t4));
        }
        function a3(e5) {
          delete n3.expression.transform[e5], c2(e5) ? n3.expression.mathWithTransform[e5] = n3[e5] : delete n3.expression.mathWithTransform[e5];
        }
        function s3(t4, i4) {
          var o4, s4;
          let u4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t4.fn;
          if (u4.includes(".")) throw new Error("Factory name should not contain a nested path. Name: " + JSON.stringify(u4));
          const c3 = l2(t4) ? n3.expression.transform : n3, p2 = u4 in n3.expression.transform, m2 = me(c3, u4) ? c3[u4] : void 0, d2 = function() {
            const r4 = {};
            t4.dependencies.map(ge).forEach((e5) => {
              if (e5.includes(".")) throw new Error("Factory dependency should not contain a nested path. Name: " + JSON.stringify(e5));
              "math" === e5 ? r4.math = n3 : "mathWithTransform" === e5 ? r4.mathWithTransform = n3.expression.mathWithTransform : "classes" === e5 ? r4.classes = n3 : r4[e5] = n3[e5];
            });
            const o5 = t4(r4);
            if (o5 && "function" == typeof o5.transform) throw new Error('Transforms cannot be attached to factory functions. Please create a separate function for it with export const path = "expression.transform"');
            if (void 0 === m2 || i4.override) return o5;
            if (e4.isTypedFunction(m2) && e4.isTypedFunction(o5)) return e4(m2, o5);
            if (i4.silent) return m2;
            throw new Error('Cannot import "' + u4 + '": already exists');
          }, h2 = null !== (o4 = null === (s4 = t4.meta) || void 0 === s4 ? void 0 : s4.formerly) && void 0 !== o4 ? o4 : "", g2 = l2(t4) || function(e5) {
            return !(e5.fn.includes(".") || me(f2, e5.fn) || e5.meta && e5.meta.isClass);
          }(t4), y2 = n3.expression.mathWithTransform;
          t4.meta && false === t4.meta.lazy ? (c3[u4] = d2(), h2 && (c3[h2] = c3[u4]), m2 && p2 ? (a3(u4), h2 && a3(h2)) : g2 && (pe(y2, u4, () => c3[u4]), h2 && pe(y2, h2, () => c3[u4]))) : (pe(c3, u4, d2), h2 && pe(c3, h2, d2), m2 && p2 ? (a3(u4), h2 && a3(h2)) : g2 && (pe(y2, u4, () => c3[u4]), h2 && pe(y2, h2, () => c3[u4]))), r3[u4] = t4, n3.emit("import", u4, d2);
        }
        function u3(e5) {
          return "function" == typeof e5 || "number" == typeof e5 || "string" == typeof e5 || "boolean" == typeof e5 || null === e5 || w(e5) || x(e5) || g(e5) || b(e5) || E(e5) || Array.isArray(e5);
        }
        function c2(e5) {
          return !me(f2, e5);
        }
        function l2(e5) {
          return void 0 !== e5 && void 0 !== e5.meta && true === e5.meta.isTransformFunction || false;
        }
        const f2 = { expression: true, type: true, docs: true, error: true, json: true, chain: true };
        return function(e5, t4) {
          const n4 = arguments.length;
          if (1 !== n4 && 2 !== n4) throw new va("import", n4, 1, 2);
          t4 || (t4 = {});
          const r4 = {};
          !function e6(n5, r5, i4) {
            if (Array.isArray(r5)) r5.forEach((t5) => e6(n5, t5));
            else if (I(r5) || "object" == typeof (o4 = r5) && "Module" === o4[Symbol.toStringTag]) for (const t5 in r5) me(r5, t5) && e6(n5, r5[t5], t5);
            else if (he(r5) || void 0 !== i4) {
              const e7 = he(r5) ? l2(r5) ? r5.fn + ".transform" : r5.fn : i4;
              if (me(n5, e7) && n5[e7] !== r5 && !t4.silent) throw new Error('Cannot import "' + e7 + '" twice');
              n5[e7] = r5;
            } else if (!t4.silent) throw new TypeError("Factory, Object, or Array expected");
            var o4;
          }(r4, e5);
          for (const e6 in r4) if (me(r4, e6)) {
            const n5 = r4[e6];
            if (he(n5)) s3(n5, t4);
            else if (u3(n5)) i3(e6, n5, t4);
            else if (!t4.silent) throw new TypeError("Factory, Object, or Array expected");
          }
        };
      }(s2, 0, o2, a2);
      return o2.import = u2, o2.on("config", () => {
        Object.values(a2).forEach((e4) => {
          e4 && e4.meta && e4.meta.recreateOnConfigChange && u2(e4, { override: true });
        });
      }), o2.create = e3.bind(null, n2), o2.factory = de, o2.import(Object.values(le(n2))), o2.ArgumentsError = va, o2.DimensionError = xr, o2.IndexError = br, o2;
    }(e2);
  })(), r.default;
})());
