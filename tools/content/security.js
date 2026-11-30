/**
 * Content pack: security & encoding tools.
 * These pages must be precise about what is and is not a security guarantee -  * hashing is not encryption, Base64 is not encoding for secrecy, and a JWT
 * decoder does not verify anything.
 */

const related = {
  pw:     { href: '../security/password-generator.html', icon: '🔑', title: 'Password Generator', color: '' },
  pws:    { href: '../security/password-strength.html', icon: '🛡️', title: 'Password Strength', color: 'blue' },
  hash:   { href: '../security/hash-generator.html', icon: '#️⃣', title: 'Hash Generator', color: 'purple' },
  b64:    { href: '../security/base64.html', icon: '🔤', title: 'Base64', color: 'orange' },
  jwt:    { href: '../security/jwt-decoder.html', icon: '🎫', title: 'JWT Decoder', color: 'pink' },
  uuid:   { href: '../security/uuid-generator.html', icon: '🆔', title: 'UUID', color: '' },
  pin:    { href: '../security/pin-generator.html', icon: '🔢', title: 'PIN Generator', color: 'blue' },
  str:    { href: '../security/random-string.html', icon: '🎰', title: 'Random String', color: 'purple' },
  url:    { href: '../developer/url-encode-decode.html', icon: '🔗', title: 'URL Encode', color: 'orange' },
  json:   { href: '../developer/json-formatter.html', icon: '{}', title: 'JSON Formatter', color: '' },
  img64:  { href: '../developer/image-base64.html', icon: '🖼️', title: 'Image to Base64', color: 'pink' },
  rand:   { href: '../math/random-number.html', icon: '🎲', title: 'Random Number', color: '' },
};
const R = (...k) => k.map((x) => related[x]);

const LOCAL = '<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser\'s network tab and watching it stay empty while you work.';

module.exports = {
  categoryId: 'security',
  categoryName: 'Security Tools',
  appCategory: 'SecurityApplication',

  pages: [

    /* ================================================== PASSWORD GEN ===== */
    {
      file: 'security/password-generator.html',
      name: 'Password Generator',
      title: 'Password Generator - Strong Random Passwords | CalcHub',
      ogTitle: 'Password Generator - Strong Random Passwords',
      description: 'Free strong password generator using your browser\'s secure random source. Set length and character types; nothing is sent to any server.',
      keywords: 'password generator, strong password, random password generator, secure password, password creator, passphrase generator',
      features: 'Cryptographically secure randomness, adjustable length and character sets, browser-only',
      howto: [
        { name: 'Choose a length', text: 'Longer is stronger; 16 characters or more is a good default.' },
        { name: 'Select character types', text: 'Enable uppercase, lowercase, numbers and symbols.' },
        { name: 'Generate and copy', text: 'A new password is created instantly and can be copied with one click.' },
      ],
      body: [
        { h2: 'What makes a password strong', id: 'what' },
        { lead: 'A strong password is one that cannot be guessed, and guessing is a numbers game. Strength comes from two things only: how many characters there are, and how unpredictable each one is. Everything else - substituting 3 for E, adding an exclamation mark at the end - is decoration that attackers accounted for decades ago.' },
        { p: 'This generator uses your browser\'s cryptographically secure random number source, the same class of generator used for encryption keys. The result is genuinely unpredictable rather than merely random-looking.' },

        { takeaways: [
          'Length matters more than complexity - every extra character multiplies the search space.',
          'Uniqueness matters most of all: never reuse a password across sites.',
          'Use a password manager; nobody can remember dozens of strong unique passwords.',
          'Turn on two-factor authentication wherever it is offered.',
          'Forced periodic password changes are no longer recommended practice.',
        ] },

        { h2: 'Password entropy explained', id: 'entropy' },
        { p: 'Entropy measures unpredictability in bits. Each bit doubles the number of possibilities an attacker must work through.' },
        { formula: 'Entropy (bits) = length × log₂(character set size)' },
        { table: {
          head: ['Character set', 'Size', 'Bits per character', '16-character total'],
          num: [1, 2, 3],
          rows: [
            ['Digits only', '10', '3.32', '53 bits'],
            ['Lowercase only', '26', '4.70', '75 bits'],
            ['Upper + lower', '52', '5.70', '91 bits'],
            ['Upper + lower + digits', '62', '5.95', '95 bits'],
            ['All including symbols', '94', '6.55', '105 bits'],
          ],
          note: 'Anything above about 75 bits is beyond brute-force reach with current technology. Above 100 bits is comfortably future-proof.',
        } },
        { callout: '<strong>Length beats complexity.</strong> A 20-character lowercase-only password has about 94 bits of entropy. A 10-character password using every symbol on the keyboard has about 66. The simpler, longer one is roughly 400 million times harder to crack - and considerably easier to type.' },

        { h2: 'How long does cracking actually take?', id: 'cracking' },
        { p: 'Assuming an offline attack against a properly hashed password at around 100 billion guesses per second:' },
        { table: {
          head: ['Password', 'Entropy', 'Average time to crack'],
          rows: [
            ['password123', 'Effectively 0', 'Instant - it is in every wordlist'],
            ['Tr0ub4dor&3', '~28 bits', 'Seconds'],
            ['8 random chars, full set', '~52 bits', 'Hours'],
            ['12 random chars, full set', '~79 bits', 'Centuries'],
            ['16 random chars, full set', '~105 bits', 'Longer than the universe has existed'],
            ['4 random dictionary words', '~52 bits', 'Hours to days'],
            ['6 random dictionary words', '~78 bits', 'Centuries'],
          ],
          note: 'These assume the attacker has stolen a password database and is attacking it offline. Against a live login form with rate limiting, even weak passwords take far longer - but you should assume the database will eventually leak.',
        } },
        { callout: '<strong>Why "Tr0ub4dor&3" is weak.</strong> Character substitution is the first thing every cracking tool tries. Replacing o with 0 and a with 4 adds almost nothing to the search space, because the attacker\'s software applies those same substitutions to every dictionary word automatically.', warn: true },

        { h2: 'Passphrases', id: 'passphrases' },
        { p: 'A passphrase is several random words strung together - the approach popularised by the XKCD "correct horse battery staple" comic. The critical word is <em>random</em>: words picked by a person are not random, because human word choice is highly predictable.' },
        { ul: [
          '<strong>Four random words</strong> from a 7,776-word list gives about 52 bits.',
          '<strong>Five words</strong> gives about 65 bits.',
          '<strong>Six words</strong> gives about 78 bits - appropriate for a master password.',
          '<strong>Seven words</strong> gives about 90 bits, which is genuinely excessive for most uses.',
        ] },
        { p: 'Passphrases are far easier to type on a phone or a TV remote, which makes them the right choice for a password manager master password or a device unlock code.' },

        { h2: 'Rules worth following', id: 'rules' },
        { ol: [
          '<strong>Use a different password everywhere.</strong> This is the single most important rule. One breach then compromises one account rather than all of them.',
          '<strong>Use a password manager.</strong> It is the only practical way to have unique strong passwords for hundreds of accounts.',
          '<strong>Make the master password a long passphrase</strong> - six random words, memorised, written nowhere.',
          '<strong>Enable two-factor authentication,</strong> preferably with an authenticator app or a hardware key rather than SMS.',
          '<strong>Change a password only when there is a reason</strong> - a breach, a suspicion, a shared device. Routine expiry just produces predictable variations.',
          '<strong>Never enter passwords on a link from an email.</strong> Navigate to the site yourself.',
        ] },
        { callout: '<strong>Forced password expiry is obsolete advice.</strong> NIST and the UK NCSC both now recommend against routine forced changes, because in practice people respond by making minimal predictable edits - Password1 becomes Password2. Change on evidence of compromise, not on a calendar.' },

        { h2: 'Storing passwords in an application', id: 'developers' },
        { p: 'If you are building something that stores passwords:' },
        { ul: [
          '<strong>Never store them in plain text,</strong> and never store them reversibly encrypted.',
          '<strong>Use a purpose-built password hash</strong> - Argon2id, scrypt or bcrypt. These are deliberately slow and memory-hard.',
          '<strong>Never use MD5, SHA-1 or plain SHA-256</strong> for passwords. They are designed to be fast, which is exactly wrong here.',
          '<strong>Salt every password uniquely.</strong> Modern password hashing functions do this for you.',
          '<strong>Enforce a minimum length, not composition rules.</strong> Requiring a symbol produces "Password1!" across your entire user base.',
          '<strong>Check against known breached password lists</strong> rather than inventing arbitrary rules.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How long should a password be?', a: 'At least 16 characters for important accounts, and 12 as an absolute minimum elsewhere. Length contributes more to strength than complexity - a 20-character lowercase password is far stronger than a 10-character one using every symbol available.' },
        { q: 'Are the generated passwords really random?', a: 'Yes. This generator uses the browser\'s cryptographically secure random source, the same class of generator used for encryption keys, rather than the ordinary pseudo-random function. The output is genuinely unpredictable.' },
        { q: 'Is my generated password sent anywhere?', a: 'No. Generation happens entirely in your browser and nothing is transmitted, logged or stored. You can confirm this by opening your browser\'s network tab and watching it stay empty while you generate passwords.' },
        { q: 'What is password entropy?', a: 'A measure of unpredictability in bits, calculated as length multiplied by the base-two logarithm of the character set size. Each additional bit doubles the work an attacker must do. Above roughly 75 bits a password is beyond practical brute-force reach.' },
        { q: 'Are passphrases better than random passwords?', a: 'They offer comparable security at a given entropy level and are much easier to type and remember, which makes them ideal for a password manager master password. The words must be chosen randomly, though - words you pick yourself are highly predictable.' },
        { q: 'Should I change my passwords regularly?', a: 'No, not on a schedule. Both NIST and the UK NCSC now advise against routine forced expiry, because people respond by making minimal predictable changes. Change a password when there is evidence of compromise or you suspect exposure.' },
        { q: 'Why is a password like Tr0ub4dor&3 considered weak?', a: 'Because character substitution is the first transformation every cracking tool applies. Replacing o with 0 and a with 4 barely expands the search space, since the attacker\'s software tries those substitutions against every dictionary word automatically.' },
        { q: 'Is it safe to use a password manager?', a: 'Yes, and it is far safer than the alternative. Reusing passwords across sites is the single largest cause of account compromise, and no one can remember hundreds of unique strong passwords. Protect the manager with a long passphrase and two-factor authentication.' },
        { q: 'What should I do if a site limits my password length?', a: 'Use the maximum they allow and make sure it is unique to that site, then enable two-factor authentication if available. A low maximum length often indicates the site is storing passwords badly, so assume that account could be compromised and never reuse the password elsewhere.' },
      ],
      related: R('pws', 'pin', 'str', 'uuid', 'hash', 'jwt', 'b64', 'rand'),
    },

    /* ================================================== PW STRENGTH ====== */
    {
      file: 'security/password-strength.html',
      name: 'Password Strength Checker',
      title: 'Password Strength Checker - Entropy &amp; Crack Time | CalcHub',
      ogTitle: 'Password Strength Checker - Entropy &amp; Crack Time',
      description: 'Free password strength checker. See entropy in bits, estimated crack time and specific weaknesses - analysed entirely in your browser.',
      keywords: 'password strength checker, password entropy, crack time estimate, how strong is my password, password tester',
      features: 'Entropy calculation, crack time estimates, weakness detection, browser-only analysis',
      howto: [
        { name: 'Type a password', text: 'Enter the password you want to assess.' },
        { name: 'Read the analysis', text: 'Entropy, estimated crack time and specific weaknesses appear as you type.' },
      ],
      body: [
        { h2: 'How password strength is measured', id: 'what' },
        { lead: 'Password strength is measured in entropy - bits of unpredictability. A password with 60 bits of entropy has roughly 2⁶⁰ possible values, and an attacker has to work through them. Each additional bit doubles that work.' },
        { p: 'This checker calculates entropy from the character set and length, then estimates how long a well-resourced offline attack would take. It also flags specific structural weaknesses that raw entropy misses.' },
        { callout: LOCAL },

        { takeaways: [
          'Entropy = length × log₂(character set size).',
          'Below 50 bits is weak; 75+ is strong; 100+ is future-proof.',
          'Entropy assumes randomness - a dictionary word scores far worse than its length suggests.',
          'Crack time depends entirely on how the site stored your password.',
          'Uniqueness matters more than strength: a strong reused password is still dangerous.',
        ] },

        { h2: 'Strength bands', id: 'bands' },
        { table: {
          head: ['Entropy', 'Rating', 'Offline crack time', 'Suitable for'],
          rows: [
            ['Under 28 bits', 'Very weak', 'Instant', 'Nothing'],
            ['28-35 bits', 'Weak', 'Seconds to minutes', 'Nothing important'],
            ['36-59 bits', 'Moderate', 'Hours to months', 'Low-value throwaway accounts'],
            ['60-79 bits', 'Strong', 'Years to centuries', 'Most accounts'],
            ['80-99 bits', 'Very strong', 'Far beyond practical', 'Financial and email accounts'],
            ['100+ bits', 'Excessive', 'Cryptographically infeasible', 'Master passwords, encryption keys'],
          ],
          note: 'Crack times assume an offline attack at around 100 billion guesses per second against a fast hash. Against properly configured Argon2 or bcrypt, the same attack is millions of times slower.',
        } },

        { h2: 'What entropy does not capture', id: 'limitations' },
        { p: 'The entropy formula assumes every character was chosen at random. Human-chosen passwords are not random, so the calculated figure is an <em>upper bound</em> that real passwords rarely reach.' },
        { table: {
          head: ['Password', 'Calculated entropy', 'Real-world strength', 'Why'],
          rows: [
            ['Password1!', '~59 bits', 'Essentially zero', 'In every cracking wordlist'],
            ['Summer2026', '~52 bits', 'Very low', 'Predictable season-year pattern'],
            ['qwertyuiop', '~47 bits', 'Zero', 'Keyboard walk'],
            ['MyNameIsJohn', '~68 bits', 'Low', 'Grammatical English phrase'],
            ['aaaaaaaaaaaa', '~56 bits', 'Zero', 'Single repeated character'],
            ['x7#kPz$9Lq@2', '~79 bits', '~79 bits', 'Genuinely random'],
          ],
          note: 'Only the last row lives up to its calculated entropy. Any structure a human imposed is structure an attacker can exploit.',
        } },
        { callout: '<strong>Attackers do not brute-force in alphabetical order.</strong> Modern cracking tools work through leaked password lists first, then dictionary words, then common substitutions and patterns, then keyboard walks - and only then resort to true brute force. A password that fits any known pattern falls in the first few seconds regardless of its character count.', warn: true },

        { h2: 'Common patterns that get caught immediately', id: 'patterns' },
        { ul: [
          '<strong>Dictionary words,</strong> in any language, with or without substitutions.',
          '<strong>Names</strong> - yours, your family\'s, your pet\'s, your employer\'s.',
          '<strong>Dates</strong> - birthdays, anniversaries, years appended to anything.',
          '<strong>Keyboard patterns</strong> - qwerty, asdf, 1qaz2wsx and every variation.',
          '<strong>Sequences</strong> - 123456, abcdef, and reversals of both.',
          '<strong>Repetition</strong> - aaaa, abcabc, or doubling a short password.',
          '<strong>Leetspeak substitution</strong> - a to 4, e to 3, o to 0, i to 1, s to $.',
          '<strong>A capital at the start and a symbol at the end,</strong> which is what composition rules produce.',
        ] },

        { h2: 'Why the site\'s storage matters more than your password', id: 'hashing' },
        { p: 'The same password can be trivial or impossible to crack depending entirely on how the site stored it.' },
        { table: {
          head: ['Storage method', 'Guesses per second', 'Time to crack a 60-bit password'],
          rows: [
            ['Plain text', 'N/A', 'No cracking needed at all'],
            ['MD5', '~100 billion', 'Around 4 months'],
            ['SHA-256', '~10 billion', 'Around 3.7 years'],
            ['bcrypt (cost 12)', '~20 thousand', 'Around 1.8 million years'],
            ['Argon2id (tuned)', '~2 thousand', 'Effectively never'],
          ],
          note: 'Figures are order-of-magnitude illustrations using high-end GPU hardware. The point is the scale of the difference, not the precise numbers.',
        } },
        { p: 'You cannot control how a site stores your password, which is precisely why unique passwords matter. When a badly-secured site leaks, a unique password limits the damage to that one account.' },

        { h2: 'Improving a weak password', id: 'improving' },
        { ol: [
          '<strong>Make it longer</strong> before making it more complex. Every character multiplies the search space.',
          '<strong>Remove the meaning.</strong> If any part is a word, name or date, an attacker gets it cheaply.',
          '<strong>Use a generator</strong> rather than inventing one. Human-chosen randomness is consistently poor.',
          '<strong>Make it unique</strong> to this one account.',
          '<strong>Enable two-factor authentication,</strong> which protects you even if the password leaks.',
          '<strong>Check whether it has already appeared in a breach</strong> using a reputable breach notification service.',
        ] },
      ],
      faq: [
        { q: 'How is password strength calculated?', a: 'By entropy: length multiplied by the base-two logarithm of the character set size. A 12-character password using the full 94-character keyboard set gives about 79 bits. Each bit doubles the number of possibilities an attacker must work through.' },
        { q: 'What is a good entropy score?', a: 'Above 60 bits is strong enough for most accounts, above 80 for financial and email accounts, and above 100 for master passwords and encryption keys. Below 50 bits should be treated as weak.' },
        { q: 'Is my password sent anywhere when I check it?', a: 'No. Analysis runs entirely in your browser and nothing is transmitted or stored. This is essential for a tool of this kind - you should never type a real password into a checker that sends it to a server.' },
        { q: 'Why does my long password score badly?', a: 'Because entropy assumes randomness, and the checker also looks for structure. A long password built from dictionary words, names, dates or keyboard patterns falls to a cracking tool in seconds regardless of its length, since those patterns are tried first.' },
        { q: 'How accurate are the crack time estimates?', a: 'They are order-of-magnitude illustrations assuming an offline attack against a fast hash at around 100 billion guesses per second. Real times vary enormously depending on how the site stored the password - bcrypt or Argon2 makes the same attack millions of times slower.' },
        { q: 'Does adding a symbol at the end make a password strong?', a: 'Barely. Composition rules produce highly predictable results - a capital at the start and an exclamation mark at the end is exactly what cracking tools expect. Adding four more random characters helps far more than adding one symbol in a predictable place.' },
        { q: 'Should I worry if a site limits password length?', a: 'Yes, somewhat. A low maximum length often indicates the site stores passwords in a way that constrains them, which is a poor sign. Use the maximum allowed, make it unique to that site, and enable two-factor authentication if offered.' },
        { q: 'What matters more, strength or uniqueness?', a: 'Uniqueness. A very strong password reused across ten sites becomes a liability the moment any one of them is breached, because attackers immediately try the same credentials elsewhere. A moderately strong unique password limits any breach to one account.' },
      ],
      related: R('pw', 'hash', 'pin', 'str', 'uuid', 'jwt', 'b64', 'rand'),
    },

    /* ================================================== HASH ============= */
    {
      file: 'security/hash-generator.html',
      name: 'Hash Generator',
      title: 'Hash Generator - MD5, SHA-1, SHA-256 &amp; SHA-512 | CalcHub',
      ogTitle: 'Hash Generator - MD5, SHA-1, SHA-256, SHA-512',
      description: 'Free hash generator for MD5, SHA-1, SHA-256 and SHA-512. Generate checksums instantly in your browser, with guidance on which to use.',
      keywords: 'hash generator, MD5 generator, SHA-256 generator, SHA-1 hash, SHA-512, checksum calculator, hash calculator',
      features: 'MD5, SHA-1, SHA-256 and SHA-512, instant browser-side hashing',
      howto: [
        { name: 'Enter your text', text: 'Type or paste the content you want to hash.' },
        { name: 'Read the hashes', text: 'MD5, SHA-1, SHA-256 and SHA-512 are all generated at once.' },
        { name: 'Copy what you need', text: 'Each hash can be copied with one click.' },
      ],
      body: [
        { h2: 'What is a hash?', id: 'what' },
        { lead: 'A cryptographic hash function turns any input - a word, a document, a disk image - into a fixed-length string of characters. The same input always produces the same hash, but the process only runs one way: you cannot recover the input from the hash.' },
        { p: 'That one-way property is what makes hashes useful. They act as a compact fingerprint for data, letting you verify that something has not changed without needing the original to compare against.' },

        { takeaways: [
          'Hashing is one-way and is not encryption - there is no key and no way back.',
          'The same input always gives the same hash; one changed bit changes everything.',
          'MD5 and SHA-1 are broken and must not be used for security.',
          'SHA-256 is the sensible default for integrity checking.',
          'None of these are suitable for storing passwords - use Argon2, scrypt or bcrypt.',
        ] },

        { h2: 'The algorithms compared', id: 'algorithms' },
        { table: {
          head: ['Algorithm', 'Output length', 'Status', 'Use it for'],
          rows: [
            ['MD5', '128 bits (32 hex)', 'Broken since 2004', 'Non-security checksums only'],
            ['SHA-1', '160 bits (40 hex)', 'Broken since 2017', 'Legacy compatibility only'],
            ['SHA-256', '256 bits (64 hex)', 'Secure', 'The general-purpose default'],
            ['SHA-512', '512 bits (128 hex)', 'Secure', 'Where a longer digest is wanted'],
          ],
          note: 'SHA-512 is often faster than SHA-256 on 64-bit hardware despite producing a longer output, because it operates on 64-bit words natively.',
        } },
        { callout: '<strong>What "broken" means here.</strong> MD5 and SHA-1 are broken in the sense that researchers can construct two different inputs producing the same hash - a collision - at practical cost. This defeats any use where a hash is meant to prove a document is the one you expect. Both remain adequate for detecting accidental corruption, such as a failed download.', warn: true },

        { h2: 'The avalanche effect', id: 'avalanche' },
        { p: 'A good hash function changes completely when the input changes even slightly. Hashing "hello" and "hellp" - one letter different - produces two entirely unrelated SHA-256 outputs with roughly half the bits differing.' },
        { p: 'This is exactly what makes hashes useful for integrity checking. You cannot tell from two hashes whether the inputs were similar, and any change to a file - a single flipped bit - produces an obviously different fingerprint.' },

        { h2: 'What hashes are legitimately used for', id: 'uses' },
        { ul: [
          '<strong>File integrity verification.</strong> Compare a downloaded file\'s hash against the publisher\'s to confirm it arrived intact and unaltered.',
          '<strong>Detecting duplicate files</strong> by fingerprint rather than by comparing contents byte by byte.',
          '<strong>Digital signatures,</strong> where a document\'s hash is signed rather than the whole document.',
          '<strong>Blockchain and version control.</strong> Git identifies every commit by a hash of its contents.',
          '<strong>Deduplication</strong> in storage and backup systems.',
          '<strong>Cache keys</strong> and content-addressed storage.',
        ] },

        { h2: 'Why you must not hash passwords with these', id: 'passwords' },
        { callout: '<strong>MD5, SHA-1, SHA-256 and SHA-512 are all wrong for passwords.</strong> They are designed to be fast, and speed is exactly the property an attacker wants. A modern GPU can compute billions of SHA-256 hashes per second, so a stolen database of SHA-256 password hashes falls quickly to a dictionary attack. Use Argon2id, scrypt or bcrypt - functions deliberately designed to be slow and memory-hard.', warn: true },
        { table: {
          head: ['Function', 'Designed for', 'Guesses per second on a GPU'],
          rows: [
            ['SHA-256', 'Speed', 'Around 10 billion'],
            ['bcrypt (cost 12)', 'Slowness', 'Around 20 thousand'],
            ['scrypt', 'Slowness + memory cost', 'Similar to bcrypt'],
            ['Argon2id', 'Slowness + memory + parallelism cost', 'Around 2 thousand'],
          ],
          note: 'The difference is roughly a million-fold. That is the gap between a password database being cracked overnight and being effectively uncrackable.',
        } },

        { h2: 'Rainbow tables and salting', id: 'salting' },
        { p: 'A rainbow table is a precomputed lookup of hashes for common inputs. Because the same input always produces the same hash, an unsalted hash of a common password can simply be looked up rather than cracked.' },
        { p: 'A salt is a unique random value added to each input before hashing. It means identical passwords produce different hashes, which makes precomputed tables useless - each password must be attacked individually. Modern password hashing functions handle salting automatically.' },

        { h2: 'Verifying a downloaded file', id: 'verifying' },
        { ol: [
          '<strong>Find the publisher\'s official checksum,</strong> ideally on a different domain or channel from the download itself.',
          '<strong>Compute the hash of your downloaded file</strong> using your operating system\'s built-in tool.',
          '<strong>Compare the two strings carefully</strong> - check the whole string, not just the first few characters.',
          '<strong>If they differ, do not run the file.</strong> It is either corrupted or has been tampered with.',
        ] },
        { table: {
          head: ['Platform', 'Command'],
          rows: [
            ['Windows (PowerShell)', 'Get-FileHash file.zip -Algorithm SHA256'],
            ['macOS', 'shasum -a 256 file.zip'],
            ['Linux', 'sha256sum file.zip'],
          ],
        } },
        { callout: '<strong>A checksum on the same page as the download proves very little.</strong> Anyone who can replace the file can usually replace the checksum next to it. Checksums are most meaningful when published separately, signed with a key you already trust, or provided over a different channel.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a hash function?', a: 'A function that converts any input into a fixed-length string of characters. The same input always produces the same output, but the process is one-way - you cannot recover the input from the hash. It acts as a compact fingerprint for data.' },
        { q: 'Can a hash be reversed or decrypted?', a: 'No. Hashing is not encryption and has no key. What attackers actually do is guess inputs, hash them, and compare - which works well for short or common inputs but not for long random ones. There is no mathematical way back.' },
        { q: 'Which hash algorithm should I use?', a: 'SHA-256 for general-purpose integrity checking. SHA-512 if you want a longer digest, and it is often faster on 64-bit hardware. Avoid MD5 and SHA-1 for anything security-related, though they remain fine for detecting accidental file corruption.' },
        { q: 'Why are MD5 and SHA-1 considered broken?', a: 'Because researchers can construct two different inputs that produce the same hash, at practical cost - MD5 since 2004 and SHA-1 since 2017. That defeats any use where the hash is meant to prove a document is the one you expect.' },
        { q: 'Can I use SHA-256 to store passwords?', a: 'No. SHA-256 is designed to be fast, and a modern GPU computes billions of them per second, so a stolen database falls quickly to a dictionary attack. Use Argon2id, scrypt or bcrypt, which are deliberately slow and memory-hard.' },
        { q: 'What is a salt?', a: 'A unique random value added to each input before hashing, so that identical passwords produce different hashes. It defeats rainbow tables - precomputed hash lookups - by forcing each password to be attacked individually. Modern password hashing functions salt automatically.' },
        { q: 'Why does changing one character change the whole hash?', a: 'This is the avalanche effect, and it is a deliberate design property. A single-bit change to the input flips roughly half the output bits. It means you cannot infer anything about input similarity from hash similarity, and any file change is immediately obvious.' },
        { q: 'How do I verify a downloaded file with a hash?', a: 'Compute the file\'s hash with your operating system\'s tool - Get-FileHash on Windows, shasum on macOS, sha256sum on Linux - and compare it with the publisher\'s published value. Compare the entire string, and do not run the file if they differ.' },
        { q: 'Is my input sent to a server when I hash it here?', a: 'No. Hashing runs entirely in your browser using the Web Crypto API. Nothing is transmitted, logged or stored.' },
      ],
      related: R('pw', 'pws', 'b64', 'uuid', 'jwt', 'str', 'json', 'url'),
    },

    /* ================================================== BASE64 =========== */
    {
      file: 'security/base64.html',
      name: 'Base64 Encoder and Decoder',
      title: 'Base64 Encoder &amp; Decoder - UTF-8 Safe | CalcHub',
      ogTitle: 'Base64 Encoder &amp; Decoder - UTF-8 Safe',
      description: 'Free Base64 encoder and decoder with full UTF-8 support. Convert text to Base64 and back instantly, entirely in your browser.',
      keywords: 'base64 encoder, base64 decoder, base64 converter, encode base64, decode base64, base64 to text',
      features: 'Encode and decode, full UTF-8 support, browser-only processing',
      howto: [
        { name: 'Paste your content', text: 'Enter text to encode, or Base64 to decode.' },
        { name: 'Choose a direction', text: 'Encode or decode.' },
        { name: 'Copy the result', text: 'The converted output appears immediately.' },
      ],
      body: [
        { h2: 'What is Base64?', id: 'what' },
        { lead: 'Base64 is a way of representing binary data using only 64 printable ASCII characters. It exists because many systems - email, URLs, JSON, XML - were designed to carry text and mishandle arbitrary binary data.' },
        { p: 'It is an <em>encoding</em>, not encryption. Anyone can decode Base64 instantly, and it provides no confidentiality whatsoever. Its purpose is safe transport, not secrecy.' },

        { takeaways: [
          'Base64 uses A-Z, a-z, 0-9, + and /, with = as padding.',
          'Encoded output is about 33% larger than the input.',
          'It is not encryption - decoding requires no key and takes milliseconds.',
          'URL-safe Base64 replaces + and / with - and _.',
          'Common uses: email attachments, data URIs, JWTs, and binary data in JSON.',
        ] },

        { h2: 'How the encoding works', id: 'how' },
        { p: 'Base64 takes three bytes of input - 24 bits - and splits them into four groups of six bits. Each six-bit group indexes into a 64-character alphabet, producing four output characters.' },
        { ol: [
          'Take 3 input bytes: 24 bits total.',
          'Split into 4 groups of 6 bits.',
          'Map each 6-bit value (0-63) to a character in the Base64 alphabet.',
          'If the input is not a multiple of 3 bytes, pad the output with = signs.',
        ] },
        { p: 'Because 3 bytes become 4 characters, the output is always 4/3 the size of the input - roughly a 33% increase. This is the unavoidable cost of representing binary data in a text-safe form.' },
        { table: {
          head: ['Input', 'Length', 'Base64 output', 'Padding'],
          rows: [
            ['Man', '3 bytes', 'TWFu', 'None'],
            ['Ma', '2 bytes', 'TWE=', 'One ='],
            ['M', '1 byte', 'TQ==', 'Two =='],
            ['Hello', '5 bytes', 'SGVsbG8=', 'One ='],
          ],
          note: 'The = padding tells the decoder how many bytes of the final group were real data rather than zero-fill.',
        } },

        { h2: 'Base64 is not encryption', id: 'not-encryption' },
        { callout: '<strong>Never use Base64 to protect anything.</strong> It has no key, no secret and no security property. Decoding it is a single function call available in every programming language and in every browser\'s developer console. Storing a password, API key or personal data "encoded in Base64" gives exactly the same protection as storing it in plain text, with the added risk that it looks protected to a casual observer.', warn: true },
        { table: {
          head: ['', 'Encoding (Base64)', 'Encryption (AES)', 'Hashing (SHA-256)'],
          rows: [
            ['Purpose', 'Safe transport', 'Confidentiality', 'Integrity / fingerprinting'],
            ['Requires a key?', 'No', 'Yes', 'No'],
            ['Reversible?', 'Yes, by anyone', 'Yes, with the key', 'No'],
            ['Provides secrecy?', 'None at all', 'Yes', 'Not applicable'],
          ],
        } },

        { h2: 'Where Base64 is genuinely used', id: 'uses' },
        { ul: [
          '<strong>Email attachments.</strong> MIME encodes binary attachments as Base64 because SMTP was designed for 7-bit text.',
          '<strong>Data URIs.</strong> Embedding a small image directly in CSS or HTML as <code>data:image/png;base64,...</code> saves an HTTP request.',
          '<strong>JSON Web Tokens.</strong> Each of the three JWT segments is URL-safe Base64.',
          '<strong>HTTP Basic authentication,</strong> which Base64-encodes the username and password - which is precisely why it must only be used over HTTPS.',
          '<strong>Binary data in JSON or XML,</strong> neither of which can carry raw bytes.',
          '<strong>Certificates and keys</strong> in PEM format, which wrap Base64 in header and footer lines.',
        ] },
        { callout: '<strong>Data URIs have a size limit worth respecting.</strong> Embedding an image as Base64 removes an HTTP request, which helps for tiny icons. For anything larger it hurts: the file grows 33%, it cannot be cached separately, and it blocks rendering of the stylesheet or document containing it. A few kilobytes is a sensible ceiling.' },

        { h2: 'Standard versus URL-safe Base64', id: 'variants' },
        { p: 'Standard Base64 uses + and /, both of which have special meaning in URLs and would need percent-encoding. URL-safe Base64 substitutes them.' },
        { table: {
          head: ['Character', 'Standard', 'URL-safe'],
          rows: [
            ['Index 62', '+', '-'],
            ['Index 63', '/', '_'],
            ['Padding', '=', 'Often omitted entirely'],
          ],
          note: 'JWTs use URL-safe Base64 without padding, which is why a JWT segment can be decoded by standard tools only after converting the characters back.',
        } },

        { h2: 'UTF-8 and non-English text', id: 'utf8' },
        { p: 'Base64 operates on bytes, not characters, so text must be converted to bytes first. For anything beyond basic ASCII, that conversion must be UTF-8 - and getting it wrong is the most common Base64 bug.' },
        { ul: [
          'A naive JavaScript <code>btoa()</code> call throws an error on any character above U+00FF.',
          'The correct approach encodes to UTF-8 bytes first, then Base64-encodes those bytes.',
          'This tool handles UTF-8 correctly, so emoji, accents and CJK text all round-trip cleanly.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is Base64 encoding?', a: 'A method of representing binary data using 64 printable ASCII characters - A to Z, a to z, 0 to 9, plus and slash. It exists so binary data can pass safely through systems designed to carry text, such as email, JSON and URLs.' },
        { q: 'Is Base64 encryption?', a: 'No, absolutely not. It has no key and no secret, and decoding it takes a single function call available in every language and every browser console. It provides no confidentiality at all - it is a transport format, not a security measure.' },
        { q: 'Why is Base64 output larger than the input?', a: 'Because three bytes of input become four output characters, making the result about 33 percent larger. That expansion is the unavoidable cost of representing arbitrary bytes using only a restricted set of text-safe characters.' },
        { q: 'What do the equals signs at the end mean?', a: 'They are padding. Base64 works in groups of three input bytes, so when the input length is not a multiple of three, one or two equals signs are added to tell the decoder how many bytes in the final group were real data.' },
        { q: 'What is URL-safe Base64?', a: 'A variant that replaces the plus with a hyphen and the slash with an underscore, because both original characters have special meaning in URLs. Padding is often omitted too. JSON Web Tokens use this variant.' },
        { q: 'Can Base64 handle emoji and non-English text?', a: 'Yes, provided the text is converted to UTF-8 bytes before encoding. This is the most common source of Base64 bugs - JavaScript\'s built-in btoa function fails on characters above U+00FF unless you encode to UTF-8 first. This tool handles it correctly.' },
        { q: 'Should I embed images as Base64 data URIs?', a: 'Only small ones. Embedding removes an HTTP request, which helps for tiny icons. For larger images it hurts: the file grows 33 percent, it cannot be cached independently, and it blocks rendering of the document containing it. A few kilobytes is a reasonable limit.' },
        { q: 'Why is HTTP Basic authentication considered insecure?', a: 'Because it merely Base64-encodes the username and password, which anyone intercepting the request can decode instantly. It is only acceptable over HTTPS, where the transport layer provides the actual protection.' },
        { q: 'Is my data sent to a server?', a: 'No. Encoding and decoding happen entirely in your browser. Nothing is transmitted, logged or stored.' },
      ],
      related: R('hash', 'jwt', 'url', 'img64', 'json', 'pw', 'uuid', 'str'),
    },

    /* ================================================== JWT ============== */
    {
      file: 'security/jwt-decoder.html',
      name: 'JWT Decoder',
      title: 'JWT Decoder - Inspect JSON Web Token Claims | CalcHub',
      ogTitle: 'JWT Decoder - Inspect Token Claims',
      description: 'Free JWT decoder. Inspect the header, payload and claims of any JSON Web Token in your browser - nothing is transmitted anywhere.',
      keywords: 'JWT decoder, JSON web token decoder, decode JWT, JWT parser, JWT claims, jwt debugger',
      features: 'Header and payload decoding, claim explanation, expiry checking, browser-only',
      howto: [
        { name: 'Paste your token', text: 'Drop in a JSON Web Token.' },
        { name: 'Read the parts', text: 'The header and payload are decoded and displayed as formatted JSON.' },
        { name: 'Check the claims', text: 'Standard claims such as issuer, subject and expiry are explained.' },
      ],
      body: [
        { h2: 'What is a JWT?', id: 'what' },
        { lead: 'A JSON Web Token is a compact, self-contained way to transmit claims between parties. It consists of three Base64URL-encoded segments separated by dots: a header describing the algorithm, a payload containing the claims, and a signature proving the token has not been altered.' },
        { formula: 'header.payload.signature<br><br>eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiIxMjMifQ . dBjftJeZ4CVP...' },
        { p: 'The defining characteristic of a JWT is that it is self-contained. A server can validate a token and read its claims without a database lookup, which is what makes JWTs attractive for stateless authentication across distributed systems.' },

        { takeaways: [
          'A JWT has three dot-separated parts: header, payload and signature.',
          'The payload is encoded, not encrypted - anyone holding the token can read it.',
          'Never put sensitive data in a JWT payload.',
          'This decoder reads tokens; it does not verify signatures.',
          'Tokens cannot easily be revoked before expiry, which is their main drawback.',
        ] },

        { h2: 'The three parts', id: 'parts' },
        { h3: 'Header' },
        { p: 'Describes how the token is signed:' },
        { formula: '{ "alg": "HS256", "typ": "JWT" }' },
        { h3: 'Payload' },
        { p: 'Carries the claims - statements about the subject and metadata about the token itself.' },
        { h3: 'Signature' },
        { p: 'Computed over the header and payload using a secret or private key. It proves the token was issued by someone holding that key and has not been modified since.' },

        { h2: 'Standard claims', id: 'claims' },
        { table: {
          head: ['Claim', 'Name', 'Meaning'],
          rows: [
            ['iss', 'Issuer', 'Who issued the token'],
            ['sub', 'Subject', 'Who or what the token is about, usually a user ID'],
            ['aud', 'Audience', 'Who the token is intended for'],
            ['exp', 'Expiration time', 'Unix timestamp after which the token is invalid'],
            ['nbf', 'Not before', 'Unix timestamp before which the token is invalid'],
            ['iat', 'Issued at', 'Unix timestamp of issuance'],
            ['jti', 'JWT ID', 'A unique identifier, used to prevent replay'],
          ],
          note: 'Beyond these, any custom claims can be added - roles, permissions, tenant identifiers. Keep them small; the token travels on every request.',
        } },
        { p: 'Timestamps are in Unix epoch seconds. The <a href="../time/unix-timestamp.html">Unix timestamp converter</a> turns them into readable dates.' },

        { h2: 'The payload is readable by anyone', id: 'not-encrypted' },
        { callout: '<strong>A JWT payload is encoded, not encrypted.</strong> Base64URL decoding requires no key and takes milliseconds - this page does it entirely in your browser. Anyone who obtains a token, including the user it was issued to, can read every claim inside it. Never put passwords, payment details, personal identifiers or anything else confidential in a JWT payload.', warn: true },
        { p: 'The signature protects <em>integrity</em>, not confidentiality. It proves nobody altered the claims; it does nothing to hide them. If you need the contents hidden, you need JWE (JSON Web Encryption), which is a different specification.' },

        { h2: 'Signing algorithms', id: 'algorithms' },
        { table: {
          head: ['Algorithm', 'Type', 'Key', 'Suits'],
          rows: [
            ['HS256', 'HMAC + SHA-256', 'One shared secret', 'A single service signing and verifying'],
            ['HS512', 'HMAC + SHA-512', 'One shared secret', 'The same, with a longer digest'],
            ['RS256', 'RSA + SHA-256', 'Private signs, public verifies', 'Many services verifying, one issuing'],
            ['ES256', 'ECDSA + SHA-256', 'Private signs, public verifies', 'The same, with smaller keys and signatures'],
            ['none', 'No signature at all', 'None', 'Nothing - reject these outright'],
          ],
          note: 'Use asymmetric algorithms such as RS256 when multiple services need to verify tokens. Only the issuer then needs the private key.',
        } },
        { callout: '<strong>The "alg: none" attack.</strong> Early JWT libraries honoured a header claiming no signature was used, letting an attacker strip the signature and forge any claims they liked. A related attack switches RS256 to HS256 so the public key is used as an HMAC secret. Always validate against an expected algorithm on the server rather than trusting the header.', warn: true },

        { h2: 'What this decoder does and does not do', id: 'scope' },
        { ul: [
          '<strong>It decodes</strong> the header and payload from Base64URL and formats them as JSON.',
          '<strong>It explains</strong> the standard claims and converts timestamps to readable dates.',
          '<strong>It does not verify the signature,</strong> because that requires the secret or public key.',
          '<strong>A decoded token is not a valid token.</strong> Only the issuing server can confirm authenticity.',
        ] },
        { callout: LOCAL },

        { h2: 'Using JWTs safely', id: 'best-practice' },
        { ol: [
          '<strong>Keep access tokens short-lived</strong> - fifteen minutes is a common choice - and use refresh tokens for longer sessions.',
          '<strong>Always verify the signature server-side,</strong> against an explicitly expected algorithm.',
          '<strong>Validate exp, nbf, iss and aud</strong> on every request, not just the signature.',
          '<strong>Transmit only over HTTPS.</strong> A token is a bearer credential - whoever holds it can use it.',
          '<strong>Prefer httpOnly cookies over localStorage</strong> for browser storage, since localStorage is readable by any script running on the page.',
          '<strong>Keep the payload small.</strong> It is sent with every single request.',
          '<strong>Have a revocation strategy.</strong> Short expiry, a token ID denylist, or a token version claim you can invalidate.',
        ] },
        { callout: '<strong>Revocation is the hard part of JWTs.</strong> The advantage of a self-contained token is that no database lookup is needed - which is also why you cannot easily cancel one. Once issued, a JWT remains valid until it expires. Short lifetimes and refresh tokens are the standard answer, at the cost of some of the statelessness that made JWTs appealing.' },
      ],
      faq: [
        { q: 'What is a JWT?', a: 'A JSON Web Token - a compact, self-contained way to transmit claims between parties. It has three Base64URL-encoded parts separated by dots: a header naming the algorithm, a payload of claims, and a signature proving the token has not been altered.' },
        { q: 'Is a JWT encrypted?', a: 'No. The payload is Base64URL-encoded, which anyone can decode instantly without a key. The signature proves integrity - that nobody changed the claims - but provides no confidentiality. Never put sensitive data in a JWT payload.' },
        { q: 'Does this tool verify the signature?', a: 'No. Verification requires the secret or public key used to sign the token, which you should never paste into a third-party tool. This decoder reads the header and payload only. A decoded token is not a verified token.' },
        { q: 'Is my token sent anywhere when I decode it?', a: 'No. Decoding happens entirely in your browser using JavaScript. Nothing is transmitted, logged or stored, which is essential for a tool handling credentials.' },
        { q: 'What do the standard JWT claims mean?', a: 'iss is the issuer, sub the subject (usually a user ID), aud the intended audience, exp the expiry timestamp, nbf the earliest valid time, iat when it was issued, and jti a unique token identifier. All timestamps are Unix epoch seconds.' },
        { q: 'What is the "alg: none" vulnerability?', a: 'Early JWT libraries honoured a header claiming no signature was used, allowing attackers to strip the signature and forge any claims. A related attack switches RS256 to HS256 so the public key is misused as an HMAC secret. Always validate against an explicitly expected algorithm server-side.' },
        { q: 'Where should I store a JWT in a browser?', a: 'An httpOnly cookie is safer than localStorage, because localStorage is readable by any JavaScript running on the page, making it vulnerable to cross-site scripting. Cookies need CSRF protection in turn, so neither option is free of trade-offs.' },
        { q: 'How do I revoke a JWT?', a: 'You largely cannot, which is the main drawback of self-contained tokens. The standard answers are short expiry times with refresh tokens, a denylist of revoked token IDs, or a version claim you can invalidate server-side. Each sacrifices some of the statelessness that made JWTs attractive.' },
        { q: 'How long should a JWT last?', a: 'Access tokens are commonly given fifteen minutes to an hour, with longer-lived refresh tokens handling session continuity. Short lifetimes limit the damage if a token is stolen, since it cannot easily be revoked before it expires.' },
      ],
      related: R('b64', 'hash', 'json', 'pw', 'uuid', 'url', 'str', 'pws'),
    },

    /* ================================================== UUID ============= */
    {
      file: 'security/uuid-generator.html',
      name: 'UUID Generator',
      title: 'UUID Generator - Random v4 UUIDs in Bulk | CalcHub',
      ogTitle: 'UUID Generator - Random v4 UUIDs',
      description: 'Free UUID v4 generator using cryptographically secure randomness. Generate one or many unique identifiers instantly in your browser.',
      keywords: 'UUID generator, GUID generator, UUID v4, unique identifier, random UUID, bulk UUID generator',
      features: 'Cryptographically secure v4 UUIDs, bulk generation, browser-only',
      howto: [
        { name: 'Choose how many', text: 'Generate a single UUID or a batch.' },
        { name: 'Generate', text: 'New UUIDs are created instantly.' },
        { name: 'Copy', text: 'Copy individual values or the whole list.' },
      ],
      body: [
        { h2: 'What is a UUID?', id: 'what' },
        { lead: 'A UUID - Universally Unique Identifier, also called a GUID - is a 128-bit value used to identify something uniquely without needing a central authority to hand out numbers. Any system can generate one independently and be confident it will never collide with any other.' },
        { formula: 'xxxxxxxx-xxxx-Mxxx-Nxxx-xxxxxxxxxxxx<br><br>Example: 550e8400-e29b-41d4-a716-446655440000' },
        { p: 'The format is 32 hexadecimal digits in five hyphen-separated groups. The M position indicates the version, and the N position encodes the variant.' },

        { takeaways: [
          'A UUID is 128 bits, written as 36 characters including four hyphens.',
          'Version 4 UUIDs are random - 122 bits of randomness after version and variant bits.',
          'Collision probability is negligible: you could generate billions with no realistic risk.',
          'UUIDs are identifiers, not secrets - do not use them as security tokens.',
          'Random UUIDs make poor database primary keys because they fragment indexes.',
        ] },

        { h2: 'UUID versions', id: 'versions' },
        { table: {
          head: ['Version', 'Based on', 'Sortable?', 'Common use'],
          rows: [
            ['v1', 'Timestamp + MAC address', 'Roughly', 'Legacy; leaks the machine address'],
            ['v3', 'MD5 of a namespace + name', 'No', 'Deterministic IDs from known names'],
            ['v4', 'Random data', 'No', 'The general-purpose default'],
            ['v5', 'SHA-1 of a namespace + name', 'No', 'Deterministic IDs, preferred over v3'],
            ['v7', 'Unix timestamp + random', 'Yes', 'Modern choice for database keys'],
          ],
          note: 'This generator produces v4 UUIDs, which is the right default for most purposes. Version 7 is worth knowing about if you are choosing database primary keys.',
        } },

        { h2: 'How unique is "unique"?', id: 'collisions' },
        { p: 'A v4 UUID has 122 random bits, giving about 5.3 × 10³⁶ possible values. The chance of a collision is governed by the birthday problem, but the numbers involved are so large that it stops being a practical concern.' },
        { table: {
          head: ['UUIDs generated', 'Probability of any collision'],
          rows: [
            ['1 million', 'About 1 in 10²⁵'],
            ['1 billion', 'About 1 in 10¹⁹'],
            ['103 trillion', 'About 1 in a billion'],
            ['2.7 × 10¹⁸', 'About 50%'],
          ],
          note: 'To reach a 50% chance of a single collision you would need to generate roughly 2.7 quintillion UUIDs. At a billion per second that takes about 85 years.',
        } },
        { callout: '<strong>The real risk is not mathematics, it is implementation.</strong> Collisions in practice come from weak random number sources - a virtual machine cloned with an identical random seed, or an embedded device with no entropy at startup. This generator uses the browser\'s cryptographically secure source, which avoids that class of problem.' },

        { h2: 'Where UUIDs are used', id: 'uses' },
        { ul: [
          '<strong>Database primary keys,</strong> particularly in distributed systems where rows are created in several places at once.',
          '<strong>Distributed system correlation IDs,</strong> tracing a request across many services.',
          '<strong>Idempotency keys,</strong> so a retried API call is not processed twice.',
          '<strong>File and object names</strong> where collisions must be impossible.',
          '<strong>Session and transaction identifiers</strong> in logging.',
          '<strong>Message IDs</strong> in queues and event streams.',
        ] },

        { h2: 'UUIDs as database keys: the trade-offs', id: 'database' },
        { table: {
          head: ['', 'Auto-increment integer', 'UUID v4', 'UUID v7'],
          rows: [
            ['Generated by', 'The database', 'Anywhere', 'Anywhere'],
            ['Storage size', '4-8 bytes', '16 bytes', '16 bytes'],
            ['Index locality', 'Excellent - sequential', 'Poor - random inserts', 'Good - time-ordered'],
            ['Reveals record count?', 'Yes', 'No', 'Partially (timing)'],
            ['Safe to expose publicly?', 'Not ideal', 'Yes', 'Mostly'],
            ['Sortable by creation', 'Yes', 'No', 'Yes'],
          ],
        } },
        { callout: '<strong>Why random UUIDs hurt database performance.</strong> B-tree indexes work best when new keys are appended at the end. Random UUIDs insert at arbitrary positions, causing page splits and fragmentation throughout the index, and destroying cache locality. On large tables this is measurable. UUID v7, which prefixes a timestamp, restores sequential ordering while keeping global uniqueness.' },

        { h2: 'UUIDs are not secrets', id: 'security' },
        { callout: '<strong>Do not use a UUID as a security token.</strong> A v4 UUID is unguessable in practice, but it is designed for uniqueness rather than secrecy, and other versions leak information - a v1 UUID contains a timestamp and the generating machine\'s MAC address. Password reset links, API keys and session tokens should use a purpose-built cryptographically secure random string.', warn: true },
        { p: 'If you need an unguessable token, the <a href="../security/random-string.html">random string generator</a> is the appropriate tool.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a UUID?', a: 'A Universally Unique Identifier - a 128-bit value written as 32 hexadecimal digits in five hyphen-separated groups. It lets any system generate an identifier independently, without a central authority, and be confident it will not collide with any other.' },
        { q: 'What is the difference between a UUID and a GUID?', a: 'Nothing meaningful. GUID is Microsoft\'s name for the same 128-bit identifier standard. The terms are used interchangeably, though UUID is the name used in the formal specification.' },
        { q: 'What is UUID v4?', a: 'The random variant. After the version and variant bits are fixed, 122 bits are filled with random data, giving about 5.3 × 10³⁶ possible values. It is the right default for most purposes because it requires no coordination and leaks no information.' },
        { q: 'Can two UUIDs ever be the same?', a: 'In theory yes, in practice no. You would need to generate roughly 2.7 quintillion v4 UUIDs before reaching a 50 percent chance of a single collision. Real-world collisions come from weak random sources, such as cloned virtual machines sharing a seed, not from the mathematics.' },
        { q: 'Are these UUIDs cryptographically secure?', a: 'The randomness is - this generator uses the browser\'s cryptographically secure random source. That does not make a UUID suitable as a secret, however. Use a purpose-built random token for security purposes rather than a UUID.' },
        { q: 'Should I use UUIDs as database primary keys?', a: 'It depends. They are excellent in distributed systems where several nodes create records simultaneously, and they avoid exposing how many records you have. But random v4 UUIDs fragment B-tree indexes badly on large tables. UUID v7, which prefixes a timestamp, avoids that problem.' },
        { q: 'Why do random UUIDs slow down databases?', a: 'Because B-tree indexes perform best when new keys append at the end. Random UUIDs insert at arbitrary positions, causing page splits throughout the index and destroying cache locality. Sequential integers or time-ordered UUID v7 avoid this.' },
        { q: 'Can I use a UUID as a password reset token?', a: 'Better not to. UUIDs are designed for uniqueness rather than secrecy, and some versions leak information - a v1 UUID embeds a timestamp and the generating machine\'s MAC address. Use a cryptographically secure random string generated specifically as a token.' },
        { q: 'Are my generated UUIDs stored anywhere?', a: 'No. Generation happens entirely in your browser and nothing is transmitted or recorded. Refreshing the page discards everything.' },
      ],
      related: R('str', 'pw', 'hash', 'pin', 'b64', 'jwt', 'json', 'rand'),
    },

    /* ================================================== PIN ============== */
    {
      file: 'security/pin-generator.html',
      name: 'PIN Generator',
      title: 'PIN Generator - Secure Random 4, 6 or 8 Digit PINs | CalcHub',
      ogTitle: 'PIN Generator - Secure Random PINs',
      description: 'Free PIN generator using cryptographically secure randomness. Create 4, 6 or 8 digit PINs that avoid weak and predictable patterns.',
      keywords: 'PIN generator, random PIN, 4 digit PIN, 6 digit PIN, secure PIN generator, bank PIN',
      features: 'Cryptographically secure randomness, 4/6/8 digit lengths, weak pattern avoidance',
      howto: [
        { name: 'Choose a length', text: 'Pick 4, 6 or 8 digits depending on what the system accepts.' },
        { name: 'Generate', text: 'A secure random PIN is produced instantly.' },
        { name: 'Memorise it', text: 'Commit it to memory rather than writing it down with the card.' },
      ],
      body: [
        { h2: 'Why randomly generated PINs matter', id: 'what' },
        { lead: 'A four-digit PIN has only 10,000 possible values, which is not many. That small space is tolerable because systems limit you to three attempts - but it becomes dangerous the moment your PIN is one of the handful that everyone chooses.' },
        { p: 'Analysis of leaked PIN datasets has consistently found that a small number of PINs account for a startlingly large share of all PINs in use. Roughly one in ten people uses 1234. The top twenty PINs cover a substantial fraction of the total. An attacker with three guesses and a list of common PINs has far better odds than the 3-in-10,000 that the maths suggests.' },

        { takeaways: [
          '1234 alone accounts for around 10% of all four-digit PINs in leaked datasets.',
          'The top 20 PINs cover a disproportionate share - three guesses is often enough.',
          'Dates are the most common weak pattern, because people use birthdays.',
          'Six digits gives 1,000,000 combinations against 10,000 for four.',
          'Never write a PIN down with the card it belongs to.',
        ] },

        { h2: 'The most common - and therefore worst - PINs', id: 'common' },
        { table: {
          head: ['PIN', 'Why people choose it', 'Risk'],
          rows: [
            ['1234', 'Sequential and easy', 'Around 10% of all PINs'],
            ['1111', 'Single repeated digit', 'Extremely common'],
            ['0000', 'Default on many devices', 'Always tried first'],
            ['1212', 'Simple alternating pattern', 'Very common'],
            ['7777', 'Lucky number', 'Common'],
            ['2000, 1990, 2010', 'Birth or milestone years', 'Whole 19xx/20xx range is guessable'],
            ['2580', 'Straight down the keypad', 'Pattern-based, widely known'],
            ['1004', 'Date-shaped', 'Common in date formats'],
          ],
          note: 'Every PIN in this table would be among an attacker\'s first attempts. A generated random PIN avoids all of them.',
        } },

        { h2: 'PIN length and search space', id: 'length' },
        { table: {
          head: ['Length', 'Combinations', 'Odds per guess', 'Typical use'],
          num: [1],
          rows: [
            ['4 digits', '10,000', '1 in 10,000', 'Bank cards, phone locks'],
            ['6 digits', '1,000,000', '1 in 1,000,000', 'Modern phone locks, some banking'],
            ['8 digits', '100,000,000', '1 in 100 million', 'High-security systems'],
          ],
          note: 'Each extra digit multiplies the search space by ten. Where a system allows six digits rather than four, take it.',
        } },
        { callout: '<strong>The three-attempt limit is doing most of the work.</strong> A four-digit PIN is only safe because cards lock after three wrong tries. If an attacker could guess without limit, 10,000 combinations would fall in under a second. This is also why a PIN is never a substitute for a password on a system without attempt limits.' },

        { h2: 'Patterns to avoid', id: 'avoid' },
        { ul: [
          '<strong>Dates.</strong> Birthdays, anniversaries and years are the single largest category of weak PINs, and they are often discoverable from social media.',
          '<strong>Sequences.</strong> 1234, 4321, 2468, 1357 and every similar run.',
          '<strong>Repeated digits.</strong> 1111, 2222, and doubled pairs such as 1212 or 1122.',
          '<strong>Keypad patterns.</strong> 2580 goes straight down the middle column; corner patterns are equally common.',
          '<strong>Parts of a phone number,</strong> address or card number.',
          '<strong>The same PIN on multiple cards.</strong> One compromise then affects all of them.',
        ] },

        { h2: 'Remembering a random PIN', id: 'remembering' },
        { p: 'The obvious objection to a random PIN is that it is harder to remember. Some approaches that work:' },
        { ul: [
          '<strong>Chunking.</strong> Treat 8341 as "83" and "41" - two chunks are easier than four digits.',
          '<strong>Build a mental image.</strong> Associate each pair with something vivid; absurd images stick better than sensible ones.',
          '<strong>Use it deliberately for a few days.</strong> Muscle memory forms quickly at a keypad.',
          '<strong>Store it in a password manager</strong> if you must record it - never on paper near the card.',
          '<strong>Do not disguise it in your phone contacts.</strong> This is a well-known trick and thieves check for it.',
        ] },
        { callout: '<strong>Never write a PIN on the card or keep it in the same wallet.</strong> Doing so voids the fraud protection offered by most banks, because it constitutes negligence under the card terms. If a card is stolen along with its PIN, you may be liable for the losses.', warn: true },

        { h2: 'General PIN safety', id: 'safety' },
        { ol: [
          '<strong>Shield the keypad</strong> with your other hand when entering it. Cameras above ATMs are a standard skimming technique.',
          '<strong>Check the card slot</strong> for anything loose or protruding before inserting a card.',
          '<strong>Prefer indoor ATMs</strong> in bank branches, which are harder to tamper with.',
          '<strong>Use a different PIN for each card,</strong> so one compromise is contained.',
          '<strong>Change it immediately</strong> if you suspect anyone observed you entering it.',
          '<strong>Never share it,</strong> including with anyone claiming to be from your bank. No legitimate bank will ever ask.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What makes a PIN secure?', a: 'Randomness. A four-digit PIN has only 10,000 possible values, so security depends on yours not being one of the few that everyone picks. Leaked datasets show 1234 alone accounts for around ten percent of all PINs, which makes a guessing attack far easier than the raw odds suggest.' },
        { q: 'Is this PIN generator random?', a: 'Yes. It uses the browser\'s cryptographically secure random source rather than an ordinary pseudo-random function, and it avoids generating known weak patterns such as sequences and repeated digits.' },
        { q: 'How many combinations does a PIN have?', a: 'A four-digit PIN has 10,000, a six-digit PIN has 1,000,000, and an eight-digit PIN has 100,000,000. Each additional digit multiplies the search space by ten, so use six digits wherever the system allows it.' },
        { q: 'What are the worst PINs to use?', a: '1234, 1111, 0000, 1212 and 7777 are among the most common, along with any birth year and keypad patterns such as 2580. All of them would be among an attacker\'s first few guesses.' },
        { q: 'Why should I not use my birthday as a PIN?', a: 'Because dates are the largest single category of weak PINs and are often discoverable. If your wallet is stolen it frequently contains identification showing your date of birth, which hands the thief an excellent first guess.' },
        { q: 'Is a 4-digit PIN safe enough?', a: 'Only because systems limit you to three attempts before locking. Without that limit, 10,000 combinations would fall almost instantly. Where a system offers six digits, take it - and never rely on a short PIN to protect something that has no attempt limit.' },
        { q: 'Can I write my PIN down?', a: 'Not with the card, and not anywhere in the same wallet or bag. Most bank terms treat that as negligence and it can void your fraud protection, leaving you liable. A password manager is a reasonable place to record it if you genuinely cannot memorise it.' },
        { q: 'Should I use the same PIN for all my cards?', a: 'No. A single compromise then affects every card at once. Generate a separate PIN for each, and change any PIN immediately if you suspect someone saw you entering it.' },
      ],
      related: R('pw', 'str', 'uuid', 'pws', 'rand', 'hash', 'b64', 'jwt'),
    },

    /* ================================================== RANDOM STRING ==== */
    {
      file: 'security/random-string.html',
      name: 'Random String Generator',
      title: 'Random String Generator - Tokens, Keys &amp; IDs | CalcHub',
      ogTitle: 'Random String Generator - Tokens, Keys &amp; IDs',
      description: 'Free random string generator for API keys, tokens and test IDs. Choose length and character set, generated securely in your browser.',
      keywords: 'random string generator, API key generator, token generator, random ID, nonce generator, secret key generator',
      features: 'Custom length and character set, cryptographically secure randomness, bulk generation',
      howto: [
        { name: 'Set the length', text: 'Choose how many characters you need.' },
        { name: 'Pick a character set', text: 'Select which character types to include.' },
        { name: 'Generate and copy', text: 'Strings are produced instantly and can be copied directly.' },
      ],
      body: [
        { h2: 'What random strings are for', id: 'what' },
        { lead: 'Random strings are the raw material of a great deal of software: API keys, session tokens, password reset links, file names, database identifiers, test fixtures and cache-busting suffixes. What they all need is unpredictability - the whole value of a token is that nobody can guess it.' },
        { p: 'This generator uses the browser\'s cryptographically secure random source, which makes the output suitable for security purposes as well as for test data.' },

        { takeaways: [
          'Entropy = length × log₂(character set size); aim for 128 bits or more for secrets.',
          'Use a cryptographically secure source for anything security-related.',
          'A 32-character alphanumeric string gives about 190 bits - comfortably strong.',
          'Removing ambiguous characters helps for anything a human will read aloud or type.',
          'Longer and simpler beats shorter and more exotic.',
        ] },

        { h2: 'Choosing a length', id: 'length' },
        { table: {
          head: ['Purpose', 'Suggested length', 'Character set', 'Approximate entropy'],
          num: [1, 3],
          rows: [
            ['Cache-busting suffix', '8', 'Alphanumeric', '~48 bits'],
            ['Short share code', '12', 'Alphanumeric', '~71 bits'],
            ['Session token', '32', 'Alphanumeric', '~190 bits'],
            ['API key', '32-40', 'Alphanumeric', '190-238 bits'],
            ['Password reset token', '32', 'URL-safe', '~190 bits'],
            ['Encryption key material', '44', 'Base64 (256-bit key)', '256 bits'],
          ],
          note: '128 bits of entropy is the usual floor for anything that must resist attack. There is little practical benefit above 256.',
        } },
        { formula: 'Entropy (bits) = length × log₂(character set size)', where: [
          'Alphanumeric (62 characters) ≈ 5.95 bits per character',
          'Hexadecimal (16 characters) = 4 bits per character',
          'Full ASCII printable (94) ≈ 6.55 bits per character',
        ] },

        { h2: 'Choosing a character set', id: 'charset' },
        { table: {
          head: ['Set', 'Characters', 'Size', 'Good for'],
          num: [2],
          rows: [
            ['Hexadecimal', '0-9 a-f', '16', 'Hashes, IDs, anything that must be case-insensitive'],
            ['Alphanumeric', 'A-Z a-z 0-9', '62', 'The general-purpose default'],
            ['URL-safe', 'A-Z a-z 0-9 - _', '64', 'Tokens appearing in URLs'],
            ['Unambiguous', 'Excludes 0 O 1 l I', '~54', 'Anything read aloud or typed by hand'],
            ['Full printable', 'Everything on the keyboard', '94', 'Maximum entropy per character'],
          ],
        } },
        { callout: '<strong>Drop the ambiguous characters for anything human-facing.</strong> 0 and O, 1 and l and I, 5 and S, 8 and B are routinely misread and mistyped. Removing them costs a small amount of entropy per character, which you recover instantly by adding one more character. Voucher codes, device pairing codes and recovery keys should all use an unambiguous set.' },

        { h2: 'Secure versus ordinary randomness', id: 'secure' },
        { table: {
          head: ['', 'Math.random()', 'crypto.getRandomValues()'],
          rows: [
            ['Predictable from output?', 'Yes, with enough samples', 'No'],
            ['Suitable for tokens?', 'No', 'Yes'],
            ['Suitable for test data?', 'Yes', 'Yes'],
            ['Speed', 'Marginally faster', 'Fast enough for any realistic use'],
          ],
          note: 'This generator uses the secure source. The performance difference is irrelevant at these volumes, so there is no reason to use the weaker option.',
        } },
        { callout: '<strong>The classic vulnerability.</strong> Password reset tokens generated with an ordinary pseudo-random function have been broken repeatedly in real systems. Given enough observed outputs, the generator\'s internal state can be reconstructed and all future tokens predicted. Always use a cryptographically secure source for anything that must be unguessable.', warn: true },

        { h2: 'Handling API keys and secrets', id: 'api-keys' },
        { ol: [
          '<strong>Generate them server-side</strong> for production use. A browser tool is fine for development and testing.',
          '<strong>Store only a hash</strong> of the key, exactly as you would a password, so a database leak does not expose working credentials.',
          '<strong>Show the key once</strong> at creation and never again.',
          '<strong>Prefix keys with an identifier</strong> such as <code>sk_live_</code>, which makes accidental leaks detectable by automated secret scanners.',
          '<strong>Support rotation</strong> by allowing multiple active keys, so a key can be replaced without downtime.',
          '<strong>Never commit keys to version control.</strong> Use environment variables or a secret manager, and add a pre-commit scanner.',
        ] },
        { callout: '<strong>If a key is ever committed to a repository, rotate it.</strong> Removing the commit is not enough - it persists in the history, in forks, in clones and in any caching layer that saw it. Public repositories are scanned continuously by automated tools, and exposed keys are typically abused within minutes.', warn: true },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How long should a random string be?', a: 'It depends on the purpose. Around 8 characters is fine for a cache-busting suffix, while tokens and API keys should be 32 characters or more - roughly 190 bits of entropy for an alphanumeric set. The usual floor for anything security-related is 128 bits.' },
        { q: 'Are these strings cryptographically secure?', a: 'Yes. The generator uses the browser\'s cryptographically secure random source rather than an ordinary pseudo-random function, so the output cannot be predicted from previously generated values.' },
        { q: 'What is the difference between Math.random and a secure random source?', a: 'Math.random is a pseudo-random generator whose internal state can be reconstructed from enough observed outputs, making all future values predictable. A cryptographically secure source is specifically designed to resist that. Use the secure one for anything that must be unguessable.' },
        { q: 'Which character set should I use?', a: 'Alphanumeric is a sensible default. Use URL-safe characters for tokens appearing in links, hexadecimal where case-insensitivity matters, and an unambiguous set that excludes 0, O, 1, l and I for anything a person will read aloud or type by hand.' },
        { q: 'Can I use this to generate API keys?', a: 'For development and testing, yes. Production keys should be generated server-side, stored only as a hash, shown once at creation, and prefixed with an identifier so automated scanners can detect accidental leaks.' },
        { q: 'What should I do if I accidentally commit an API key?', a: 'Rotate it immediately. Removing the commit is not sufficient - the key persists in the repository history, in every fork and clone, and in caching layers. Public repositories are scanned continuously and exposed keys are typically abused within minutes.' },
        { q: 'Why exclude characters like 0 and O?', a: 'Because they are routinely confused when read aloud or typed by hand, along with 1, l and I. Excluding them costs a little entropy per character, which you recover by adding one more character. Worth doing for voucher codes, pairing codes and recovery keys.' },
        { q: 'Are the generated strings stored anywhere?', a: 'No. Generation happens entirely in your browser and nothing is transmitted or recorded. Refreshing the page discards everything.' },
      ],
      related: R('uuid', 'pw', 'pin', 'hash', 'b64', 'jwt', 'pws', 'rand'),
    },
  ],
};
