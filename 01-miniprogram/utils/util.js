function formatTime(date) {
  var year = date.getFullYear()
  var month = date.getMonth() + 1
  var day = date.getDate()

  var hour = date.getHours()
  var minute = date.getMinutes()
  var second = date.getSeconds()

  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

function formatNumber(n) {
  n = n.toString()
  return n[1] ? n : '0' + n
}

function sha256(input) {
  const value = utf8Encode(input || '')
  const chrsz = 8
  const hexcase = 0

  function safeAdd(x, y) {
    const low = (x & 0xffff) + (y & 0xffff)
    const high = (x >> 16) + (y >> 16) + (low >> 16)
    return (high << 16) | (low & 0xffff)
  }

  function rotateRight(x, n) {
    return (x >>> n) | (x << (32 - n))
  }

  function shiftRight(x, n) {
    return x >>> n
  }

  function choice(x, y, z) {
    return (x & y) ^ (~x & z)
  }

  function majority(x, y, z) {
    return (x & y) ^ (x & z) ^ (y & z)
  }

  function sigma0256(x) {
    return rotateRight(x, 2) ^ rotateRight(x, 13) ^ rotateRight(x, 22)
  }

  function sigma1256(x) {
    return rotateRight(x, 6) ^ rotateRight(x, 11) ^ rotateRight(x, 25)
  }

  function gamma0256(x) {
    return rotateRight(x, 7) ^ rotateRight(x, 18) ^ shiftRight(x, 3)
  }

  function gamma1256(x) {
    return rotateRight(x, 17) ^ rotateRight(x, 19) ^ shiftRight(x, 10)
  }

  function str2binb(str) {
    const bin = []
    const mask = (1 << chrsz) - 1

    for (let i = 0; i < str.length * chrsz; i += chrsz) {
      bin[i >> 5] |= (str.charCodeAt(i / chrsz) & mask) << (24 - i % 32)
    }

    return bin
  }

  function binb2hex(binarray) {
    const hexTable = hexcase ? '0123456789ABCDEF' : '0123456789abcdef'
    let output = ''

    for (let i = 0; i < binarray.length * 4; i++) {
      output += hexTable.charAt((binarray[i >> 2] >> ((3 - i % 4) * 8 + 4)) & 0x0f)
      output += hexTable.charAt((binarray[i >> 2] >> ((3 - i % 4) * 8)) & 0x0f)
    }

    return output
  }

  function coreSha256(message, length) {
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ]
    const hash = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]
    const words = new Array(64)

    message[length >> 5] |= 0x80 << (24 - length % 32)
    message[((length + 64 >> 9) << 4) + 15] = length

    for (let i = 0; i < message.length; i += 16) {
      let a = hash[0]
      let b = hash[1]
      let c = hash[2]
      let d = hash[3]
      let e = hash[4]
      let f = hash[5]
      let g = hash[6]
      let h = hash[7]

      for (let j = 0; j < 64; j++) {
        if (j < 16) {
          words[j] = message[j + i] | 0
        } else {
          words[j] = safeAdd(safeAdd(safeAdd(gamma1256(words[j - 2]), words[j - 7]), gamma0256(words[j - 15])), words[j - 16])
        }

        const t1 = safeAdd(safeAdd(safeAdd(safeAdd(h, sigma1256(e)), choice(e, f, g)), k[j]), words[j])
        const t2 = safeAdd(sigma0256(a), majority(a, b, c))

        h = g
        g = f
        f = e
        e = safeAdd(d, t1)
        d = c
        c = b
        b = a
        a = safeAdd(t1, t2)
      }

      hash[0] = safeAdd(a, hash[0])
      hash[1] = safeAdd(b, hash[1])
      hash[2] = safeAdd(c, hash[2])
      hash[3] = safeAdd(d, hash[3])
      hash[4] = safeAdd(e, hash[4])
      hash[5] = safeAdd(f, hash[5])
      hash[6] = safeAdd(g, hash[6])
      hash[7] = safeAdd(h, hash[7])
    }

    return hash
  }

  return binb2hex(coreSha256(str2binb(value), value.length * chrsz))
}

function utf8Encode(string) {
  string = (string || '').replace(/\r\n/g, '\n')
  let utfText = ''

  for (let index = 0; index < string.length; index++) {
    const code = string.charCodeAt(index)

    if (code < 128) {
      utfText += String.fromCharCode(code)
    } else if (code < 2048) {
      utfText += String.fromCharCode((code >> 6) | 192)
      utfText += String.fromCharCode((code & 63) | 128)
    } else {
      utfText += String.fromCharCode((code >> 12) | 224)
      utfText += String.fromCharCode(((code >> 6) & 63) | 128)
      utfText += String.fromCharCode((code & 63) | 128)
    }
  }

  return utfText
}

module.exports = {
  formatTime: formatTime,
  sha256: sha256
}