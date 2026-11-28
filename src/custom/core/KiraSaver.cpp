// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraSaver.h"
#include "FSCommon.h"
#include "SPILock.h"
#include "configuration.h"
#include <string.h>
#if defined(ARCH_ESP32)
#include "mbedtls/base64.h"
#endif

namespace ThinkKira
{
static const char *PATH = "/kira/saver.bin";
static std::vector<uint8_t> upload;
static bool uploading = false;
uint8_t saverRev = 0;

const char *saverStyleName(uint8_t s)
{
    static const char *const N[] = {"Uhr", "Logo", "Eigenes Bild", "Bild mit Uhr", "Infos", "Eigener Text"};
    return s < SAVER_STYLES ? N[s] : "Uhr";
}

bool saverImage(std::vector<uint8_t> &out)
{
    out.clear();
#ifdef FSCom
    concurrency::LockGuard g(spiLock);
    File f = FSCom.open(PATH, FILE_O_READ);
    if (!f)
        return false;
    if (f.size() == SAVER_BYTES) {
        out.resize(SAVER_BYTES);
        if (f.read(out.data(), SAVER_BYTES) != (int)SAVER_BYTES)
            out.clear();
    }
    f.close();
#endif
    return !out.empty();
}

bool saverImageExists()
{
#ifdef FSCom
    concurrency::LockGuard g(spiLock);
    File f = FSCom.open(PATH, FILE_O_READ);
    if (!f)
        return false;
    bool ok = f.size() == SAVER_BYTES;
    f.close();
    return ok;
#else
    return false;
#endif
}

void saverImageBegin()
{
    upload.clear();
    upload.reserve(SAVER_BYTES);
    uploading = true;
}

bool saverImageAppend(uint32_t offset, const char *b64)
{
    if (!uploading || offset != upload.size())
        return false;
#if defined(ARCH_ESP32)
    uint8_t buf[192];
    size_t n = 0;
    if (mbedtls_base64_decode(buf, sizeof(buf), &n, (const unsigned char *)b64, strlen(b64)) != 0 || upload.size() + n > SAVER_BYTES)
        return false;
    upload.insert(upload.end(), buf, buf + n);
    return true;
#else
    return false;
#endif
}

uint32_t saverImageReceived()
{
    return upload.size();
}

bool saverImageFinish(std::string &err)
{
    if (!uploading || upload.size() != SAVER_BYTES) {
        err = "Bild unvollständig (" + std::to_string(upload.size()) + " von " + std::to_string(SAVER_BYTES) + " Byte)";
        return false;
    }
    uploading = false;
#ifdef FSCom
    {
        concurrency::LockGuard g(spiLock);
        FSCom.mkdir("/kira");
        File f = FSCom.open(PATH, FILE_O_WRITE);
        if (!f) {
            err = "Bild konnte nicht gespeichert werden";
            return false;
        }
        f.write(upload.data(), upload.size());
        f.close();
    }
#endif
    std::vector<uint8_t>().swap(upload);
    saverRev++;
    return true;
}

void saverImageRemove()
{
#ifdef FSCom
    concurrency::LockGuard g(spiLock);
    FSCom.remove(PATH);
#endif
    saverRev++;
}
} // namespace ThinkKira
#endif
