// Casa di Datça "Toskana film" renk düzeltmesi: sıcak, hafif soluk, yumuşak siyahlar.
// Kullanım: grade <girdi> <çıktı> <genişlik> <yükseklik> [odakX 0..1] [odakY 0..1] [sıcaklık=1]
// Derleme: swiftc -O tools/grade.swift -o tools/.grade-bin
import Foundation
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
guard a.count >= 5 else { print("usage: grade in out W H [fx fy warmth]"); exit(1) }
let inURL = URL(fileURLWithPath: a[1]), outURL = URL(fileURLWithPath: a[2])
let W = CGFloat(Double(a[3])!), H = CGFloat(Double(a[4])!)
let fx = CGFloat(a.count > 5 ? Double(a[5])! : 0.5), fy = CGFloat(a.count > 6 ? Double(a[6])! : 0.5)
let warmth = CGFloat(a.count > 7 ? Double(a[7])! : 1.0)

let ctx = CIContext(options: [.workingColorSpace: CGColorSpace(name: CGColorSpace.sRGB)!])
guard var img = CIImage(contentsOf: inURL, options: [.applyOrientationProperty: true]) else { print("read fail"); exit(2) }

func apply(_ name: String, _ params: [String: Any]) {
  guard let f = CIFilter(name: name) else { return }
  f.setValue(img, forKey: kCIInputImageKey)
  for (k, v) in params { f.setValue(v, forKey: k) }
  img = f.outputImage!
}

// 1) Gölgeleri aç, parlakları yumuşat
apply("CIHighlightShadowAdjust", ["inputShadowAmount": 0.25, "inputHighlightAmount": 0.85])
// 2) Sıcaklık: altın saat
apply("CITemperatureAndTint", [
  "inputNeutral": CIVector(x: 6500, y: 0),
  "inputTargetNeutral": CIVector(x: 6500 - 900 * warmth, y: 6),
])
// 3) Doygunluğu düşür, kontrastı hafif azalt
apply("CIColorControls", ["inputSaturation": 0.80, "inputContrast": 0.96, "inputBrightness": 0.0])
// 4) Soluk film eğrisi: siyahları kaldır, beyazları hafif bastır
apply("CIToneCurve", [
  "inputPoint0": CIVector(x: 0.0, y: 0.06),
  "inputPoint1": CIVector(x: 0.25, y: 0.26),
  "inputPoint2": CIVector(x: 0.5, y: 0.51),
  "inputPoint3": CIVector(x: 0.75, y: 0.75),
  "inputPoint4": CIVector(x: 1.0, y: 0.95),
])
// 5) Gölgelere hafif zeytin, parlaklara krem: renk matrisi ile ince ton
apply("CIColorMatrix", [
  "inputRVector": CIVector(x: 1.0, y: 0.02, z: 0, w: 0),
  "inputGVector": CIVector(x: 0.0, y: 1.0, z: 0.0, w: 0),
  "inputBVector": CIVector(x: 0.0, y: 0.02, z: 0.92, w: 0),
  "inputBiasVector": CIVector(x: 0.012, y: 0.008, z: 0.0, w: 0),
])

// 6) Kırp (cover) + Lanczos küçültme
let ext = img.extent
let target = W / H
var cw = ext.width, ch = ext.height
if cw / ch > target { cw = ch * target } else { ch = cw / target }
let cx = ext.minX + (ext.width - cw) * fx
let cy = ext.minY + (ext.height - ch) * (1 - fy)
img = img.cropped(to: CGRect(x: cx, y: cy, width: cw, height: ch)).transformed(by: CGAffineTransform(translationX: -cx, y: -cy))
let scale = min(1, W / cw)
apply("CILanczosScaleTransform", [kCIInputScaleKey: scale, kCIInputAspectRatioKey: 1.0])
apply("CISharpenLuminance", ["inputSharpness": 0.25])

let out = img.cropped(to: CGRect(x: 0, y: 0, width: floor(img.extent.width), height: floor(img.extent.height)))
guard let cg = ctx.createCGImage(out, from: out.extent) else { print("render fail"); exit(3) }
let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, cg, [kCGImageDestinationLossyCompressionQuality: 0.8, kCGImagePropertyOrientation: 1] as CFDictionary)
CGImageDestinationFinalize(dest)
print("ok \(cg.width)x\(cg.height)")
