package com.margelo.nitro.purvinative
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class PurviNative : HybridPurviNativeSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
