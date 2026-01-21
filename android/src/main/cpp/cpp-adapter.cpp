#include <jni.h>
#include "purvinativeOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::purvinative::initialize(vm);
}
