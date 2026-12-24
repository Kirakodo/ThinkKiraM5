// ThinkKira – Textbefehle über USB-Seriell
// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA

#include "KiraConsole.h"
#include "KiraCli.h"
#include "KiraSystem.h"
#include "configuration.h"
#include "custom/features.h"

#include <string.h>

namespace ThinkKira
{

#if CUSTOM_FEATURE_SERIAL_CONSOLE

static char line[64];
static uint8_t lineLen = 0;

static void handleLine(char *s)
{
    while (*s == ' ' || *s == '\t')
        s++;
    const bool kira = !strncmp(s, "kira", 4) && (!s[4] || s[4] == ' ');
    if (kira)
        for (s += 4; *s == ' ';)
            s++;
    if (kira && !strcmp(s, "flash"))
        logPartitions();
    else
        cliSerial(s, kira); // Befehle siehe KiraCli.cpp, „help“ geht auch ohne „kira“
}

void consoleFeed(uint8_t c)
{
    if (c == '\r' || c == '\n') {
        if (lineLen) {
            line[lineLen] = 0;
            handleLine(line);
            lineLen = 0;
        }
        return;
    }
    if (c < 0x20 || c > 0x7e) { // nur druckbare ASCII-Zeichen, sonst Zeile verwerfen
        lineLen = 0;
        return;
    }
    if (lineLen < sizeof(line) - 1)
        line[lineLen++] = (char)c;
}

#else
void consoleFeed(uint8_t) {}
#endif

} // namespace ThinkKira

#endif
