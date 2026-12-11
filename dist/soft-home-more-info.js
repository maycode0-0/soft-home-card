/* Soft Home More Info v1.6.0 | Optional global entity dialogs | No runtime dependencies */
(() => {
'use strict';
// Generated from assets/devices. Do not edit by hand.
const ART = {"washing_machine":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"198\" rx=\"76\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><g transform=\"translate(0 0) scale(1)\"><rect x=\"94\" y=\"13\" width=\"134\" height=\"179\" rx=\"18\" fill=\"url(#side)\" stroke=\"#BACADD\" /><rect x=\"89\" y=\"9\" width=\"134\" height=\"179\" rx=\"18\" fill=\"url(#enamel)\" stroke=\"#CBD7E5\" /><rect x=\"99\" y=\"21\" width=\"29\" height=\"10\" rx=\"4\" fill=\"#D4DEE8\"  /><rect x=\"145\" y=\"19\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#203149\"  /><text x=\"170\" y=\"29\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#F5F9FF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><ellipse cx=\"207\" cy=\"26\" rx=\"7\" ry=\"7\" fill=\"url(#metal)\" /><g transform=\"translate(202 22) scale(0.42)\"><g transform=\"translate(0 0) scale(1)\"><path d=\"M8 3 A8 8 0 1 0 16 3\" fill=\"none\" stroke=\"#6F87A5\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><line x1=\"12\" y1=\"0\" x2=\"12\" y2=\"9\" stroke=\"#6F87A5\" stroke-width=\"1.8\" stroke-linecap=\"round\" /></g></g><ellipse cx=\"156\" cy=\"108\" rx=\"51\" ry=\"52\" fill=\"#BFCEDC\" /><ellipse cx=\"156\" cy=\"106\" rx=\"49\" ry=\"50\" fill=\"url(#enamel)\" /><ellipse cx=\"156\" cy=\"106\" rx=\"42\" ry=\"43\" fill=\"url(#blue)\" /><ellipse cx=\"156\" cy=\"106\" rx=\"38\" ry=\"39\" fill=\"#F7FAFD\" /><ellipse cx=\"156\" cy=\"106\" rx=\"34\" ry=\"35\" fill=\"url(#glass)\" /><g class=\"motion-drum\"><circle cx=\"156\" cy=\"106\" r=\"34\" fill=\"none\"/><path d=\"M137 105 Q143 89 156 96 L160 112 L146 120 Z\" fill=\"#E7B85D\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M155 115 Q160 99 170 111 L177 126 L154 133 Z\" fill=\"#69A7E4\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M137 126 L141 113 L153 115 L158 130 Z\" fill=\"#E38F81\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><path d=\"M131 82 Q146 68 166 75\" fill=\"none\" stroke=\"#C9E2FC\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".38\"/><path d=\"M110 91 A49 49 0 0 1 187 70\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"201\" y=\"93\" width=\"6\" height=\"22\" rx=\"3\" fill=\"url(#metal)\"  /><line x1=\"103\" y1=\"167\" x2=\"208\" y2=\"167\" stroke=\"#D3DEEB\" stroke-width=\"1\" stroke-linecap=\"round\" /><rect x=\"105\" y=\"188\" width=\"13\" height=\"6\" rx=\"3\" fill=\"#AEBED0\"  /><rect x=\"196\" y=\"188\" width=\"13\" height=\"6\" rx=\"3\" fill=\"#AEBED0\"  /></g></g></svg>","dryer":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"198\" rx=\"76\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><g transform=\"translate(0 0) scale(1)\"><rect x=\"94\" y=\"13\" width=\"134\" height=\"179\" rx=\"18\" fill=\"url(#side)\" stroke=\"#BACADD\" /><rect x=\"89\" y=\"9\" width=\"134\" height=\"179\" rx=\"18\" fill=\"url(#enamel)\" stroke=\"#CBD7E5\" /><rect x=\"99\" y=\"21\" width=\"29\" height=\"10\" rx=\"4\" fill=\"#D4DEE8\"  /><rect x=\"145\" y=\"19\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#203149\"  /><text x=\"170\" y=\"29\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#F5F9FF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><ellipse cx=\"207\" cy=\"26\" rx=\"7\" ry=\"7\" fill=\"url(#metal)\" /><g transform=\"translate(202 22) scale(0.42)\"><g transform=\"translate(0 0) scale(1)\"><path d=\"M8 3 A8 8 0 1 0 16 3\" fill=\"none\" stroke=\"#6F87A5\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><line x1=\"12\" y1=\"0\" x2=\"12\" y2=\"9\" stroke=\"#6F87A5\" stroke-width=\"1.8\" stroke-linecap=\"round\" /></g></g><ellipse cx=\"156\" cy=\"108\" rx=\"51\" ry=\"52\" fill=\"#BFCEDC\" /><ellipse cx=\"156\" cy=\"106\" rx=\"49\" ry=\"50\" fill=\"url(#enamel)\" /><ellipse cx=\"156\" cy=\"106\" rx=\"42\" ry=\"43\" fill=\"url(#warm)\" /><ellipse cx=\"156\" cy=\"106\" rx=\"38\" ry=\"39\" fill=\"#F7FAFD\" /><ellipse cx=\"156\" cy=\"106\" rx=\"34\" ry=\"35\" fill=\"url(#glass)\" /><g class=\"motion-drum\"><circle cx=\"156\" cy=\"106\" r=\"34\" fill=\"none\"/><path d=\"M134 112 Q143 99 151 110 T174 109 L172 128 Q151 139 135 126 Z\" fill=\"#CFB38E\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"motion-steam\" transform=\"translate(144 83) scale(1)\"><path d=\"M0 26 C-9 17 9 11 0 1\" fill=\"none\" stroke=\"#E7B77A\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13 26 C4 17 22 11 13 1\" fill=\"none\" stroke=\"#E7B77A\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M26 26 C17 17 35 11 26 1\" fill=\"none\" stroke=\"#E7B77A\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><path d=\"M131 82 Q146 68 166 75\" fill=\"none\" stroke=\"#C9E2FC\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".38\"/><path d=\"M110 91 A49 49 0 0 1 187 70\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"201\" y=\"93\" width=\"6\" height=\"22\" rx=\"3\" fill=\"url(#metal)\"  /><line x1=\"103\" y1=\"167\" x2=\"208\" y2=\"167\" stroke=\"#D3DEEB\" stroke-width=\"1\" stroke-linecap=\"round\" /><rect x=\"105\" y=\"188\" width=\"13\" height=\"6\" rx=\"3\" fill=\"#AEBED0\"  /><rect x=\"196\" y=\"188\" width=\"13\" height=\"6\" rx=\"3\" fill=\"#AEBED0\"  /></g></g></svg>","projector":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g transform=\"translate(0 -14)\"><ellipse cx=\"163\" cy=\"188\" rx=\"100\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"54\" y=\"80\" width=\"208\" height=\"91\" rx=\"23\" fill=\"url(#side)\" stroke=\"#B8C9DC\" /><path d=\"M63 73 Q66 62 83 62 H236 Q250 62 253 76 L261 97 H55 Z\" fill=\"url(#enamel)\" stroke=\"#D2DDE8\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"51\" y=\"83\" width=\"206\" height=\"83\" rx=\"21\" fill=\"url(#enamel)\" stroke=\"#CAD7E6\" /><rect x=\"66\" y=\"107\" width=\"77\" height=\"34\" rx=\"8\" fill=\"#D8E2ED\"  /><line x1=\"74\" y1=\"113\" x2=\"74\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"82\" y1=\"113\" x2=\"82\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"90\" y1=\"113\" x2=\"90\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"98\" y1=\"113\" x2=\"98\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"106\" y1=\"113\" x2=\"106\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"114\" y1=\"113\" x2=\"114\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"122\" y1=\"113\" x2=\"122\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"130\" y1=\"113\" x2=\"130\" y2=\"136\" stroke=\"#A4B7CC\" stroke-width=\"2\" stroke-linecap=\"round\" /><ellipse cx=\"206\" cy=\"123\" rx=\"37\" ry=\"36\" fill=\"url(#metal)\" /><ellipse cx=\"206\" cy=\"123\" rx=\"31\" ry=\"30\" fill=\"#1D304B\" /><ellipse cx=\"206\" cy=\"123\" rx=\"25\" ry=\"24\" fill=\"url(#blue)\" /><ellipse cx=\"206\" cy=\"123\" rx=\"19\" ry=\"18\" fill=\"url(#glass)\" /><ellipse class=\"motion-glow\" cx=\"199\" cy=\"115\" rx=\"8\" ry=\"7\" fill=\"#A1D7FF\" opacity=\".55\"/><ellipse cx=\"214\" cy=\"131\" rx=\"3\" ry=\"3\" fill=\"#72B6F4\" /><ellipse class=\"motion-led\" cx=\"157\" cy=\"104\" rx=\"2\" ry=\"2\" fill=\"#53A98C\" /><rect x=\"80\" y=\"168\" width=\"24\" height=\"8\" rx=\"4\" fill=\"#B1C1D3\"  /><rect x=\"209\" y=\"168\" width=\"24\" height=\"8\" rx=\"4\" fill=\"#B1C1D3\"  /><ellipse cx=\"144\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"149\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"154\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"159\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"164\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"169\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"174\" cy=\"75\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /></g></svg>","projector_lift":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"198\" rx=\"76\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"92\" y=\"9\" width=\"139\" height=\"13\" rx=\"5\" fill=\"url(#side)\"  /><rect x=\"86\" y=\"4\" width=\"139\" height=\"13\" rx=\"5\" fill=\"url(#enamel)\" stroke=\"#C8D7E6\" /><g transform=\"translate(0 0) scale(1)\"><path d=\"M111 28 L196 72 L111 115 L196 150\" fill=\"none\" stroke=\"#9FB2C7\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M196 28 L111 72 L196 115 L111 150\" fill=\"none\" stroke=\"#F9FBFE\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"111\" cy=\"28\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"196\" cy=\"72\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"111\" cy=\"115\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"196\" cy=\"150\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /></g><g transform=\"translate(8 0) scale(1)\"><path d=\"M111 28 L196 72 L111 115 L196 150\" fill=\"none\" stroke=\"#9FB2C7\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M196 28 L111 72 L196 115 L111 150\" fill=\"none\" stroke=\"#F9FBFE\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"111\" cy=\"28\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"196\" cy=\"72\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"111\" cy=\"115\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /><ellipse cx=\"196\" cy=\"150\" rx=\"4\" ry=\"4\" fill=\"#7C94AE\" /></g><path d=\"M81 147 H232 L244 163 H68 Z\" fill=\"url(#side)\" stroke=\"#ACBFD3\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"68\" y=\"161\" width=\"177\" height=\"11\" rx=\"4\" fill=\"url(#enamel)\" stroke=\"#BDCCDC\" /><g transform=\"translate(0 0) scale(1)\"><rect x=\"102\" y=\"136\" width=\"115\" height=\"26\" rx=\"9\" fill=\"url(#enamel)\" stroke=\"#B7C9DD\" /><ellipse cx=\"194\" cy=\"149\" rx=\"13\" ry=\"11\" fill=\"#27466C\" /><ellipse cx=\"194\" cy=\"149\" rx=\"8\" ry=\"7\" fill=\"url(#blue)\" /><ellipse cx=\"114\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"119\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"124\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"129\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"134\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"139\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"144\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"149\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"154\" cy=\"148\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /></g><line class=\"motion-travel\" x1=\"267\" y1=\"36\" x2=\"267\" y2=\"151\" stroke=\"#B7CDE8\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-dasharray=\"4 5\"/><path d=\"M262 41 L267 35 L272 41 M262 146 L267 152 L272 146\" fill=\"none\" stroke=\"#3F86DF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></svg>","screen":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"201\" rx=\"99\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"44\" y=\"18\" width=\"241\" height=\"14\" rx=\"6\" fill=\"url(#side)\"  /><rect x=\"40\" y=\"13\" width=\"240\" height=\"14\" rx=\"6\" fill=\"url(#enamel)\" stroke=\"#C0D0E0\" /><rect x=\"53\" y=\"27\" width=\"215\" height=\"145\" rx=\"2\" fill=\"#AABED2\"  /><rect x=\"58\" y=\"29\" width=\"205\" height=\"137\" rx=\"1\" fill=\"#F7FAFE\"  /><rect x=\"62\" y=\"33\" width=\"197\" height=\"129\" rx=\"0\" fill=\"url(#dark)\"  /><path d=\"M62 121 L109 78 L150 123 L195 62 L259 128 V162 H62 Z\" fill=\"#578BB7\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M62 141 L121 111 L178 148 L228 111 L259 137 V162 H62 Z\" fill=\"#8FB9D7\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"220\" cy=\"60\" rx=\"12\" ry=\"12\" fill=\"#D3E8F7\" /><path d=\"M62 149 Q139 131 259 150 V162 H62 Z\" fill=\"#C5DCEB\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"47\" y=\"170\" width=\"227\" height=\"9\" rx=\"4\" fill=\"url(#enamel)\" stroke=\"#C2D0E0\" /><line x1=\"161\" y1=\"179\" x2=\"161\" y2=\"194\" stroke=\"#9CB0C6\" stroke-width=\"2\" stroke-linecap=\"round\" /><rect x=\"152\" y=\"191\" width=\"18\" height=\"5\" rx=\"2\" fill=\"#BCCADA\"  /><g class=\"motion-screen-guide\"><path class=\"motion-travel\" d=\"M283 40v122\" fill=\"none\" stroke=\"#3f86df\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"3 6\"/></g></g></svg>","air_conditioner":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"191\" rx=\"93\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><path class=\"motion-air-glow\" d=\"M62 112 L46 192 H273 L254 112 Z\" fill=\"url(#coolbeam)\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"35\" y=\"49\" width=\"257\" height=\"70\" rx=\"19\" fill=\"url(#side)\" stroke=\"#C0CEDF\" /><rect x=\"29\" y=\"42\" width=\"258\" height=\"70\" rx=\"20\" fill=\"url(#enamel)\" stroke=\"#C7D6E5\" /><path d=\"M43 91 Q157 107 274 91\" fill=\"none\" stroke=\"#C5D1E0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51 100 Q158 113 267 100 L260 115 Q160 128 57 114 Z\" fill=\"url(#dark)\" stroke=\"#B5C8DC\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><line x1=\"70\" y1=\"111\" x2=\"251\" y2=\"112\" stroke=\"#92A9C1\" stroke-width=\"2\" stroke-linecap=\"round\" /><text x=\"241\" y=\"74\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"18\" font-weight=\"400\" fill=\"#7F9BB8\" text-anchor=\"middle\"  data-readout=\"0\">—</text><ellipse cx=\"266\" cy=\"71\" rx=\"2\" ry=\"2\" fill=\"#53A98C\" /><ellipse cx=\"62\" cy=\"69\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"67\" cy=\"69\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"72\" cy=\"69\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"77\" cy=\"69\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"82\" cy=\"69\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><path class=\"motion-flow\" style=\"--motion-delay:0.0s\" d=\"M95 136 C83 148 105 159 94 177\" fill=\"none\" stroke=\"#7FB5EE\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".65\"/><path class=\"motion-flow\" style=\"--motion-delay:-0.55s\" d=\"M159 136 C147 148 169 159 158 177\" fill=\"none\" stroke=\"#7FB5EE\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".65\"/><path class=\"motion-flow\" style=\"--motion-delay:-1.1s\" d=\"M222 136 C210 148 232 159 221 177\" fill=\"none\" stroke=\"#7FB5EE\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".65\"/></g></svg>","refrigerator":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"200\" rx=\"62\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"106\" y=\"7\" width=\"116\" height=\"185\" rx=\"13\" fill=\"url(#side)\" stroke=\"#B5C6D9\" /><rect x=\"98\" y=\"3\" width=\"114\" height=\"185\" rx=\"12\" fill=\"url(#enamel)\" stroke=\"#C3D1E1\" /><line x1=\"156\" y1=\"10\" x2=\"156\" y2=\"117\" stroke=\"#C3D2E1\" stroke-width=\"1.5\" stroke-linecap=\"round\" /><line x1=\"100\" y1=\"121\" x2=\"211\" y2=\"121\" stroke=\"#B9C9DC\" stroke-width=\"2\" stroke-linecap=\"round\" /><line x1=\"100\" y1=\"157\" x2=\"211\" y2=\"157\" stroke=\"#C7D3E1\" stroke-width=\"1.5\" stroke-linecap=\"round\" /><rect x=\"145\" y=\"39\" width=\"3\" height=\"42\" rx=\"1.5\" fill=\"#A3B6CC\"  /><rect x=\"163\" y=\"39\" width=\"3\" height=\"42\" rx=\"1.5\" fill=\"#A3B6CC\"  /><rect x=\"140\" y=\"130\" width=\"34\" height=\"3\" rx=\"1.5\" fill=\"#B2C3D7\"  /><rect x=\"140\" y=\"165\" width=\"34\" height=\"3\" rx=\"1.5\" fill=\"#B2C3D7\"  /><rect class=\"motion-glow\" x=\"177\" y=\"32\" width=\"21\" height=\"35\" rx=\"5\" fill=\"#DAE7F4\"  /><text x=\"188\" y=\"47\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#3F86DF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><text x=\"188\" y=\"59\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"7\" font-weight=\"400\" fill=\"#7C92AF\" text-anchor=\"middle\"  data-readout=\"1\">—</text><line x1=\"105\" y1=\"17\" x2=\"105\" y2=\"107\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" /><rect x=\"110\" y=\"188\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#A1B3C8\"  /><rect x=\"190\" y=\"188\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#A1B3C8\"  /></g></svg>","integrated_stove":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"201\" rx=\"91\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"67\" y=\"55\" width=\"190\" height=\"19\" rx=\"8\" fill=\"url(#side)\"  /><rect x=\"61\" y=\"51\" width=\"190\" height=\"18\" rx=\"7\" fill=\"url(#enamel)\" stroke=\"#B8CADD\" /><path d=\"M84 60 L74 29 Q76 20 84 20 H231 Q239 20 241 29 L230 60 Z\" fill=\"url(#dark)\" stroke=\"#A8BDD2\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><line x1=\"93\" y1=\"30\" x2=\"221\" y2=\"30\" stroke=\"#718AA6\" stroke-width=\"2\" stroke-linecap=\"round\" /><path d=\"M70 92 L85 70 H231 L246 92 Z\" fill=\"url(#dark)\" stroke=\"#C3D3E3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"115\" cy=\"82\" rx=\"24\" ry=\"7\" fill=\"#101D2E\" /><ellipse cx=\"115\" cy=\"81\" rx=\"16\" ry=\"5\" fill=\"none\" stroke=\"#69B5FF\" stroke-width=\"3\"/><ellipse cx=\"204\" cy=\"82\" rx=\"24\" ry=\"7\" fill=\"#101D2E\" /><ellipse cx=\"204\" cy=\"82\" rx=\"16\" ry=\"5\" fill=\"none\" stroke=\"#71889F\" stroke-width=\"2\"/><rect x=\"67\" y=\"91\" width=\"182\" height=\"102\" rx=\"10\" fill=\"url(#enamel)\" stroke=\"#B9CADD\" /><rect x=\"77\" y=\"102\" width=\"162\" height=\"17\" rx=\"4\" fill=\"#283F59\"  /><text x=\"159\" y=\"114\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#D6E7FF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><rect x=\"78\" y=\"128\" width=\"160\" height=\"53\" rx=\"6\" fill=\"url(#dark)\"  /><rect x=\"92\" y=\"134\" width=\"132\" height=\"4\" rx=\"2\" fill=\"url(#metal)\"  /><rect x=\"92\" y=\"146\" width=\"132\" height=\"26\" rx=\"3\" fill=\"#415870\"  /><line x1=\"102\" y1=\"151\" x2=\"108\" y2=\"167\" stroke=\"#7B91A6\" stroke-width=\"1\" stroke-linecap=\"round\" /><line x1=\"136\" y1=\"151\" x2=\"142\" y2=\"167\" stroke=\"#7B91A6\" stroke-width=\"1\" stroke-linecap=\"round\" /><line x1=\"170\" y1=\"151\" x2=\"176\" y2=\"167\" stroke=\"#7B91A6\" stroke-width=\"1\" stroke-linecap=\"round\" /><line x1=\"204\" y1=\"151\" x2=\"210\" y2=\"167\" stroke=\"#7B91A6\" stroke-width=\"1\" stroke-linecap=\"round\" /><rect x=\"80\" y=\"194\" width=\"18\" height=\"5\" rx=\"2\" fill=\"#9EAFBF\"  /><rect x=\"219\" y=\"194\" width=\"18\" height=\"5\" rx=\"2\" fill=\"#9EAFBF\"  /><g fill=\"none\" stroke=\"#a3c6eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path class=\"motion-exhaust\" d=\"M131 49c-8-8 8-13 0-21\"/><path class=\"motion-exhaust\" style=\"--motion-delay:-1s\" d=\"M160 49c-8-8 8-13 0-21\"/><path class=\"motion-exhaust\" style=\"--motion-delay:-2s\" d=\"M189 49c-8-8 8-13 0-21\"/></g></g></svg>","water_heater":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"161\" cy=\"186\" rx=\"99\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"50\" y=\"45\" width=\"223\" height=\"91\" rx=\"35\" fill=\"url(#side)\" stroke=\"#BACADA\" /><rect x=\"43\" y=\"39\" width=\"220\" height=\"90\" rx=\"35\" fill=\"url(#enamel)\" stroke=\"#C5D5E5\" /><ellipse cx=\"245\" cy=\"83\" rx=\"15\" ry=\"35\" fill=\"url(#side)\" /><ellipse cx=\"245\" cy=\"83\" rx=\"11\" ry=\"31\" fill=\"url(#enamel)\" /><rect class=\"motion-glow\" x=\"135\" y=\"68\" width=\"60\" height=\"29\" rx=\"10\" fill=\"#D4E0EE\"  /><text x=\"165\" y=\"89\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"19\" font-weight=\"500\" fill=\"#3F86DF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><ellipse cx=\"119\" cy=\"78\" rx=\"2\" ry=\"2\" fill=\"#53A98C\" /><line x1=\"111\" y1=\"129\" x2=\"111\" y2=\"166\" stroke=\"#B2C2D3\" stroke-width=\"7\" stroke-linecap=\"round\" /><line x1=\"207\" y1=\"129\" x2=\"207\" y2=\"166\" stroke=\"#B2C2D3\" stroke-width=\"7\" stroke-linecap=\"round\" /><line x1=\"111\" y1=\"154\" x2=\"111\" y2=\"169\" stroke=\"#71A6DB\" stroke-width=\"7\" stroke-linecap=\"round\" /><line x1=\"207\" y1=\"154\" x2=\"207\" y2=\"169\" stroke=\"#DDA177\" stroke-width=\"7\" stroke-linecap=\"round\" /><path d=\"M111 170 V184 M207 170 V184\" fill=\"none\" stroke=\"#A8BACD\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"84\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"89\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"94\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"99\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"104\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"109\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"114\" cy=\"82\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /></g></svg>","floor_heating":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g transform=\"translate(0 -18)\"><ellipse cx=\"160\" cy=\"195\" rx=\"100\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><path d=\"M49 115 L165 58 L277 116 L160 178 Z\" fill=\"#BBCDDE\" stroke=\"#A3B9D0\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M49 115 V130 L160 194 L160 178 Z\" fill=\"#D0DCE8\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M160 178 L277 116 V132 L160 194 Z\" fill=\"#ADBED2\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M67 115 L165 69 L260 117 L160 166 Z\" fill=\"#E7DDD0\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88 114 L164 79 L240 117 L220 127 L163 98 L126 115 L163 134 L183 125 M107 123 L161 151 L202 132\" fill=\"none\" stroke=\"#EA9D61\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88 114 L164 79 L240 117\" fill=\"none\" stroke=\"#FFD7A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"motion-steam\" transform=\"translate(152 24)\"><path d=\"M0 26 C-9 17 9 11 0 1\" fill=\"none\" stroke=\"#E6AB76\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13 26 C4 17 22 11 13 1\" fill=\"none\" stroke=\"#E6AB76\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M26 26 C17 17 35 11 26 1\" fill=\"none\" stroke=\"#E6AB76\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></g></svg>","wall_light":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\">\n  <defs>\n    <linearGradient id=\"wall-metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#8298AF\"/><stop offset=\".45\" stop-color=\"#526B85\"/><stop offset=\"1\" stop-color=\"#314A65\"/></linearGradient>\n    <linearGradient id=\"wall-roof\" x2=\".85\" y2=\"1\"><stop stop-color=\"#B6C7D9\"/><stop offset=\".4\" stop-color=\"#68829C\"/><stop offset=\"1\" stop-color=\"#354E69\"/></linearGradient>\n    <linearGradient id=\"wall-mount\" x2=\"1\" y2=\".7\"><stop stop-color=\"#F8FBFF\"/><stop offset=\".5\" stop-color=\"#DCE6F1\"/><stop offset=\"1\" stop-color=\"#AEC1D6\"/></linearGradient>\n    <linearGradient id=\"wall-glass\" x2=\"1\" y2=\".7\"><stop stop-color=\"#F6D9A5\"/><stop offset=\".38\" stop-color=\"#FFF9E8\"/><stop offset=\".65\" stop-color=\"#FFF1CE\"/><stop offset=\"1\" stop-color=\"#EBC68B\"/></linearGradient>\n    <radialGradient id=\"wall-halo\"><stop stop-color=\"#FFE8B2\" stop-opacity=\".72\"/><stop offset=\".55\" stop-color=\"#FFE5AD\" stop-opacity=\".26\"/><stop offset=\"1\" stop-color=\"#FFE5AD\" stop-opacity=\"0\"/></radialGradient>\n    <filter id=\"wall-soft\" x=\"-35%\" y=\"-25%\" width=\"175%\" height=\"160%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".2\"/></filter>\n  </defs>\n  <ellipse class=\"motion-glow\" cx=\"179\" cy=\"131\" rx=\"76\" ry=\"69\" fill=\"url(#wall-halo)\"/>\n  <ellipse cx=\"165\" cy=\"194\" rx=\"67\" ry=\"5\" fill=\"#7F96B2\" opacity=\".12\"/>\n  <g filter=\"url(#wall-soft)\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M104 78 112 73 124 79V138L116 145 104 138Z\" fill=\"#A5B9CF\" stroke=\"#94ABC3\"/>\n    <rect x=\"100\" y=\"77\" width=\"17\" height=\"65\" rx=\"7\" fill=\"url(#wall-mount)\" stroke=\"#BACCDD\"/>\n    <path d=\"M104 85V133\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\".8\"/>\n    <circle cx=\"109\" cy=\"87\" r=\"1.7\" fill=\"#94ABC3\"/>\n    <circle cx=\"109\" cy=\"132\" r=\"1.7\" fill=\"#94ABC3\"/>\n    <path d=\"M116 113C121 101 119 79 127 57 136 31 165 22 183 35 198 46 190 65 178 59 168 54 174 42 182 46\" fill=\"none\" stroke=\"#344D67\" stroke-width=\"6\"/>\n    <path d=\"M117 109C122 95 122 76 130 57 140 34 165 27 180 37\" fill=\"none\" stroke=\"#91A9C0\" stroke-width=\"1.6\"/>\n    <path d=\"M181 59V71\" fill=\"none\" stroke=\"#526B85\" stroke-width=\"5\"/>\n    <path d=\"M181 68C178 82 165 92 146 99H216C197 92 185 82 181 68Z\" fill=\"url(#wall-roof)\" stroke=\"#405A75\" stroke-width=\"1.5\"/>\n    <path d=\"M177 78C173 88 164 94 155 97\" fill=\"none\" stroke=\"#C4D4E3\" stroke-width=\"1.5\" opacity=\".85\"/>\n    <path d=\"M152 103H210L205 163H157Z\" fill=\"url(#wall-glass)\" stroke=\"#7890A7\" stroke-width=\"1.2\"/>\n    <path d=\"M161 107 164 158H176V107Z\" fill=\"#FFFFFF\" opacity=\".32\"/>\n    <rect x=\"176\" y=\"119\" width=\"12\" height=\"35\" rx=\"6\" fill=\"#FFFCED\"/>\n    <path d=\"M179 123V147\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\"/>\n    <path d=\"M150 103 155 165M163 104 166 165M198 104 195 165M211 103 206 165\" fill=\"none\" stroke=\"url(#wall-metal)\" stroke-width=\"3.5\"/>\n    <path d=\"M156 136H206\" fill=\"none\" stroke=\"#70869A\" stroke-width=\"1.5\" opacity=\".85\"/>\n    <path d=\"M146 98H216V104H146Z\" fill=\"url(#wall-metal)\"/>\n    <path d=\"M148 99H214\" fill=\"none\" stroke=\"#ACC0D2\" stroke-width=\"1.3\"/>\n    <path d=\"M153 163H208L213 169V174H148V169Z\" fill=\"url(#wall-metal)\" stroke=\"#4E6780\"/>\n    <path d=\"M153 167H208\" fill=\"none\" stroke=\"#A0B6CC\" stroke-width=\"1.3\"/>\n    <path d=\"M173 174H188L183 182H178Z\" fill=\"url(#wall-metal)\"/>\n  </g>\n</svg>","spotlight":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><path class=\"motion-glow\" d=\"M134 118 L108 200 H247 L174 106 Z\" fill=\"url(#beam)\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"95\" y=\"16\" width=\"141\" height=\"10\" rx=\"5\" fill=\"url(#side)\"  /><rect x=\"88\" y=\"11\" width=\"141\" height=\"9\" rx=\"4\" fill=\"url(#enamel)\" stroke=\"#C4D3E4\" /><rect x=\"152\" y=\"23\" width=\"16\" height=\"33\" rx=\"5\" fill=\"url(#metal)\"  /><g transform=\"translate(3 4) scale(1)\"><rect x=\"120\" y=\"49\" width=\"73\" height=\"75\" rx=\"20\" fill=\"url(#side)\" stroke=\"#BBCBDE\" /><rect x=\"113\" y=\"42\" width=\"73\" height=\"75\" rx=\"20\" fill=\"url(#enamel)\" stroke=\"#C3D3E4\" /><ellipse cx=\"150\" cy=\"112\" rx=\"34\" ry=\"16\" fill=\"url(#metal)\" /><ellipse cx=\"150\" cy=\"111\" rx=\"27\" ry=\"12\" fill=\"#687C94\" /><ellipse cx=\"150\" cy=\"111\" rx=\"21\" ry=\"8\" fill=\"#FFE8BC\" /><ellipse class=\"motion-glow\" cx=\"150\" cy=\"111\" rx=\"20\" ry=\"7\" fill=\"#FFE8BC\" filter=\"url(#glow)\"/></g><path d=\"M126 54 V91\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></svg>","downlight":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><path class=\"motion-glow\" d=\"M111 104 L71 200 H255 L212 104 Z\" fill=\"url(#beam)\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><ellipse cx=\"161\" cy=\"78\" rx=\"75\" ry=\"25\" fill=\"#B6C7D9\" /><rect x=\"87\" y=\"66\" width=\"149\" height=\"20\" rx=\"7\" fill=\"url(#side)\"  /><ellipse cx=\"161\" cy=\"66\" rx=\"75\" ry=\"25\" fill=\"url(#enamel)\" stroke=\"#C4D4E4\"/><ellipse cx=\"161\" cy=\"84\" rx=\"83\" ry=\"32\" fill=\"url(#enamel)\" stroke=\"#C9D7E5\"/><ellipse cx=\"161\" cy=\"86\" rx=\"66\" ry=\"24\" fill=\"#B7C8DA\" /><ellipse cx=\"161\" cy=\"88\" rx=\"53\" ry=\"17\" fill=\"#FFFFF7\" /><ellipse cx=\"161\" cy=\"88\" rx=\"47\" ry=\"14\" fill=\"#FFE9C3\" /><ellipse class=\"motion-glow\" cx=\"161\" cy=\"89\" rx=\"47\" ry=\"14\" fill=\"#FFF0CD\" filter=\"url(#glow)\"/><path d=\"M89 78 Q158 49 230 78\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></svg>","pendant_light":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs>\n <g data-art=\"chandelier\">\n  <ellipse cx=\"160\" cy=\"194\" rx=\"105\" ry=\"8\" fill=\"#8DA4BF\" opacity=\".10\"/>\n  <g class=\"motion-glow\" fill=\"#FFDA9C\" opacity=\".24\" filter=\"url(#glow)\">\n   <circle cx=\"118\" cy=\"81\" r=\"23\"/><circle cx=\"202\" cy=\"81\" r=\"23\"/>\n   <circle cx=\"60\" cy=\"116\" r=\"27\"/><circle cx=\"260\" cy=\"116\" r=\"27\"/>\n   <circle cx=\"110\" cy=\"155\" r=\"27\"/><circle cx=\"210\" cy=\"155\" r=\"27\"/>\n  </g>\n  <g filter=\"url(#soft)\">\n   <rect x=\"136\" y=\"5\" width=\"48\" height=\"9\" rx=\"4.5\" fill=\"url(#enamel)\" stroke=\"#BCCBDD\"/>\n   <path d=\"M160 14V112\" fill=\"none\" stroke=\"#ABBED2\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n   <path d=\"M159 15V108\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n   <g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M160 112C142 112 124 116 118 98M160 112C178 112 196 116 202 98M160 119C122 149 74 153 60 134M160 119C198 149 246 153 260 134M160 125C160 167 123 186 110 173M160 125C160 167 197 186 210 173\" stroke=\"#A9BCD1\" stroke-width=\"6\"/>\n    <path d=\"M160 111C142 111 124 115 118 97M160 111C178 111 196 115 202 97M160 118C122 148 74 152 60 133M160 118C198 148 246 152 260 133M160 124C160 166 123 185 110 172M160 124C160 166 197 185 210 172\" stroke=\"#F7FBFF\" stroke-width=\"3.2\"/>\n   </g>\n   <ellipse cx=\"160\" cy=\"112\" rx=\"15\" ry=\"6\" fill=\"url(#enamel)\" stroke=\"#BACADD\"/>\n   <path d=\"M146 112V124C146 133 174 133 174 124V112\" fill=\"url(#side)\" stroke=\"#B7C8DB\"/>\n   <ellipse cx=\"160\" cy=\"112\" rx=\"14\" ry=\"5\" fill=\"url(#enamel)\"/>\n   <g fill=\"url(#metal)\" stroke=\"#B2C4D7\" stroke-width=\".7\">\n    <rect x=\"112\" y=\"94\" width=\"12\" height=\"6\" rx=\"3\"/><rect x=\"196\" y=\"94\" width=\"12\" height=\"6\" rx=\"3\"/>\n    <rect x=\"53\" y=\"130\" width=\"14\" height=\"6\" rx=\"3\"/><rect x=\"253\" y=\"130\" width=\"14\" height=\"6\" rx=\"3\"/>\n    <rect x=\"103\" y=\"168\" width=\"14\" height=\"6\" rx=\"3\"/><rect x=\"203\" y=\"168\" width=\"14\" height=\"6\" rx=\"3\"/>\n   </g>\n   <g fill=\"url(#enamel)\" stroke=\"#C3D1E2\" stroke-width=\"1.1\">\n    <circle data-lamp=\"1\" cx=\"118\" cy=\"81\" r=\"16\"/><circle data-lamp=\"2\" cx=\"202\" cy=\"81\" r=\"16\"/>\n    <circle data-lamp=\"3\" cx=\"60\" cy=\"116\" r=\"19\"/><circle data-lamp=\"4\" cx=\"260\" cy=\"116\" r=\"19\"/>\n    <circle data-lamp=\"5\" cx=\"110\" cy=\"155\" r=\"19\"/><circle data-lamp=\"6\" cx=\"210\" cy=\"155\" r=\"19\"/>\n   </g>\n   <g fill=\"#FFF0CF\" opacity=\".62\">\n    <ellipse cx=\"118\" cy=\"86\" rx=\"10\" ry=\"8\"/><ellipse cx=\"202\" cy=\"86\" rx=\"10\" ry=\"8\"/>\n    <ellipse cx=\"60\" cy=\"122\" rx=\"12\" ry=\"9\"/><ellipse cx=\"260\" cy=\"122\" rx=\"12\" ry=\"9\"/>\n    <ellipse cx=\"110\" cy=\"161\" rx=\"12\" ry=\"9\"/><ellipse cx=\"210\" cy=\"161\" rx=\"12\" ry=\"9\"/>\n   </g>\n   <g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\".9\">\n    <path d=\"M108 76Q111 69 118 69M192 76Q195 69 202 69M48 112Q51 102 60 102M248 112Q251 102 260 102M98 151Q101 141 110 141M198 151Q201 141 210 141\"/>\n   </g>\n  </g>\n </g>\n</svg>","led_strip":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\">\n <defs>\n  <linearGradient id=\"strip-enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#FFFFFF\"/><stop offset=\".48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n  <linearGradient id=\"strip-light\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFF2D2\"/><stop offset=\".6\" stop-color=\"#FFE7B2\"/><stop offset=\"1\" stop-color=\"#FFF0CD\"/></linearGradient>\n  <filter id=\"strip-glow\" x=\"-20%\" y=\"-35%\" width=\"140%\" height=\"170%\"><feGaussianBlur stdDeviation=\"4\"/></filter>\n </defs>\n <ellipse cx=\"161\" cy=\"190\" rx=\"98\" ry=\"6\" fill=\"#7F96B2\" opacity=\".13\"/>\n <path class=\"motion-glow\" d=\"M219 153 C180 177 100 177 68 139 C30 94 104 52 173 67 C228 79 234 113 208 132 C188 147 136 145 111 129 C84 110 116 91 152 93 C206 95 203 126 163 125 C147 125 138 117 146 110\" fill=\"none\" stroke=\"#FFD992\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".45\" filter=\"url(#strip-glow)\"/>\n <path d=\"M219 153 C180 177 100 177 68 139 C30 94 104 52 173 67 C228 79 234 113 208 132 C188 147 136 145 111 129 C84 110 116 91 152 93 C206 95 203 126 163 125 C147 125 138 117 146 110\" transform=\"translate(0 4)\" fill=\"none\" stroke=\"#B8CADC\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n <path d=\"M219 153 C180 177 100 177 68 139 C30 94 104 52 173 67 C228 79 234 113 208 132 C188 147 136 145 111 129 C84 110 116 91 152 93 C206 95 203 126 163 125 C147 125 138 117 146 110\" fill=\"none\" stroke=\"url(#strip-light)\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n <path d=\"M219 153 C180 177 100 177 68 139 C30 94 104 52 173 67 C228 79 234 113 208 132 C188 147 136 145 111 129 C84 110 116 91 152 93 C206 95 203 126 163 125 C147 125 138 117 146 110\" fill=\"none\" stroke=\"#FFF9E9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".65\"/>\n <path d=\"M219 153 C224 150 227 150 232 150\" fill=\"none\" stroke=\"#AEBFD2\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n <rect x=\"230\" y=\"136\" width=\"52\" height=\"29\" rx=\"8\" fill=\"url(#strip-enamel)\" stroke=\"#BDCEE0\"/>\n <path d=\"M233 143 Q233 139 238 139 H273\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n <rect x=\"227\" y=\"147\" width=\"9\" height=\"6\" rx=\"2\" fill=\"#C3D0DF\"/>\n <circle cx=\"270\" cy=\"145\" r=\"2\" fill=\"#53A98C\"/>\n <g fill=\"#A2B2C5\"><circle cx=\"244\" cy=\"152\" r=\"1\"/><circle cx=\"249\" cy=\"152\" r=\"1\"/><circle cx=\"254\" cy=\"152\" r=\"1\"/><circle cx=\"259\" cy=\"152\" r=\"1\"/></g>\n</svg>","tea_machine":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"159\" cy=\"201\" rx=\"67\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"102\" y=\"74\" width=\"115\" height=\"119\" rx=\"11\" fill=\"url(#side)\" stroke=\"#B4C5D9\" /><rect x=\"96\" y=\"70\" width=\"115\" height=\"119\" rx=\"11\" fill=\"url(#enamel)\" stroke=\"#C2D0DF\" /><rect x=\"88\" y=\"65\" width=\"134\" height=\"14\" rx=\"5\" fill=\"url(#dark)\"  /><rect x=\"109\" y=\"85\" width=\"87\" height=\"89\" rx=\"6\" fill=\"#E0E8F1\"  /><line x1=\"117\" y1=\"91\" x2=\"117\" y2=\"167\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" /><rect x=\"184\" y=\"117\" width=\"4\" height=\"25\" rx=\"2\" fill=\"#9FB1C6\"  /><rect x=\"110\" y=\"49\" width=\"32\" height=\"15\" rx=\"4\" fill=\"#AFBDCA\"  /><path d=\"M114 49 V35 Q115 28 124 28 H137 V36 H124 V49\" fill=\"none\" stroke=\"#9AAFC6\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M164 35 Q161 44 161 62 H201 Q200 43 192 35 Z\" fill=\"url(#metal)\" stroke=\"#A8BCD0\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"171\" y=\"31\" width=\"19\" height=\"5\" rx=\"2\" fill=\"#A6B9CB\"  /><path d=\"M199 39 Q217 41 209 57 H202\" fill=\"none\" stroke=\"#9FB2C8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><rect x=\"153\" y=\"19\" width=\"57\" height=\"9\" rx=\"4\" fill=\"url(#enamel)\" stroke=\"#C4D3E4\" /><rect x=\"200\" y=\"23\" width=\"8\" height=\"43\" rx=\"3\" fill=\"url(#side)\"  /><text x=\"162\" y=\"72\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"7\" font-weight=\"500\" fill=\"#BADBFF\" text-anchor=\"middle\"  data-readout=\"0\">—</text><g class=\"motion-steam\" transform=\"translate(176 2) scale(1)\"><path d=\"M0 26 C-9 17 9 11 0 1\" fill=\"none\" stroke=\"#B2C4D8\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13 26 C4 17 22 11 13 1\" fill=\"none\" stroke=\"#B2C4D8\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M26 26 C17 17 35 11 26 1\" fill=\"none\" stroke=\"#B2C4D8\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></g></svg>","bathroom_mirror":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"200\" rx=\"68\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"98\" y=\"7\" width=\"136\" height=\"172\" rx=\"64\" fill=\"url(#side)\" stroke=\"#BECDDD\" /><rect x=\"90\" y=\"3\" width=\"136\" height=\"172\" rx=\"64\" fill=\"url(#enamel)\" stroke=\"#C4D3E3\" /><rect x=\"98\" y=\"11\" width=\"120\" height=\"156\" rx=\"56\" fill=\"url(#mirror)\" stroke=\"#F8FBFF\" /><rect class=\"motion-glow\" x=\"98\" y=\"11\" width=\"120\" height=\"156\" rx=\"56\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\"/><path d=\"M112 111 L190 33 M121 137 L204 54\" fill=\"none\" stroke=\"#F7FCFF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".4\"/><ellipse cx=\"160\" cy=\"143\" rx=\"9\" ry=\"9\" fill=\"#E2EDF5\" stroke=\"#F9FDFF\"/><g transform=\"translate(148 135) scale(1)\"><path d=\"M8 3 A8 8 0 1 0 16 3\" fill=\"none\" stroke=\"#86A4C0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><line x1=\"12\" y1=\"0\" x2=\"12\" y2=\"9\" stroke=\"#86A4C0\" stroke-width=\"1.8\" stroke-linecap=\"round\" /></g><rect x=\"84\" y=\"181\" width=\"151\" height=\"8\" rx=\"4\" fill=\"url(#enamel)\" stroke=\"#C3D3E3\" /></g></svg>","temperature_humidity":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs>\n <linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#E3EBF7\"/></linearGradient>\n <linearGradient id=\"enamel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.8\"><stop stop-color=\"#FFFFFF\"/><stop offset=\"0.48\" stop-color=\"#F3F7FC\"/><stop offset=\"1\" stop-color=\"#D5DFEC\"/></linearGradient>\n <linearGradient id=\"side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#DCE5EF\"/><stop offset=\"1\" stop-color=\"#B5C5D8\"/></linearGradient>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#A9BACD\"/><stop offset=\".3\" stop-color=\"#F5F9FE\"/><stop offset=\".6\" stop-color=\"#CCD8E5\"/><stop offset=\"1\" stop-color=\"#A9B9CC\"/></linearGradient>\n <linearGradient id=\"dark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#425974\"/><stop offset=\".5\" stop-color=\"#1D304B\"/><stop offset=\"1\" stop-color=\"#14243E\"/></linearGradient>\n <linearGradient id=\"blue\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#2267C8\"/><stop offset=\"1\" stop-color=\"#75B9FA\"/></linearGradient>\n <linearGradient id=\"warm\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#DC8A44\"/><stop offset=\"1\" stop-color=\"#F7D6A1\"/></linearGradient>\n <linearGradient id=\"beam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFDFAA\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFDC99\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"coolbeam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#9CC9FF\" stop-opacity=\".65\"/><stop offset=\"1\" stop-color=\"#A7D5FF\" stop-opacity=\"0\"/></linearGradient>\n <linearGradient id=\"mirror\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#BACEDF\"/><stop offset=\".5\" stop-color=\"#E5F0F7\"/><stop offset=\".65\" stop-color=\"#F5FAFE\"/><stop offset=\"1\" stop-color=\"#BDCDDF\"/></linearGradient>\n <linearGradient id=\"temperature\"><stop stop-color=\"#F0C080\"/><stop offset=\".45\" stop-color=\"#F6EFE3\"/><stop offset=\"1\" stop-color=\"#9FC8F7\"/></linearGradient>\n <radialGradient id=\"glass\"><stop stop-color=\"#477EAE\"/><stop offset=\".5\" stop-color=\"#294667\"/><stop offset=\"1\" stop-color=\"#14253E\"/></radialGradient>\n <radialGradient id=\"halo\"><stop stop-color=\"#FFFFFF\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"lift\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"7\" flood-color=\"#8098B6\" flood-opacity=\".2\"/><feDropShadow dx=\"-3\" dy=\"-3\" stdDeviation=\"4\" flood-color=\"#FFFFFF\" flood-opacity=\".9\"/></filter>\n <filter id=\"soft\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#6E87A6\" flood-opacity=\".23\"/></filter>\n <filter id=\"glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\"><feGaussianBlur stdDeviation=\"5\"/></filter>\n </defs><g><ellipse cx=\"160\" cy=\"191\" rx=\"67\" ry=\"7\" fill=\"#7F96B2\" opacity=\".16\"/><rect x=\"95\" y=\"37\" width=\"140\" height=\"132\" rx=\"28\" fill=\"url(#side)\" stroke=\"#C2D0E0\" /><rect x=\"88\" y=\"30\" width=\"140\" height=\"132\" rx=\"28\" fill=\"url(#enamel)\" stroke=\"#C2D2E3\" /><rect x=\"103\" y=\"47\" width=\"110\" height=\"92\" rx=\"15\" fill=\"#DCE7F1\"  /><rect x=\"107\" y=\"51\" width=\"102\" height=\"84\" rx=\"12\" fill=\"#EAF1F6\"  /><text x=\"158\" y=\"86\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"29\" font-weight=\"500\" fill=\"#597491\" text-anchor=\"middle\"  data-readout=\"0\">—</text><line x1=\"118\" y1=\"98\" x2=\"198\" y2=\"98\" stroke=\"#CAD8E5\" stroke-width=\"1\" stroke-linecap=\"round\" /><text x=\"157\" y=\"121\" font-family=\"Microsoft YaHei, Noto Sans SC, sans-serif\" font-size=\"19\" font-weight=\"400\" fill=\"#7D97B0\" text-anchor=\"middle\"  data-readout=\"1\">—</text><ellipse cx=\"147\" cy=\"149\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"152\" cy=\"149\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"157\" cy=\"149\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"162\" cy=\"149\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"167\" cy=\"149\" rx=\"1\" ry=\"1\" fill=\"#A2B2C5\" /><ellipse cx=\"193\" cy=\"62\" rx=\"2\" ry=\"2\" fill=\"#53A98C\" /><rect x=\"111\" y=\"162\" width=\"95\" height=\"9\" rx=\"4\" fill=\"#D2DDE9\"  /></g></svg>","bathroom_heater":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\">\n  <defs>\n    <linearGradient id=\"bath-enamel\" x2=\".8\" y2=\"1\"><stop stop-color=\"#FFFFFF\"/><stop offset=\".55\" stop-color=\"#F0F5FB\"/><stop offset=\"1\" stop-color=\"#D6E1EE\"/></linearGradient>\n    <linearGradient id=\"bath-side\" x2=\".8\" y2=\"1\"><stop stop-color=\"#D6E2EF\"/><stop offset=\"1\" stop-color=\"#AEC2D9\"/></linearGradient>\n    <linearGradient id=\"bath-light\" x2=\".4\" y2=\"1\"><stop stop-color=\"#FFFEF8\"/><stop offset=\".6\" stop-color=\"#FFF6DE\"/><stop offset=\"1\" stop-color=\"#F9E5BA\"/></linearGradient>\n    <linearGradient id=\"bath-vent\" x2=\"1\" y2=\"1\"><stop stop-color=\"#C6D5E4\"/><stop offset=\"1\" stop-color=\"#E6EDF5\"/></linearGradient>\n    <linearGradient id=\"bath-heat\" x2=\"0\" y2=\"1\"><stop stop-color=\"#FFE1A8\" stop-opacity=\".42\"/><stop offset=\"1\" stop-color=\"#FFE1A8\" stop-opacity=\"0\"/></linearGradient>\n    <filter id=\"bath-soft\" x=\"-20%\" y=\"-25%\" width=\"145%\" height=\"170%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#7894B4\" flood-opacity=\".17\"/></filter>\n  </defs>\n  <ellipse cx=\"163\" cy=\"195\" rx=\"94\" ry=\"6\" fill=\"#7F96B2\" opacity=\".13\"/>\n  <path class=\"motion-glow\" d=\"M90 134 77 194H259L235 124Z\" fill=\"url(#bath-heat)\"/>\n  <g transform=\"matrix(1 -.065 .12 1 -14 4)\" stroke-linejoin=\"round\">\n    <rect x=\"58\" y=\"48\" width=\"213\" height=\"111\" rx=\"14\" fill=\"url(#bath-side)\" stroke=\"#B2C5DB\" stroke-width=\"1.3\"/>\n    <rect x=\"54\" y=\"40\" width=\"213\" height=\"111\" rx=\"14\" fill=\"url(#bath-enamel)\" stroke=\"#C1D2E4\" stroke-width=\"1.3\" filter=\"url(#bath-soft)\"/>\n    <path d=\"M62 57Q62 47 72 47H249\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n    <rect x=\"68\" y=\"54\" width=\"120\" height=\"82\" rx=\"7\" fill=\"#D8E1E9\" stroke=\"#D0DBE4\"/>\n    <rect x=\"71\" y=\"57\" width=\"114\" height=\"76\" rx=\"5\" fill=\"url(#bath-light)\" stroke=\"#F7EDD5\"/>\n    <path d=\"M79 66H173\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.5\" stroke-linecap=\"round\" opacity=\".85\"/>\n    <rect x=\"199\" y=\"54\" width=\"53\" height=\"82\" rx=\"7\" fill=\"url(#bath-vent)\" stroke=\"#C8D5E3\"/>\n    <g stroke-linecap=\"round\" fill=\"none\">\n      <path d=\"M207 64H244M207 71H244M207 78H244M207 85H244M207 92H244M207 99H244\" stroke=\"#88A0B8\" stroke-width=\"2.5\"/>\n      <path d=\"M208 63H244M208 70H244M208 77H244M208 84H244M208 91H244M208 98H244\" stroke=\"#EEF4FA\" stroke-width=\".8\"/>\n    </g>\n    <rect x=\"205\" y=\"109\" width=\"41\" height=\"19\" rx=\"4\" fill=\"#B9CADA\"/>\n    <rect x=\"208\" y=\"112\" width=\"35\" height=\"13\" rx=\"2\" fill=\"#E5BE8E\"/>\n    <path d=\"M212 114V123M219 114V123M226 114V123M233 114V123M240 114V123\" fill=\"none\" stroke=\"#FFDEAA\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n    <path d=\"M199 141H237\" fill=\"none\" stroke=\"#B4C7DA\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n    <circle cx=\"247\" cy=\"141\" r=\"1.7\" fill=\"#7CADAA\"/>\n  </g>\n  <g fill=\"none\" stroke=\"#DFA979\" stroke-width=\"2.3\" stroke-linecap=\"round\" opacity=\".9\">\n    <path class=\"motion-steam\" style=\"--motion-delay:0.0s\" d=\"M153 184C142 173 165 166 154 155\"/>\n    <path class=\"motion-steam\" style=\"--motion-delay:-0.6s\" d=\"M171 184C160 173 183 166 172 155\"/>\n    <path class=\"motion-steam\" style=\"--motion-delay:-1.2s\" d=\"M189 184C178 173 201 166 190 155\"/>\n  </g>\n</svg>","curtain":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"curtain-fabric\"><stop stop-color=\"#c0d3eb\"/><stop offset=\".3\" stop-color=\"#f2f7ff\"/><stop offset=\".62\" stop-color=\"#b5cde8\"/><stop offset=\"1\" stop-color=\"#e4eefb\"/></linearGradient><linearGradient id=\"curtain-glass\" x2=\"0\" y2=\"1\"><stop stop-color=\"#d2e6f8\"/><stop offset=\"1\" stop-color=\"#f8fbff\"/></linearGradient><filter id=\"curtain-shadow\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#7894b4\" flood-opacity=\".2\"/></filter></defs><ellipse cx=\"160\" cy=\"195\" rx=\"113\" ry=\"7\" fill=\"#7f96b2\" opacity=\".12\"/><rect x=\"78\" y=\"27\" width=\"164\" height=\"155\" rx=\"5\" fill=\"url(#curtain-glass)\" stroke=\"#bfd1e5\" stroke-width=\"4\"/><path d=\"M160 29v151M80 102h160\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"m165 35-64 64m128-22-91 91\" stroke=\"#fff\" stroke-width=\"10\" opacity=\".5\"/><g filter=\"url(#curtain-shadow)\"><path d=\"M48 23h83l-15 145-17 16-16-7-17 10-18-4Z\" fill=\"url(#curtain-fabric)\" stroke=\"#b7cce4\"/><path d=\"M189 23h83v160l-18 4-17-10-16 7-17-16Z\" fill=\"url(#curtain-fabric)\" stroke=\"#b7cce4\"/></g><path d=\"m68 29-3 144m22-144-4 133m23-133-9 123m156-123 3 144M233 29l4 133M214 29l9 123\" stroke=\"#a8c0df\" stroke-width=\"2\" opacity=\".55\"/><rect x=\"39\" y=\"17\" width=\"242\" height=\"8\" rx=\"4\" fill=\"#edf4fd\" stroke=\"#b6cbe4\"/><circle cx=\"42\" cy=\"21\" r=\"5\" fill=\"#c2d4e8\"/><circle cx=\"278\" cy=\"21\" r=\"5\" fill=\"#c2d4e8\"/><g class=\"motion-cover-guide\" fill=\"none\" stroke=\"#3f86df\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"motion-guide-left\" d=\"m96 183-6 5 6 5\"/><path class=\"motion-guide-right\" d=\"m224 183 6 5-6 5\"/></g></svg>","door_lock":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"lock-metal\"><stop stop-color=\"#aec2da\"/><stop offset=\".45\" stop-color=\"#f8fbff\"/><stop offset=\"1\" stop-color=\"#a4bad4\"/></linearGradient><linearGradient id=\"lock-face\" x2=\"1\" y2=\"1\"><stop stop-color=\"#3d5677\"/><stop offset=\"1\" stop-color=\"#1d304b\"/></linearGradient><filter id=\"lock-shadow\"><feDropShadow dx=\"4\" dy=\"6\" stdDeviation=\"5\" flood-color=\"#7894b4\" flood-opacity=\".25\"/></filter></defs><ellipse cx=\"160\" cy=\"187\" rx=\"46\" ry=\"6\" fill=\"#7f96b2\" opacity=\".13\"/><g transform=\"translate(-10 0)\" filter=\"url(#lock-shadow)\"><rect x=\"133\" y=\"31\" width=\"48\" height=\"146\" rx=\"15\" fill=\"url(#lock-metal)\" stroke=\"#a4b8d0\"/><rect x=\"138\" y=\"35\" width=\"38\" height=\"138\" rx=\"12\" fill=\"url(#lock-face)\"/><circle cx=\"157\" cy=\"51\" r=\"6\" fill=\"#162a43\" stroke=\"#708baa\"/><circle cx=\"157\" cy=\"51\" r=\"2.5\" fill=\"#5c9cda\"/><g fill=\"#b8cfe9\"><circle cx=\"148\" cy=\"74\" r=\"1.8\"/><circle cx=\"157\" cy=\"74\" r=\"1.8\"/><circle cx=\"166\" cy=\"74\" r=\"1.8\"/><circle cx=\"148\" cy=\"84\" r=\"1.8\"/><circle cx=\"157\" cy=\"84\" r=\"1.8\"/><circle cx=\"166\" cy=\"84\" r=\"1.8\"/><circle cx=\"148\" cy=\"94\" r=\"1.8\"/><circle cx=\"157\" cy=\"94\" r=\"1.8\"/><circle cx=\"166\" cy=\"94\" r=\"1.8\"/></g><path class=\"motion-handle\" d=\"M155 119h51a7 7 0 0 1 0 14h-51Z\" fill=\"url(#lock-metal)\" stroke=\"#a6bcd5\"/><circle cx=\"155\" cy=\"126\" r=\"11\" fill=\"url(#lock-metal)\" stroke=\"#b2c4da\"/><circle cx=\"155\" cy=\"126\" r=\"5\" fill=\"#7593b7\"/><rect x=\"149\" y=\"151\" width=\"15\" height=\"3\" rx=\"1.5\" fill=\"#5fae9a\"/></g></svg>","vacuum":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"vac-body\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#cad9ec\"/></linearGradient><linearGradient id=\"vac-side\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ecf3fd\"/><stop offset=\"1\" stop-color=\"#acbfd8\"/></linearGradient><filter id=\"vac-shadow\"><feDropShadow dx=\"4\" dy=\"7\" stdDeviation=\"5\" flood-color=\"#6c8bb2\" flood-opacity=\".23\"/></filter></defs><ellipse cx=\"166\" cy=\"191\" rx=\"111\" ry=\"10\" fill=\"#7f96b2\" opacity=\".14\"/><g filter=\"url(#vac-shadow)\"><rect x=\"157\" y=\"20\" width=\"109\" height=\"142\" rx=\"20\" fill=\"url(#vac-side)\" stroke=\"#bbcee4\"/><rect x=\"149\" y=\"17\" width=\"107\" height=\"138\" rx=\"19\" fill=\"url(#vac-body)\" stroke=\"#c8d7e9\"/><path d=\"M164 51h78M165 98h76\" stroke=\"#c4d3e5\" stroke-width=\"2\"/><rect x=\"189\" y=\"28\" width=\"28\" height=\"5\" rx=\"2.5\" fill=\"#7e9dbf\"/><path d=\"M167 120h72v30h-72Z\" fill=\"#8199b9\"/><g class=\"motion-robot\"><path d=\"M57 143c0-23 39-42 87-42s87 19 87 42v14c0 23-39 42-87 42s-87-19-87-42Z\" fill=\"url(#vac-side)\" stroke=\"#aec4df\"/><ellipse cx=\"144\" cy=\"142\" rx=\"87\" ry=\"42\" fill=\"url(#vac-body)\" stroke=\"#bfd1e7\"/><ellipse cx=\"144\" cy=\"140\" rx=\"73\" ry=\"33\" fill=\"none\" stroke=\"#d0ddeb\"/><path d=\"M68 160c29 29 121 29 152-1\" fill=\"none\" stroke=\"#7b96b7\" stroke-width=\"3\"/><ellipse cx=\"151\" cy=\"128\" rx=\"23\" ry=\"12\" fill=\"#b4c9e2\" stroke=\"#92afd0\"/><path d=\"M128 127v-6c0-7 46-7 46 0v6\" fill=\"url(#vac-body)\" stroke=\"#b6cbe3\"/><ellipse cx=\"151\" cy=\"120\" rx=\"23\" ry=\"11\" fill=\"#f3f8ff\" stroke=\"#b5cae3\"/><circle class=\"motion-led\" cx=\"151\" cy=\"119\" r=\"4\" fill=\"#76a6dc\"/><path d=\"M102 143h15m-8-4v8\" stroke=\"#779ac1\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"134\" y=\"178\" width=\"25\" height=\"4\" rx=\"2\" fill=\"#486f9c\"/></g></g></svg>","camera":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 210\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"camera-shell\" x2=\".9\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#cbdced\"/></linearGradient><radialGradient id=\"camera-lens\"><stop stop-color=\"#70b4e7\"/><stop offset=\".3\" stop-color=\"#2a5e8e\"/><stop offset=\".65\" stop-color=\"#152e4a\"/><stop offset=\"1\" stop-color=\"#29445f\"/></radialGradient><filter id=\"camera-shadow\"><feDropShadow dx=\"4\" dy=\"7\" stdDeviation=\"5\" flood-color=\"#7894b4\" flood-opacity=\".23\"/></filter></defs><ellipse cx=\"161\" cy=\"193\" rx=\"71\" ry=\"8\" fill=\"#7f96b2\" opacity=\".13\"/><g filter=\"url(#camera-shadow)\"><path d=\"M111 172c0-14 100-14 100 0v9c0 16-100 16-100 0Z\" fill=\"url(#camera-shell)\" stroke=\"#b9cee5\"/><ellipse cx=\"161\" cy=\"170\" rx=\"50\" ry=\"13\" fill=\"#eef5fd\" stroke=\"#c1d3e7\"/><rect x=\"149\" y=\"130\" width=\"24\" height=\"36\" rx=\"10\" fill=\"url(#camera-shell)\" stroke=\"#bfcee1\"/><rect x=\"103\" y=\"26\" width=\"116\" height=\"123\" rx=\"51\" fill=\"url(#camera-shell)\" stroke=\"#bfd0e4\"/><rect x=\"115\" y=\"39\" width=\"92\" height=\"82\" rx=\"36\" fill=\"#283f5a\"/><circle cx=\"161\" cy=\"78\" r=\"29\" fill=\"#1b2f49\" stroke=\"#527497\" stroke-width=\"2\"/><circle cx=\"161\" cy=\"78\" r=\"21\" fill=\"url(#camera-lens)\" stroke=\"#6f94ba\"/><ellipse cx=\"152\" cy=\"69\" rx=\"6\" ry=\"4\" fill=\"#c2e9ff\" opacity=\".65\"/><circle class=\"motion-led\" cx=\"161\" cy=\"135\" r=\"2.5\" fill=\"#4baf97\"/></g></svg>"};

// Each binding is optional. Detection is limited to the selected physical device.
const WASHER_FIELDS = {
  program: {name:'洗涤程序',group:'cycle',icon:'mdi:washing-machine',match:/洗涤程序|(?:^|[_\s])program(?:$|\s)/i},
  phase: {name:'当前进程',group:'cycle',icon:'mdi:progress-clock',match:/当前进程|洗涤阶段|(?:^|[_\s])(?:phase|process|stage)(?:$|\s)/i},
  temperature: {name:'水温',group:'quick',icon:'mdi:thermometer',match:/温度设定|设定温度|洗涤温度|(?:^|[_\s])(?:temperature|temp)(?:$|\s)/i,exclude:/过高|overheat/i},
  spin_speed: {name:'脱水转速',group:'quick',icon:'mdi:rotate-right',match:/脱水转速|spin[_\s]?(?:speed|rpm)/i},
  rinse: {name:'漂洗次数',group:'quick',icon:'mdi:water-outline',match:/漂洗次数|rinse[_\s]?(?:count|times|cycles)/i},
  mode: {name:'洗涤模式',group:'settings',icon:'mdi:tune-variant',match:/模式$|(?:^|[_\s])(?:wash[_\s]?)?mode(?:$|\s)/i,exclude:/夜间|night|烘干|dry/i},
  water_level: {name:'水位',group:'settings',icon:'mdi:waves',match:/水位|water[_\s]?level/i},
  detergent: {name:'洗衣液投放',group:'settings',icon:'mdi:water-plus-outline',match:/洗衣液|detergent[_\s]?(?:dose|dispens)|auto[_\s]?dos/i},
  stain: {name:'特渍类型',group:'settings',icon:'mdi:tshirt-crew-outline',match:/特渍|stain/i},
  drying: {name:'烘干',group:'settings',icon:'mdi:tumble-dryer',match:/烘干|(?:^|[_\s])dry(?:ing)?(?:$|\s)/i},
  anti_crease: {name:'智能抖散',group:'settings',icon:'mdi:air-filter',match:/抖散|anti[_\s]?crease/i},
  night: {name:'夜间模式',group:'settings',icon:'mdi:weather-night',match:/夜间模式|night[_\s]?mode/i},
  care: {name:'忘取无忧',group:'settings',icon:'mdi:weather-windy',match:/忘取无忧|fresh[_\s]?care/i},
  memory: {name:'程序记忆',group:'settings',icon:'mdi:restore',match:/程序记忆|(?:^|[_\s])memory(?:$|\s)/i},
  drum_light: {name:'筒灯',group:'settings',icon:'mdi:lightbulb-outline',match:/筒灯|drum[_\s]?light|down[_\s]?light/i},
  door: {name:'机门',group:'safety',icon:'mdi:door-closed',match:/门状态|door(?:[_\s]?(?:state|status))?(?:$|\s)/i,exclude:/lock/i},
  child_lock: {name:'童锁',group:'safety',icon:'mdi:lock-outline',match:/童锁|child[_\s]?lock/i},
  detergent_status: {name:'洗涤剂',group:'safety',icon:'mdi:water-check-outline',match:/洗涤剂状态|detergent[_\s]?(?:status|state|low)/i},
  overheat: {name:'水温告警',group:'safety',icon:'mdi:thermometer-alert',match:/水温过高|overheat|temp.*high/i},
  error: {name:'错误代码',group:'safety',icon:'mdi:alert-circle-outline',match:/错误代码|故障代码|error[_\s]?code|fault[_\s]?code/i},
  water_usage: {name:'本次用水',group:'usage',icon:'mdi:water-outline',match:/本次用水|water[_\s]?(?:usage|consumption)/i},
  energy: {name:'本次耗电',group:'usage',icon:'mdi:lightning-bolt-outline',match:/本次耗电|energy[_\s]?(?:usage|consumption)/i},
  wash_time: {name:'洗涤时间',group:'usage',icon:'mdi:timer-outline',match:/洗涤时间|wash[_\s]?time/i},
  spin_time: {name:'脱水时间',group:'usage',icon:'mdi:timer-outline',match:/脱水时间|spin[_\s]?time/i},
  power: {name:'电源开关',group:'control',icon:'mdi:power',match:/电源|(?:^|[_\s])power(?:$|\s)/i,domains:['switch','input_boolean']},
  start: {name:'启动 / 暂停',group:'control',icon:'mdi:play-pause',match:/启停|开始洗衣|启动.*暂停|(?:^|[_\s])(?:start|start_pause|wash_start)(?:$|\s)/i,domains:['switch','input_boolean','button','input_button']},
};

function detectWasherBindings(hass,ids) {
  const find=(match,domains,exclude)=>{
    const hits=ids.filter(id=>{
      const text=`${id.split('.')[1]} ${hass.states[id]?.attributes?.friendly_name||''}`;
      return (!domains||domains.includes(id.split('.')[0]))&&match.test(text)&&!exclude?.test(text);
    });
    // Ambiguous roles remain unbound for the user to choose explicitly.
    return hits.length===1?hits[0]:undefined;
  };
  const washer={};
  for(const [key,field] of Object.entries(WASHER_FIELDS)) {
    const id=find(field.match,field.domains||['sensor','binary_sensor','select','number','switch','light','lock','input_boolean'],field.exclude);
    if(id)washer[key]=id;
  }
  const result={};
  if(Object.keys(washer).length)result.washer=washer;
  const remaining=find(/剩余时间|(?:^|[_\s])remaining(?:[_\s]?time)?(?:$|\s)/i,['sensor','number']);
  const progress=find(/洗涤进度|(?:^|[_\s])progress(?:$|\s)/i,['sensor','number']);
  if(remaining){result.primary_entity=remaining;result.primary_label='剩余时间';}
  if(progress)result.progress_entity=progress;
  return result;
}

// Optional roles match only entities belonging to the selected physical device.
const readingDomains=['sensor','binary_sensor','number','select','input_number','input_select'];
const settingDomains=['select','number','switch','input_boolean','input_select','input_number'];
const triggerDomains=['button','input_button','script','switch','input_boolean'];
const role=(name,group,icon,match,domains=readingDomains,extra={})=>({name,group,icon:'mdi:'+icon,match,domains,...extra});

const DEVICE_FIELDS={
  air_conditioner:{
    indoor_temperature:role('室内温度','readings','thermometer',/室内.*温度|indoor.*temp/i),
    humidity:role('相对湿度','readings','water-outline',/湿度|humidity/i),
    outdoor_temperature:role('室外温度','readings','thermometer',/室外.*温度|outdoor.*temp/i),
    power:role('电源','actions','power',/电源|(?:^|[_\s])power(?:$|[_\s])/i,['switch','input_boolean']),
    mode:role('运行模式','settings','tune-variant',/运行模式|operation.*mode|hvac.*mode/i,settingDomains),
    drying:role('内机防霉','settings','weather-windy',/防霉|内机.*干燥|mildew|anti.*mold/i,settingDomains),
    presence:role('随身感','settings','account-outline',/随身感|follow.*me|i.?feel/i,settingDomains),
    self_clean:role('自清洁','settings','water-check-outline',/自清洁|self.*clean/i,[...settingDomains,...triggerDomains]),
    timer_on:role('定时开机','timers','timer-outline',/定时开机|timer.*on|power.*on.*time/i),
    timer_off:role('定时关机','timers','timer-outline',/定时关机|timer.*off|power.*off.*time/i),
    cancel_timer:role('取消定时','actions','timer-off-outline',/取消定时|cancel.*timer/i,triggerDomains),
  },
  refrigerator:{
    fridge_temperature:role('冷藏室','zones','thermometer',/冷藏.*(?:显示|温度)|fridge.*temp|refrigerator.*temp/i,['sensor']),
    freezer_temperature:role('冷冻室','zones','snowflake',/冷冻.*(?:显示|温度)|freezer.*temp/i,['sensor']),
    variable_temperature:role('变温室','zones','thermometer',/变温.*(?:显示|温度)|variable.*temp|flex.*temp/i,['sensor']),
    fridge_target:role('冷藏设定','settings','tune-variant',/冷藏|fridge|refrigerator/i,['number','select','input_number','input_select']),
    freezer_target:role('冷冻设定','settings','tune-variant',/冷冻|freezer/i,['number','select','input_number','input_select']),
    variable_target:role('变温设定','settings','tune-variant',/变温|variable|flex/i,['number','select','input_number','input_select'],{exclude:/珍品|模式|mode/i}),
    variable_mode:role('变温模式','settings','tune-variant',/珍品变温|变温模式|variable.*mode|flex.*mode/i),
    rapid_freeze:role('速冻锁鲜','settings','snowflake',/速冻|锁鲜|rapid.*freez|fast.*freez/i,settingDomains),
    smart_storage:role('智能存储','settings','archive-outline',/智能存储|smart.*stor/i,settingDomains),
  },
  temperature_humidity:{battery:role('电池电量','readings','battery-outline',/电量|battery/i,['sensor'])},
  curtain:{},
  door_lock:{
    battery:role('干电池电量','readings','battery-outline',/干电池|battery/i,['sensor'],{exclude:/锂电池|lithium/i}),
    lithium_battery:role('锂电池电量','readings','battery-outline',/锂电池|lithium.*battery/i,['sensor']),
    door:role('门磁状态','safety','door-closed',/门磁|door.*(?:contact|state)|contact.*sensor/i,['binary_sensor','sensor']),
    tamper:role('防撬状态','safety','shield-check-outline',/防撬|tamper/i,['binary_sensor','sensor']),
    doorbell:role('门铃','safety','bell-outline',/门铃|doorbell/i,['binary_sensor','sensor','event']),
    event:role('最近开门','event','key-outline',/开锁事件|开门事件|unlock.*event|last.*unlock/i,['sensor','event']),
    snapshot:role('猫眼抓拍','media','camera-outline',/截图|抓拍|snapshot|capture|猫眼/i,['camera','image']),
    unlock:role('解锁实体','actions','lock-open-outline',/(?:^|\s)(?:远程解锁|远程开锁|解锁|开锁|(?:remote[ _-]+)?unlock)$/i,['lock','button','input_button','script'],{manual:true}),
    temporary_code:role('生成临时密码','actions','key-plus',/临时密码|temporary.*(?:code|password)/i,[...triggerDomains,'sensor','text','input_text']),
    authorizations:role('授权列表','actions','account-key-outline',/授权|authori[sz]|access.*list/i,[...triggerDomains,'sensor','select']),
  },
  vacuum:{
    battery:role('电池电量','readings','battery-outline',/电量|battery/i,['sensor']),
    cleaning_time:role('清洁时长','readings','timer-outline',/清洁时长|清扫时间|cleaning.*time/i,['sensor']),
    cleaned_area:role('清洁面积','readings','ruler-square',/清洁面积|清扫面积|cleaned.*area/i,['sensor']),
    progress:role('清洁进度','readings','progress-clock',/清洁进度|清扫进度|cleaning.*progress/i,['sensor']),
    current_room:role('当前房间','readings','home-outline',/当前房间|current.*room/i,['sensor']),
    status:role('设备状态','station','robot-vacuum',/^(?:status|状态)$|(?:^|[_\s])status(?:$|\s)/i,['sensor'],{exclude:/relocation|task|charge|dust|empty|wash|drain|steam/i}),
    task:role('任务状态','station','format-list-checks',/任务状态|task.*status/i,['sensor']),
    relocation:role('定位状态','station','map-marker-outline',/定位状态|relocation.*status/i,['sensor']),
    charging:role('充电状态','station','lightning-bolt-outline',/充电状态|charging.*(?:status|state)/i,['sensor']),
    mop_pad:role('拖布状态','station','water-outline',/拖布状态|mop.*pad$/i,['sensor','binary_sensor']),
    dust_collection:role('集尘状态','station','archive-outline',/集尘状态|dust.*collection/i,['sensor']),
    auto_empty_status:role('自动集尘','station','archive-outline',/auto.*empty.*status/i,['sensor']),
    base_status:role('基站状态','station','home-outline',/基站状态|self.*wash.*base.*status/i,['sensor']),
    drainage:role('排水状态','station','water-outline',/排水状态|drainage.*status/i,['sensor']),
    steam:role('蒸汽状态','station','weather-windy',/蒸汽状态|stream.*status|steam.*status/i,['sensor']),
    task_type:role('任务类型','station','format-list-checks',/任务类型|task.*type/i,['sensor']),
    error:role('故障信息','station','alert-circle-outline',/故障|(?:^|[_\s])error(?:$|[_\s])/i,['sensor','binary_sensor']),
    drying_progress:role('烘干进度','station','progress-clock',/烘干进度|drying.*progress/i,['sensor']),
    drying_left:role('烘干剩余','station','timer-outline',/烘干剩余|drying.*left/i,['sensor']),
    mapping_time:role('建图时长','station','map-outline',/建图时长|mapping.*time/i,['sensor']),
    cleaning_mode:role('清洁模式','settings','tune-variant',/清洁模式|cleaning.*mode/i,settingDomains,{roomExclude:true}),
    suction:role('吸力','settings','weather-windy',/吸力|suction.*level/i,settingDomains,{roomExclude:true}),
    wetness:role('湿度档位','settings','water-outline',/湿度档位|wetness.*level/i,settingDomains,{roomExclude:true}),
    route:role('清洁路线','settings','map-outline',/清洁路线|cleaning.*route/i,settingDomains,{roomExclude:true}),
    drying_time:role('烘干时长','settings','timer-outline',/烘干时长|drying.*time/i,settingDomains),
    mop_humidity:role('拖布湿度','settings','water-outline',/拖布湿度|mop.*pad.*humidity/i,settingDomains,{roomExclude:true}),
    self_clean_area:role('回洗面积','settings','ruler-square',/回洗面积|self.*clean.*area/i,settingDomains),
    self_clean_frequency:role('回洗频率','settings','restore',/回洗频率|self.*clean.*frequency/i,settingDomains),
    auto_empty_mode:role('集尘模式','settings','archive-outline',/集尘模式|auto.*empty.*mode/i,settingDomains),
    washing_mode:role('洗布模式','settings','water-check-outline',/洗布模式|washing.*mode/i,settingDomains),
    selected_map:role('使用地图','settings','map-outline',/使用地图|selected.*map/i,settingDomains),
    water_temperature:role('洗布水温','settings','thermometer',/洗布水温|water.*temperature/i,settingDomains),
    clean_genius:role('智能清洁','settings','tune-variant',/智能清洁|clean.*genius$/i,settingDomains),
    clean_genius_mode:role('智能清洁模式','settings','tune-variant',/clean.*genius.*mode/i,settingDomains),
    customized:role('自定义清洁','settings','tune-variant',/自定义清洁|customized.*cleaning/i,settingDomains),
    auto_drying:role('自动烘干','settings','weather-windy',/自动烘干|auto.*drying/i,settingDomains),
    silent_drying:role('静音烘干','settings','weather-night',/静音烘干|silent.*drying/i,settingDomains),
    max_suction:role('最大吸力','settings','weather-windy',/最大吸力|max.*suction/i,settingDomains),
    self_clean:role('清洗拖布','actions','water-check-outline',/清洗拖布|^self.*clean$/i,triggerDomains),
    start_empty:role('开始集尘','actions','archive-outline',/开始集尘|start.*auto.*empty/i,triggerDomains),
    manual_drying:role('手动烘干','actions','weather-windy',/手动烘干|manual.*drying/i,triggerDomains),
    re_clean:role('再次清洁','actions','restore',/再次清洁|start.*re.*cleaning/i,triggerDomains),
  },
  camera:{
    ptz_up:role('向上','ptz','arrow-up',/云台.*上|ptz.*up/i,triggerDomains),
    ptz_down:role('向下','ptz','arrow-down',/云台.*下|ptz.*down/i,triggerDomains),
    ptz_left:role('向左','ptz','arrow-left',/云台.*左|ptz.*left/i,triggerDomains),
    ptz_right:role('向右','ptz','arrow-right',/云台.*右|ptz.*right/i,triggerDomains),
    ptz_home:role('回到预置位','ptz','home-outline',/云台.*复位|ptz.*home|preset.*home/i,triggerDomains),
    privacy:role('隐私模式','settings','shield-check-outline',/隐私|privacy/i,settingDomains),
    motion:role('移动侦测','settings','motion-sensor',/移动侦测|motion.*detect/i,[...settingDomains,'binary_sensor']),
    playback_date:role('回放日期','playback','calendar-outline',/回放日期|playback.*date/i,['date','input_datetime','datetime']),
    playback_time:role('回放时间','playback','clock-outline',/回放时间|playback.*time/i,['input_datetime','datetime','time']),
    query:role('查询录像','playback','magnify',/查询录像|query.*record|search.*record/i,triggerDomains),
    play:role('播放录像','playback','play',/播放录像|play.*record|start.*playback/i,triggerDomains),
    stop_playback:role('停止回放','playback','stop',/停止回放|stop.*playback/i,triggerDomains),
  },
};

const vacuumRooms=[['living_room','客厅'],['dining_hall','餐厅'],['kitchen','厨房'],['study','书房'],['corridor','走廊'],['primary_bedroom','主卧'],['secondary_bedroom','次卧'],['secondary_bathroom','次卫'],['primary_bathroom','主卫']];
const roomText=/客厅|餐厅|厨房|书房|走廊|主卧|次卧|次卫|主卫|living[ _]room|dining[ _]hall|kitchen|study|corridor|(?:primary|secondary)[ _](?:bedroom|bathroom)/i;
for(const [room,name] of vacuumRooms){
  for(const [key,label,pattern] of [['suction','吸力','suction.*level|吸力'],['wetness','湿度档位','wetness.*level|湿度档位'],['humidity','拖布湿度','mop.*pad.*humidity|拖布湿度'],['mode','清洁模式','cleaning.*mode|清洁模式'],['times','清洁次数','cleaning.*times|清洁次数'],['route','清洁路线','cleaning.*route|清洁路线'],['order','清洁顺序','order|清洁顺序']]){
    DEVICE_FIELDS.vacuum[room+'_'+key]=role(name+' · '+label,'rooms','home-outline',new RegExp(`(?=.*(?:${room.replaceAll('_','[ _]')}|${name}))(?=.*(?:${pattern}))`,'i'),settingDomains);
  }
}

function detectDeviceBindings(hass,kind,ids){
  const features={};
  for(const [key,field] of Object.entries(DEVICE_FIELDS[kind]||{})){
    if(field.manual)continue;
    const matches=ids.filter(id=>{
      const text=`${id.split('.')[1]} ${hass.states?.[id]?.attributes?.friendly_name||''}`;
      return field.domains.includes(id.split('.')[0])&&field.match.test(text)&&!field.exclude?.test(text)&&!(field.roomExclude&&roomText.test(text));
    });
    if(matches.length===1)features[key]=matches[0];
  }
  const result=Object.keys(features).length?{features}:{};
  if(kind==='temperature_humidity'){
    const humidity=ids.filter(id=>id.startsWith('sensor.')&&(hass.states[id]?.attributes?.device_class==='humidity'||/湿度|humidity/i.test(id+' '+hass.states[id]?.attributes?.friendly_name)));
    if(humidity.length===1)result.secondary_entity=humidity[0];
  }
  return result;
}


const DEVICES = {
  washing_machine: ['洗衣机','mdi:washing-machine','blue'], dryer: ['烘干机','mdi:tumble-dryer','warm'],
  projector: ['投影仪','mdi:projector','blue'], projector_lift: ['投影仪升降支架','mdi:arrow-expand-vertical','blue'],
  screen: ['幕布','mdi:projector-screen','blue'], air_conditioner: ['空调','mdi:air-conditioner','blue'],
  refrigerator: ['冰箱','mdi:fridge-outline','blue'], integrated_stove: ['集成灶','mdi:stove','blue'],
  water_heater: ['热水器','mdi:water-boiler','warm'], floor_heating: ['地暖','mdi:heating-coil','warm'],
  wall_light: ['壁灯','mdi:wall-sconce','blue'], spotlight: ['射灯','mdi:spotlight-beam','blue'],
  downlight: ['筒灯','mdi:light-recessed','blue'], pendant_light: ['吊灯','mdi:ceiling-light-outline','blue'],
  led_strip: ['灯带','mdi:led-strip-variant','blue'], tea_machine: ['茶吧机','mdi:kettle-outline','warm'],
  bathroom_mirror: ['浴室镜','mdi:mirror-rectangle','blue'], temperature_humidity: ['温湿度计','mdi:thermometer-water','blue'],
  bathroom_heater: ['浴霸','mdi:fan','warm'],
  curtain: ['窗帘','mdi:curtains','blue'], door_lock: ['门锁','mdi:lock-outline','blue'],
  vacuum: ['扫地机器人','mdi:robot-vacuum','blue'], camera: ['摄像头','mdi:cctv','blue'],
};
const ONVIF_PTZ_MODES = {ContinuousMove:'连续移动（点按）',RelativeMove:'相对移动',off:'关闭'};
const DEFAULT_SNAPSHOT_LIMIT=30;
const MAX_SNAPSHOT_LIMIT=500;
const DOMAIN = id => String(id || '').split('.')[0];
const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
const number = value => value === null || value === undefined || (typeof value === 'string' && !value.trim()) || typeof value === 'boolean' || !['number','string'].includes(typeof value) || !Number.isFinite(Number(value)) ? null : Number(value);
const available = state => !!state && !['unknown','unavailable'].includes(state.state);
// A button reports its last press timestamp; unknown can mean never pressed.
const actionAvailable = state => available(state) || !!state && state.state==='unknown' && ['button','input_button'].includes(DOMAIN(state.entity_id));
const feature = (state,bit) => ((Number(state?.attributes?.supported_features) || 0) & bit) === bit;
const hasService = (hass,domain,service) => !!hass?.services?.[domain]?.[service];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entityPattern = /^[a-z_]+\.[a-z0-9_]+$/;
const stateLabels = { on:'已开启',off:'已关闭',idle:'待机',standby:'待机',paused:'已暂停',playing:'播放中',buffering:'缓冲中',opening:'上升中',closing:'下降中',open:'已打开',closed:'已关闭',cool:'制冷',heat:'制热',heat_cool:'自动温控',auto:'自动',dry:'除湿',fan_only:'送风',heating:'加热中',cooling:'制冷中',unavailable:'设备离线',unknown:'状态未知',color_temp:'色温',hs:'彩色',rgb:'彩色',rgbw:'彩色与白光',rgbww:'彩色与双色温',xy:'彩色',brightness:'亮度',onoff:'开关',eco:'节能',performance:'高性能' };

function validateConfig(config) {
  if (!config || !DEVICES[config.device]) throw new Error('请选择有效的 device 设备类型。');
  if (config.entity != null && (typeof config.entity !== 'string' || config.entity !== '' && !entityPattern.test(config.entity))) throw new Error('请选择主实体 entity，例如 light.living_room。');
  const c = {theme:'light',show_stats:true,read_only:false,compact:true,...config};
  if (!['light','dark','auto'].includes(c.theme)) throw new Error('theme 必须为 light、dark 或 auto。');
  if (c.accent && !['blue','warm'].includes(c.accent)) throw new Error('accent 必须为 blue 或 warm。');
  if(c.onvif_ptz!=null&&(typeof c.onvif_ptz!=='string'||!Object.hasOwn(ONVIF_PTZ_MODES,c.onvif_ptz)))throw new Error('onvif_ptz 必须为 ContinuousMove、RelativeMove 或 off。');
  if(c.onvif_ptz_entity!=null&&(typeof c.onvif_ptz_entity!=='string'||!/^camera\.[a-z0-9_]+$/.test(c.onvif_ptz_entity)))throw new Error('onvif_ptz_entity 必须为摄像头实体 ID。');
  if(c.snapshot_limit!=null&&(!Number.isInteger(c.snapshot_limit)||c.snapshot_limit<1||c.snapshot_limit>MAX_SNAPSHOT_LIMIT))throw new Error(`snapshot_limit 必须为 1–${MAX_SNAPSHOT_LIMIT} 的整数。`);
  if(c.washer!=null){
    if(typeof c.washer!=='object'||Array.isArray(c.washer))throw new Error('washer 必须为实体绑定对象。');
    for(const [key,id] of Object.entries(c.washer))if(!Object.hasOwn(WASHER_FIELDS,key)||typeof id!=='string'||!entityPattern.test(id))throw new Error(`washer.${key} 不是有效的洗衣机实体绑定。`);
  }
  if(c.features!=null){
    if(typeof c.features!=='object'||Array.isArray(c.features))throw new Error('features 必须为设备功能实体绑定对象。');
    for(const [key,id] of Object.entries(c.features)){
      const field=DEVICE_FIELDS[c.device]?.[key];
      if(!field||typeof id!=='string'||!entityPattern.test(id)||!field.domains.includes(DOMAIN(id)))throw new Error(`features.${key} 不是有效的设备功能绑定。`);
    }
  }
  for (const field of ['primary_entity','secondary_entity','power_entity','progress_entity']) {
    if (c[field] && !entityPattern.test(c[field])) throw new Error(`${field} 不是有效实体 ID。`);
  }
  for (const field of ['name','room','primary_attribute','primary_label','primary_unit','device_id','entity_group']) if (c[field] != null && typeof c[field] !== 'string') throw new Error(`${field} 必须为文本。`);
  for (const field of ['read_only','show_stats','invert_position','compact']) if (c[field] != null && typeof c[field] !== 'boolean') throw new Error(`${field} 必须为布尔值。`);
  for (const field of ['metrics','auxiliary','actions']) if (c[field] != null && (!Array.isArray(c[field]) || c[field].length > 3)) throw new Error(`${field} 最多支持 3 项。`);
  for (const item of [...(c.metrics || []),...(c.auxiliary || [])]) {
    if (!item || !entityPattern.test(item.entity || '')) throw new Error('辅助实体和概览指标必须包含有效 entity。');
    if (item.precision != null && (!Number.isInteger(item.precision) || item.precision < 0 || item.precision > 6)) throw new Error('precision 必须是 0–6 的整数。');
  }
  for (const action of c.actions || []) {
    if (!action || typeof action.label !== 'string' || !action.label.trim()) throw new Error('自定义操作必须有 label。');
    if (!['more-info','perform-action'].includes(action.action)) throw new Error('自定义操作支持 more-info、perform-action。');
    if (action.entity && !entityPattern.test(action.entity)) throw new Error('操作 entity 无效。');
    if (action.action === 'perform-action' && !/^[a-z_]+\.[a-z0-9_]+$/.test(action.perform_action || '')) throw new Error('perform_action 必须为 domain.service。');
    if (action.data != null && (typeof action.data !== 'object' || Array.isArray(action.data))) throw new Error('操作 data 必须为对象。');
    if (action.target != null && (typeof action.target !== 'object' || Array.isArray(action.target))) throw new Error('操作 target 必须为对象。');
  }
  return c;
}

function formattedState(hass,state) {
  if (!state) return '实体未找到';
  if (stateLabels[state.state]) return stateLabels[state.state];
  const deviceLabels={locked:'已上锁',unlocked:'未上锁',locking:'正在上锁',unlocking:'正在解锁',jammed:'锁体卡住',cleaning:'清洁中',docked:'已回充',returning:'回充中',error:'故障',recording:'录像中',streaming:'预览中',detected:'已检测到'};
  if(deviceLabels[state.state])return deviceLabels[state.state];
  try { return hass.formatEntityState?.(state) || String(state.state); } catch { return String(state.state); }
}

function readMetric(hass,ref,fallbackName='') {
  if (!ref) return null;
  const state = hass?.states?.[ref.entity];
  const attrs = state?.attributes || {};
  const value = ref.attribute ? attrs[ref.attribute] : state?.state;
  const numeric = available(state) ? number(value) : null;
  const valid = available(state) && value != null && value !== '';
  const name = ref.name || attrs.friendly_name || fallbackName || ref.entity;
  let text = '—';
  if (valid) {
    if (numeric !== null) text = String(Number(numeric.toFixed(ref.precision ?? 1)));
    else if (typeof value === 'string' || typeof value === 'boolean') {
      if (!ref.attribute) text=formattedState(hass,state);
      else {
        text=stateLabels[value] || String(value);
        if (!stateLabels[value]) try {text=hass.formatEntityAttributeValue?.(state,ref.attribute)||text;} catch { /* Older HA versions may not expose attribute formatters. */ }
      }
    }
  }
  const unit = ref.unit ?? (ref.attribute ? '' : attrs.unit_of_measurement || '');
  return {name,text,unit:valid?unit:'',number:numeric,entity:ref.entity,valid};
}

function autoPrimary(hass,c,state) {
  const a = state?.attributes || {}, domain = DOMAIN(c.entity);
  let value = null, unit = '', label = '当前状态', ratio = null;
  if (domain === 'light' && (a.supported_color_modes || []).some(m => !['onoff','unknown'].includes(m))) {
    value = state.state === 'off' ? 0 : number(a.brightness) === null ? null : Math.round(a.brightness / 255 * 100);
    unit = '%'; label = '亮度'; ratio = value === null ? null : value/100;
  } else if (['climate','water_heater'].includes(domain)) {
    value = number(a.temperature); unit = hass?.config?.unit_system?.temperature || '°C'; label = '设定温度';
    if (value === null) { value = number(a.current_temperature); label = '当前温度'; }
    const min = number(a.min_temp), max = number(a.max_temp);
    if (value !== null && min !== null && max > min) ratio = (value-min)/(max-min);
  } else if (domain === 'cover') {
    value = number(a.current_position); value = value === null ? null : c.invert_position ? 100-value : value;
    unit = '%'; label = c.invert_position ? '展开程度' : '开启程度'; ratio = value === null ? null : value/100;
  } else if (domain === 'media_player' && number(a.volume_level) !== null) {
    value = Math.round(a.volume_level * 100); unit = '%'; label = '音量'; ratio = value/100;
  } else if (domain === 'fan' && number(a.percentage) !== null) {
    value = a.percentage; unit = '%'; label = '风速'; ratio = value/100;
  } else if (['sensor','number','input_number'].includes(domain)) {
    value = number(state?.state); unit = a.unit_of_measurement || ''; label = a.device_class === 'temperature' ? '当前温度' : a.device_class === 'humidity' ? '相对湿度' : '当前读数';
    if (unit === '%' && value !== null) ratio = value/100;
  }
  return {text:value === null ? (available(state) && ['on','off'].includes(state.state) ? (state.state==='on'?'ON':'OFF') : '—') : String(Number(value.toFixed(1))),unit,number:value,label,ratio};
}

function doorLockTarget(hass,c){
  if(DOMAIN(c.entity)==='lock')return c.entity;
  if(c.features?.unlock)return c.features.unlock;
  const entries=Object.values(hass.entities||{});
  const deviceId=entries.find(entry=>entry.entity_id===c.entity)?.device_id;
  if(!deviceId)return null;
  const related=entries.filter(entry=>entry.device_id===deviceId&&!entry.disabled_by);
  const name=entry=>hass.states?.[entry.entity_id]?.attributes?.friendly_name||entry.name||entry.original_name||'';
  const locks=related.filter(entry=>DOMAIN(entry.entity_id)==='lock'&&!/童锁|儿童锁|child[ _-]?lock|(?:control|panel|button)[ _-]?lock/i.test(entry.entity_id+' '+name(entry)));
  if(locks.length)return locks.length===1?locks[0].entity_id:null;
  const unlock=DEVICE_FIELDS.door_lock.unlock;
  const buttons=related.filter(entry=>DOMAIN(entry.entity_id)==='button'&&
    (unlock.match.test(String(name(entry)).trim())||/(?:^|[._])remote_unlock$/.test(entry.entity_id)));
  return buttons.length===1?buttons[0].entity_id:null;
}

function capabilities(hass,c,state) {
  const a = state?.attributes || {}, domain = DOMAIN(c.entity);
  const allowed = actionAvailable(state) && hass?.connected !== false && !c.read_only;
  const can = service => allowed && hasService(hass,domain,service);
  const modes = a.supported_color_modes || [];
  const caps = {domain,allowed,controls:[],power:null};
  const isOff = state?.state === 'off';
  if (['light','switch','input_boolean','fan'].includes(domain) && can(isOff?'turn_on':'turn_off')) caps.power = isOff?'turn_on':'turn_off';
  if (domain === 'media_player' && feature(state,isOff?128:256) && can(isOff?'turn_on':'turn_off')) caps.power = isOff?'turn_on':'turn_off';
  if (['climate','water_heater'].includes(domain) && feature(state,domain==='climate'?(isOff?256:128):8) && can(isOff?'turn_on':'turn_off')) caps.power = isOff?'turn_on':'turn_off';
  if (domain === 'light') {
    if (modes.some(m => !['onoff','unknown'].includes(m)) && can('turn_on')) caps.controls.push({id:'brightness',kind:'range',label:'亮度',min:0,max:100,step:1,value:isOff?0:Math.round((number(a.brightness)??0)/255*100),unit:'%',service:'turn_on'});
    let min = number(a.min_color_temp_kelvin), max = number(a.max_color_temp_kelvin), value = number(a.color_temp_kelvin);
    if (min === null && number(a.max_mireds)>0) min=Math.round(1e6/a.max_mireds);
    if (max === null && number(a.min_mireds)>0) max=Math.round(1e6/a.min_mireds);
    if (value === null && number(a.color_temp)>0) value=Math.round(1e6/a.color_temp);
    if (modes.includes('color_temp') && min !== null && max > min && can('turn_on')) caps.controls.push({id:'color_temperature',kind:'range',label:'色温',min,max,step:1,value:clamp(value??min,min,max),unit:'K',service:'turn_on'});
    if(modes.some(mode=>['hs','rgb','rgbw','rgbww','xy'].includes(mode))&&can('turn_on'))caps.controls.push({id:'color',kind:'color',label:'灯光颜色',value:Array.isArray(a.rgb_color)?'#'+a.rgb_color.slice(0,3).map(n=>clamp(Math.round(n),0,255).toString(16).padStart(2,'0')).join(''):'#ffffff',service:'turn_on'});
  }
  if (['climate','water_heater'].includes(domain)) {
    const min=number(a.min_temp),max=number(a.max_temp),value=number(a.temperature),step=number(a.target_temp_step) || (hass?.config?.unit_system?.temperature==='°F'?1:.5);
    if (feature(state,1) && min!==null && max>min && value!==null && can('set_temperature')) caps.controls.push({id:'temperature',kind:'stepper',label:'设定温度',min,max,step,value,unit:hass?.config?.unit_system?.temperature||'°C',service:'set_temperature'});
    const options=domain==='climate'?a.hvac_modes:a.operation_list,service=domain==='climate'?'set_hvac_mode':'set_operation_mode';
    if (Array.isArray(options) && options.length && can(service)) caps.controls.push({id:'mode',kind:'select',label:'运行模式',options,value:domain==='climate'?state.state:a.operation_mode,service});
    if(domain==='climate')for(const [id,attribute,service,label,bit] of [['fan_mode','fan_modes','set_fan_mode','风速',8],['swing_mode','swing_modes','set_swing_mode','摆风',32]]){
      if(feature(state,bit)&&Array.isArray(a[attribute])&&a[attribute].length&&can(service))caps.controls.push({id,kind:'select',label,options:a[attribute],value:a[id],service});
    }
  }
  if (domain === 'cover') {
    const buttons=[['open',1,'open_cover',c.device==='curtain'?'打开窗帘':'↑ 上升'],['stop',8,'stop_cover','Ⅱ 停止'],['close',2,'close_cover',c.device==='curtain'?'关闭窗帘':'↓ 下降']].filter(([,bit,s])=>feature(state,bit)&&can(s)).map(([id,,service,label])=>({id,service,label}));
    if (buttons.length) caps.controls.push({id:'motion',kind:'buttons',buttons});
    if (feature(state,4) && can('set_cover_position') && number(a.current_position)!==null) caps.controls.push({id:'position',kind:'range',label:c.invert_position?'展开程度':'开启程度',min:0,max:100,step:1,value:c.invert_position?100-a.current_position:a.current_position,unit:'%',service:'set_cover_position'});
  }
  if (domain==='media_player') {
    const mediaCan=service=>!['off','standby'].includes(state?.state)&&can(service);
    const playing=['playing','buffering'].includes(state?.state);
    const transport=[['media_previous_track',16,'上一首'],playing?['media_pause',1,'暂停']:['media_play',16384,'播放'],['media_next_track',32,'下一首'],['media_stop',4096,'停止播放']]
      .filter(([service,bit])=>feature(state,bit)&&mediaCan(service)).map(([service,,label])=>({id:service,service,label}));
    if(transport.length)caps.controls.push({id:'media_transport',kind:'buttons',buttons:transport});
    if(feature(state,4)&&can('volume_set')&&number(a.volume_level)!==null)caps.controls.push({id:'volume',kind:'range',label:'音量',min:0,max:100,step:1,value:Math.round(a.volume_level*100),unit:'%',service:'volume_set'});
    const sound=[];
    if(feature(state,1024))for(const [service,label] of [['volume_down','减小音量'],['volume_up','增大音量']])if(mediaCan(service))sound.push({id:service,service,label});
    if(feature(state,8)&&mediaCan('volume_mute')&&typeof a.is_volume_muted==='boolean')sound.push({id:'media_mute',service:'volume_mute',label:a.is_volume_muted?'取消静音':'静音',data:{is_volume_muted:!a.is_volume_muted}});
    if(sound.length)caps.controls.push({id:'media_sound',kind:'buttons',buttons:sound});
    if(feature(state,2048)&&mediaCan('select_source')&&Array.isArray(a.source_list)&&a.source_list.length)caps.controls.push({id:'media_source',kind:'select',label:'输入源',options:a.source_list,value:a.source||'',service:'select_source'});
    const duration=number(a.media_duration),position=number(a.media_position);
    if(feature(state,2)&&mediaCan('media_seek')&&duration>0&&position!==null)caps.controls.push({id:'media_seek',kind:'range',label:'播放进度',min:0,max:duration,step:1,value:clamp(position,0,duration),unit:'秒',service:'media_seek'});
  }
  if (domain==='fan' && feature(state,1) && can('set_percentage') && number(a.percentage)!==null) caps.controls.push({id:'percentage',kind:'range',label:'风速',min:0,max:100,step:number(a.percentage_step)||1,value:a.percentage,unit:'%',service:'set_percentage'});
  if (['number','input_number'].includes(domain) && can('set_value') && number(state.state)!==null && number(a.min)!==null && number(a.max)>number(a.min)) caps.controls.push({id:'number',kind:'range',label:'设定值',min:Number(a.min),max:Number(a.max),step:number(a.step)||1,value:Number(state.state),unit:a.unit_of_measurement||'',service:'set_value'});
  if (['select','input_select'].includes(domain) && Array.isArray(a.options) && can('select_option')) caps.controls.push({id:'option',kind:'select',label:'选项',options:a.options,value:state.state,service:'select_option'});
  if (['button','input_button'].includes(domain) && can('press')) caps.controls.push({id:'press',kind:'buttons',buttons:[{id:'press',service:'press',label:'执行'}]});
  if(domain==='vacuum'){
    const buttons=[['start',8192,'start','开始清洁'],['pause',4,'pause','暂停清洁'],['return_home',16,'return_to_base','返回充电'],['stop',8,'stop','停止清洁'],['locate',512,'locate','寻找机器']].filter(([,bit,s])=>feature(state,bit)&&can(s)).map(([id,,service,label])=>({id,service,label}));
    if(buttons.length)caps.controls.push({id:'vacuum_actions',kind:'buttons',buttons});
    if(feature(state,32)&&Array.isArray(a.fan_speed_list)&&can('set_fan_speed'))caps.controls.push({id:'fan_speed',kind:'select',label:'吸力',options:a.fan_speed_list,value:a.fan_speed,service:'set_fan_speed'});
  }
  if(allowed&&(domain==='lock'||c.device==='door_lock')){
    const entity=c.device==='door_lock'?doorLockTarget(hass,c):c.entity;
    const target=hass.states?.[entity],targetDomain=DOMAIN(entity),buttons=[];
    if(actionAvailable(target)){
      if(targetDomain==='lock'){
        if(target.attributes?.code_format){
          if(c.device==='door_lock'&&hasService(hass,'lock','unlock'))caps.lockInfo=entity;
        }else{
          if(target.state!=='locked'&&hasService(hass,'lock','lock'))buttons.push({id:'lock',service:'lock',label:'上锁',entity});
          if(target.state!=='unlocked'&&hasService(hass,'lock','unlock'))buttons.push({id:'unlock',service:'unlock',label:'解锁',entity});
        }
      }else{
        const service=targetDomain==='script'?'turn_on':'press';
        if(hasService(hass,targetDomain,service))buttons.push({id:'unlock',service,label:'解锁',entity});
      }
    }
    if(buttons.length)caps.controls.push({id:'lock_actions',kind:'buttons',buttons});
  }
  return caps;
}

function defaultMetrics(hass,c,state) {
  const a=state?.attributes||{}, domain=DOMAIN(c.entity), refs=[];
  const add=(attribute,name,unit='')=>{if(a[attribute]!=null)refs.push({entity:c.entity,attribute,name,unit});};
  if (['climate','water_heater'].includes(domain)) {add('current_temperature','当前温度',hass.config?.unit_system?.temperature||'°C');add('current_humidity','相对湿度','%');if(state?.state==='off')refs.push({entity:c.entity,name:'运行状态'});else add('hvac_action','运行状态');add('fan_mode','风速');add('operation_mode','运行模式');}
  if(domain==='light'){add('color_temp_kelvin','色温','K');add('color_mode','色彩模式');}
  if(domain==='media_player'){add('source','输入源');add('media_title','正在播放');}
  if(domain==='fan'){add('preset_mode','预设模式');add('percentage','风速','%');}
  if(c.power_entity)refs.push({entity:c.power_entity,name:'当前功率'});
  if(c.secondary_entity)refs.push({entity:c.secondary_entity,name:'辅助读数'});
  if(!refs.length)refs.push({entity:c.entity,name:'设备状态'});
  return refs.slice(0,3).map(ref=>readMetric(hass,ref));
}

function buildView(hass,c) {
  const state=hass?.states?.[c.entity],a=state?.attributes||{},online=actionAvailable(state)&&hass?.connected!==false;
  let primary=autoPrimary(hass,c,state);
  if(c.primary_entity || c.primary_attribute){const m=readMetric(hass,{entity:c.primary_entity||c.entity,attribute:c.primary_attribute,name:c.primary_label,unit:c.primary_unit});primary={text:m.text,unit:m.unit,number:m.number,label:c.primary_label||m.name,ratio:m.unit==='%'&&m.number!==null?m.number/100:null};}
  primary.label=c.primary_label||primary.label;
  if(c.primary_unit!=null)primary.unit=c.primary_unit;
  if(!online)primary={...primary,text:'—',unit:'',number:null,ratio:null};
  if(c.progress_entity&&online){const progress=readMetric(hass,{entity:c.progress_entity});primary.ratio=progress.number===null?null:progress.number/100;}
  if(primary.ratio!==null)primary.ratio=clamp(primary.ratio,0,1);
  const fallback=DEVICES[c.device];
  const status=hass?.connected===false?'连接已断开':formattedState(hass,state);
  const caps=capabilities(hass,c,state);
  return {name:c.name||fallback[0],room:c.room||a.friendly_name||c.entity,icon:fallback[1],accent:c.accent||fallback[2],status,online,off:state?.state==='off',primary,caps,
    metrics:c.metrics ? c.metrics.map(ref=>readMetric(hass,ref)) : defaultMetrics(hass,c,state),
    secondary:c.secondary_entity?readMetric(hass,{entity:c.secondary_entity}):null,
    power:c.power_entity?readMetric(hass,{entity:c.power_entity,name:'当前功率'}):null,
    summary:c.read_only?'只读模式':!online?'请检查实体和连接':state.state==='off'?status:a.hvac_action ? (stateLabels[a.hvac_action]||a.hvac_action) : status,
    auxiliary:(c.auxiliary||[]).map(ref=>{const s=hass?.states?.[ref.entity];return {...ref,name:ref.name||s?.attributes?.friendly_name||ref.entity,state:formattedState(hass,s),disabled:!online||c.read_only||!actionAvailable(s),on:s?.state==='on'};})};
}

// Re-evaluate capabilities at the instant of a click, so stale UI cannot send a stale command.
function commandFor(hass,c,id,input) {
  const state=hass?.states?.[c.entity],caps=capabilities(hass,c,state);
  if (!caps.allowed) throw new Error('当前实体不可操作。');
  let service,data={},targetEntity=c.entity;
  if(id==='power')service=caps.power;
  else {
    const control=caps.controls.find(x=>x.id===id);
    const button=caps.controls.flatMap(x=>x.buttons||[]).find(x=>x.id===id);
    if(button){service=button.service;data={...(button.data||{})};targetEntity=button.entity||c.entity;}
    else if(control){
      service=control.service;
      if(control.kind==='color'){
        if(typeof input!=='string'||!/^#[0-9a-f]{6}$/i.test(input))throw new Error('无效颜色。');
        data={rgb_color:[1,3,5].map(offset=>parseInt(input.slice(offset,offset+2),16))};
      }else if(control.kind==='select'){
        if(!control.options.includes(input))throw new Error('不支持该选项。');
        data={[id==='mode'?(caps.domain==='climate'?'hvac_mode':'operation_mode'):id==='media_source'?'source':['fan_mode','swing_mode','fan_speed'].includes(id)?id:'option']:input};
      }else{
        const raw=number(input);if(raw===null)throw new Error('无效数值。');
        const step=control.step || 1;
        const value=Number(clamp(control.min+Math.round((clamp(raw,control.min,control.max)-control.min)/step)*step,control.min,control.max).toFixed(6));
        if(id==='brightness')data={brightness_pct:value};
        if(id==='color_temperature')data={color_temp_kelvin:Math.round(value)};
        if(id==='temperature')data={temperature:value};
        if(id==='position')data={position:c.invert_position?100-value:value};
        if(id==='volume')data={volume_level:value/100};
        if(id==='media_seek')data={seek_position:value};
        if(id==='percentage')data={percentage:value};
        if(id==='number')data={value};
      }
    }
  }
  if(!service)throw new Error('设备不支持该操作。');
  return {domain:DOMAIN(targetEntity),service,data,target:{entity_id:targetEntity},...(id==='unlock'?{confirmation:'确认解锁门锁？'}:{})};
}

function auxiliaryCommand(hass,c,index) {
  const ref=c.auxiliary?.[index],state=hass?.states?.[ref?.entity],domain=DOMAIN(ref?.entity);
  if(c.read_only || hass?.connected===false || !available(hass?.states?.[c.entity]) || !actionAvailable(state))throw new Error('辅助实体不可操作。');
  let service;
  if(['switch','input_boolean','light','fan'].includes(domain))service=state.state==='off'?'turn_on':'turn_off';
  if(['button','input_button'].includes(domain))service='press';
  if(domain==='script')service='turn_on';
  if(!service || !hasService(hass,domain,service))return {moreInfo:ref.entity};
  return {domain,service,data:{},target:{entity_id:ref.entity}};
}

function actionCommand(hass,c,index) {
  const a=c.actions?.[index];
  if(!a)throw new Error('操作未配置。');
  if(a.action==='more-info')return {moreInfo:a.entity||c.entity};
  if(c.read_only || hass?.connected===false || !available(hass?.states?.[c.entity]))throw new Error('当前实体不可操作。');
  const [domain,service]=a.perform_action.split('.');
  if(!hasService(hass,domain,service))throw new Error(`操作不存在：${a.perform_action}`);
  // Never invent a main-entity target for a different domain (e.g. script or automation).
  return {domain,service,data:{...(a.data||{})},target:a.target?{...a.target}:undefined,confirmation:a.confirmation};
}


const washerStateLabels={idle:'待机中',standby:'待机中',running:'运行中',washing:'洗涤中',rinsing:'漂洗中',spinning:'脱水中',drying:'烘干中',paused:'已暂停',finished:'洗涤完成',completed:'洗涤完成'};

function washerCommand(hass,c,key) {
  const entity=c.washer?.[key];
  if(!entity||!['power','start','night','care','memory','drum_light'].includes(key))throw new Error('未配置可用的洗衣机操作。');
  return auxiliaryCommand(hass,{...c,auxiliary:[{entity}]},0);
}

function washerView(hass,c,v) {
  const fields={};
  for(const [key,definition] of Object.entries(WASHER_FIELDS)) {
    const entity=c.washer?.[key]||(key==='phase'?c.secondary_entity:undefined);
    if(!entity)continue;
    const state=hass.states?.[entity],metric=readMetric(hass,{entity,name:definition.name,precision:key==='energy'?3:1});
    if(!v.online)Object.assign(metric,{text:'—',unit:'',number:null,valid:false});
    const raw=String(state?.state||'').toLowerCase();
    let text=metric.text,warning=false;
    if(metric.valid){
      text=washerStateLabels[raw]||text;
      if(key==='door')text=({on:'已打开',off:'已关闭',open:'已打开',closed:'已关闭'})[raw]||text;
      if(key==='child_lock')text=({on:'已锁定',off:'已解锁',locked:'已锁定',unlocked:'已解锁'})[raw]||text;
      if(key==='error'){warning=metric.number!==0&&!['none','ok','off','无','正常'].includes(raw);text=warning?`故障 ${metric.text}`:'无故障';}
      if(['overheat','detergent_status'].includes(key)){warning=['on','true','1','problem','low','过高','不足','异常'].includes(raw);text=warning?(key==='overheat'?'水温过高':'洗涤剂不足'):['off','false','0','normal','ok','正常'].includes(raw)?'正常':text;}
      if(key==='door')warning=['on','open'].includes(raw);
    }
    fields[key]={...metric,text,key,icon:definition.icon,group:definition.group,warning,on:raw==='on'};
  }
  const state=hass.states?.[c.entity];
  const status=v.online?(washerStateLabels[state?.state]||v.status):v.status;
  const phase=fields.phase?.valid?fields.phase.text:status;
  const controls=['start','power'].filter(key=>fields[key]).map(key=>{
    const field=fields[key];let command;
    try{command=washerCommand(hass,c,key);}catch{ /* Show unavailable bound controls disabled. */ }
    const toggle=['switch','input_boolean'].includes(DOMAIN(field.entity));
    return {...field,disabled:!command||!!command.moreInfo,label:key==='power'?(field.on?'关闭电源':'开启电源'):toggle?(field.on?'暂停洗涤':'启动洗涤'):'启动洗涤',icon:key==='power'?'mdi:power':toggle&&field.on?'mdi:pause':'mdi:play'};
  });
  // Legacy configurations may use a switch as their main entity.
  if(!fields.power&&v.caps.power){let enabled=false;try{enabled=!!commandFor(hass,c,'power');}catch{}
    controls.push({key:'main-power',label:v.off?'开启电源':'关闭电源',icon:'mdi:power',disabled:!enabled});}
  return {fields,status,phase,controls,hasRemaining:!!(c.primary_entity||c.primary_attribute||v.primary.number!==null),
    progress:c.progress_entity&&v.online?v.primary.ratio:null,
    groups:group=>Object.values(fields).filter(field=>field.group===group),
    alerts:Object.values(fields).filter(field=>field.warning&&field.key!=='door')};
}


const LIGHT_DEVICES=['wall_light','spotlight','downlight','pendant_light','led_strip','bathroom_mirror'];
const COVER_DEVICES=['curtain','screen','projector_lift'];
const ORVIBO_PASSWORD_CARD='orvibo-smart-control-temp-password-card';
const ONVIF_PTZ_DIRECTIONS={ptz_up:{tilt:'UP'},ptz_down:{tilt:'DOWN'},ptz_left:{pan:'LEFT'},ptz_right:{pan:'RIGHT'}};
const CAMERA_PTZ_SERVICE='camera_ptz';
const CAMERA_RESOLUTION_SERVICE='set_camera_stream_resolution';
const DOOR_EVENT_PLACEHOLDERS=new Set(['','无','none','null','unknown','unavailable']);

function doorEventLabel(item){
  const state=typeof item?.state==='string'?item.state.trim():'';
  if(DOOR_EVENT_PLACEHOLDERS.has(state.toLowerCase()))return '';
  const label=typeof item.attributes?.event_type==='string'?item.attributes.event_type.trim()||state:state;
  return DOOR_EVENT_PLACEHOLDERS.has(label.toLowerCase())?'':label;
}

function doorLockBattery(hass,c,online){
  const refs=[
    c.features?.battery&&{entity:c.features.battery},
    hass.states?.[c.entity]?.attributes?.battery_level!=null&&{entity:c.entity,attribute:'battery_level',unit:'%'},
    c.features?.lithium_battery&&{entity:c.features.lithium_battery},
  ].filter(Boolean);
  const readings=refs.map(ref=>readMetric(hass,ref));
  const battery=readings.find(reading=>reading.valid)||readings[0];
  return battery&&(!online?{...battery,text:'—',unit:''}:battery);
}

function orviboLockDevice(hass,c,v,service){
  if(c.device!=='door_lock'||!v.online||!hass.callWS||!hasService(hass,'orvibo_smart_control',service))return '';
  const entry=hass.entities?.[c.entity]||Object.values(hass.entities||{}).find(item=>item.entity_id===c.entity);
  if(entry?.platform&&entry.platform!=='orvibo_smart_control')return '';
  return entry?.device_id||c.device_id||'';
}

async function orviboLockScope(hass,deviceId,entityId){
  const [entities,devices]=await Promise.all(['entity','device'].map(kind=>hass.callWS({type:`config/${kind}_registry/list`})));
  const device=devices.find(item=>item.id===deviceId);
  const identifier=device?.identifiers?.find(([domain,id])=>domain==='orvibo_smart_control'&&id)?.[1];
  const scopedEntities=entities.filter(item=>item.device_id===deviceId&&item.platform==='orvibo_smart_control');
  const entity=scopedEntities.find(item=>item.entity_id===entityId);
  if(!identifier||!entity)throw new Error('未找到当前门锁的欧瑞博设备绑定。');
  return {identifier:String(identifier),entryId:entity.config_entry_id,device,entities:scopedEntities};
}

async function orviboSnapshotRecords(hass,scope,limit){
  const result=await hass.callWS({
    type:'call_service',domain:'orvibo_smart_control',service:'list_events',return_response:true,
    service_data:{device_id:scope.identifier,media_type:'image',limit,...(scope.entryId?{entry_id:scope.entryId}:{})},
  });
  if(result?.response?.error||!Array.isArray(result?.response?.events))throw new Error('无法读取本地抓拍列表。');
  const captures=new Map();
  for(const event of result.response.events){
    if(event?.type!=='image'||String(event.device_id)!==scope.identifier||
       typeof event.media_id!=='string'||!event.media_id.startsWith('media-source://orvibo_smart_control/archive/')||captures.has(event.media_id))continue;
    captures.set(event.media_id,{id:event.media_id,time:number(event.time)});
    if(captures.size===limit)break;
  }
  return [...captures.values()];
}

async function resolveOrviboSnapshot(hass,mediaId){
  const result=await hass.callWS({type:'media_source/resolve_media',media_content_id:mediaId});
  const prefix='/api/orvibo_smart_control/media/',localPrefix=hass.hassUrl?.(prefix);
  if(typeof result?.url==='string'){
    if(result.url.startsWith(prefix))return hass.hassUrl?.(result.url)||result.url;
    if(localPrefix&&result.url.startsWith(localPrefix))return result.url;
  }
  throw new Error('抓拍图片地址无效。');
}

function cameraPlatform(hass,entity){
  const entry=Array.isArray(hass.entities)?hass.entities.find(item=>item.entity_id===entity):hass.entities?.[entity];
  return entry?.platform;
}

function onvifPtzTarget(hass,c){
  if(c.device!=='camera'||DOMAIN(c.entity)!=='camera'||c.onvif_ptz==='off'||!hasService(hass,'onvif','ptz'))return '';
  const target=c.onvif_ptz_entity||c.entity;
  return DOMAIN(target)==='camera'&&cameraPlatform(hass,target)==='onvif'?target:'';
}

function orviboPtzTarget(hass,c){
  if(c.device!=='camera'||DOMAIN(c.entity)!=='camera'||!hasService(hass,'orvibo_smart_control',CAMERA_PTZ_SERVICE))return '';
  const attrs=hass.states?.[c.entity]?.attributes;
  if(attrs?.ptz_supported!==true||(attrs.video_mode!=null&&attrs.video_mode!=='live'))return '';
  const platform=cameraPlatform(hass,c.entity);
  if(platform&&platform!=='orvibo_smart_control')return '';
  if(c.onvif_ptz_entity&&onvifPtzTarget(hass,c))return '';
  return c.entity;
}

function cameraStreamResolution(hass,c){
  if(c.device!=='camera'||!hasService(hass,'orvibo_smart_control',CAMERA_RESOLUTION_SERVICE))return null;
  const attrs=hass.states?.[c.entity]?.attributes,options=attrs?.stream_resolution_options;
  if(!options||typeof options!=='object'||Array.isArray(options))return null;
  const choices=Object.entries(options).filter(([,label])=>typeof label==='string'&&label);
  const value=attrs.stream_resolution;
  return choices.length>1&&choices.some(([id])=>id===value)?{choices,value}:null;
}

function deviceView(hass,c,v){
  const fields={},orviboPtz=orviboPtzTarget(hass,c),ptzTarget=orviboPtz||onvifPtzTarget(hass,c);
  for(const [key,definition] of Object.entries(DEVICE_FIELDS[c.device]||{})){
    const entity=c.features?.[key];
    if(!entity){
      if(ptzTarget&&Object.hasOwn(ONVIF_PTZ_DIRECTIONS,key)){
        fields[key]={...definition,key,entity:ptzTarget,disabled:!v.online||c.read_only||!available(hass.states?.[ptzTarget])};
      }
      continue;
    }
    const metric=readMetric(hass,{entity,name:definition.name}),state=hass.states?.[entity];
    if(v.online&&['button','input_button'].includes(DOMAIN(entity))&&actionAvailable(state))metric.valid=true;
    if(!v.online)Object.assign(metric,{text:'—',unit:'',number:null,valid:false});
    let text=metric.text,warning=false;
    if(metric.valid){
      if(['button','input_button','script'].includes(DOMAIN(entity))){text='点按执行';metric.unit='';metric.number=null;}
      if(key==='door'){text=({on:'已打开',off:'已关闭',open:'已打开',closed:'已关闭'})[state.state]||text;warning=['on','open'].includes(state.state);}
      if(key==='tamper'){warning=['on','detected','problem'].includes(state.state);text=warning?'防撬报警':['off','clear','normal'].includes(state.state)?'正常':text;}
      if(key==='error'){warning=metric.number!==0&&!['none','no_error','ok','off','无','正常','无错误'].includes(state.state);text=warning?text:'无故障';}
    }
    fields[key]={...definition,...metric,text,key,warning,on:state?.state==='on',disabled:!v.online||c.read_only||!actionAvailable(state)};
  }
  if(orviboPtz)fields.ptz_stop={key:'ptz_stop',name:'停止云台',group:'ptz',icon:'mdi:stop',entity:orviboPtz,disabled:!v.online||c.read_only};
  return {fields,orviboPtz,groups:group=>Object.values(fields).filter(field=>field.group===group)};
}

// Settings open the HA entity dialog, preserving each integration's real options.
function deviceCommand(hass,c,key,input){
  const entity=c.features?.[key],definition=DEVICE_FIELDS[c.device]?.[key];
  if(c.read_only||hass.connected===false||!available(hass.states?.[c.entity]))throw new Error('当前功能不可操作。');
  if(key==='camera-resolution'){
    if(!cameraStreamResolution(hass,c)?.choices.some(([id])=>id===input))throw new Error('当前摄像头不支持此分辨率。');
    return {domain:'orvibo_smart_control',service:CAMERA_RESOLUTION_SERVICE,data:{resolution:input},target:{entity_id:c.entity}};
  }
  const directionalPtz=Object.hasOwn(ONVIF_PTZ_DIRECTIONS,key);
  const orvibo=!entity&&(directionalPtz||key==='ptz_stop')&&orviboPtzTarget(hass,c);
  if(orvibo)return {domain:'orvibo_smart_control',service:CAMERA_PTZ_SERVICE,data:{direction:key.slice(4)},target:{entity_id:orvibo}};
  const onvif=!entity&&directionalPtz&&onvifPtzTarget(hass,c);
  if(onvif){
    if(!available(hass.states?.[onvif]))throw new Error('云台实体暂不可用。');
    const movement=c.onvif_ptz==='RelativeMove'
      ?{move_mode:'RelativeMove',distance:0.1}
      :{move_mode:'ContinuousMove',distance:0.5,continuous_duration:0.4};
    return {domain:'onvif',service:'ptz',data:{...ONVIF_PTZ_DIRECTIONS[key],...movement},target:{entity_id:onvif}};
  }
  if(!entity||!definition)throw new Error('未绑定该设备功能。');
  if(!actionAvailable(hass.states?.[entity]))throw new Error('当前功能不可操作。');
  if(['switch','input_boolean','button','input_button','script'].includes(DOMAIN(entity)))return auxiliaryCommand(hass,{...c,auxiliary:[{entity}]},0);
  return {moreInfo:entity};
}

function devicePicture(hass,entity){
  const picture=hass.states?.[entity]?.attributes?.entity_picture;
  if(typeof picture!=='string')return '';
  // HA supplies authenticated proxy paths; never accept executable/data URLs.
  if(picture.startsWith('/')&&!picture.startsWith('//'))return hass.hassUrl?.(picture)||picture;
  return /^https?:\/\//i.test(picture)?picture:'';
}


function deviceLayout(card,v,art,extras,orviboDeviceId){
  const c=card._config,hass=card._hass,E=escapeHTML,d=deviceView(hass,c,v),f=d.fields;
  if(!['air_conditioner','refrigerator','temperature_humidity','door_lock','vacuum','camera',...LIGHT_DEVICES,...COVER_DEVICES].includes(c.device))return '';
  const detail=card._detailLayout;
  const icon=name=>`<ha-icon icon="mdi:${name}" aria-hidden="true"></ha-icon>`;
  const chevron=icon('chevron-down');
  const main=hass.states?.[c.entity],attrs=main?.attributes||{};
  const statusText=v.online&&['refrigerator','temperature_humidity'].includes(c.device)?'在线':v.status;
  const status=`<span class="status ${!v.online||v.off?'neutral':''}">${E(statusText)}</span>`;
  const hero=(className='')=>{
    const classes=`hero device-art ${className} ${!v.online?'offline':v.off?'inactive':''}`;
    const picture=['refrigerator','door_lock'].includes(c.device)?art.replace('viewBox="0 0 320 210"','viewBox="75 0 170 210"'):art;
    return detail?`<div class="${classes}" aria-hidden="true">${picture}</div>`:`<button class="${classes}" data-info aria-label="查看${E(v.name)}详情">${picture}</button>`;
  };
  const value=(metric,cls='')=>{const toggle=['ON','OFF'].includes(metric?.text);return `<strong class="device-value ${cls} ${toggle?'textual':''}">${E(toggle?v.status:metric?.text||'—')}<small>${E(metric?.unit||'')}</small></strong>`;};
  const controls=list=>list.map(control=>card._control(control)).join('');
  const tile=field=>{
    const direct=['switch','input_boolean','button','input_button','script'].includes(DOMAIN(field.entity));
    const inspect=!direct||c.read_only,toggle=['switch','input_boolean'].includes(DOMAIN(field.entity));
    return `<button class="feature-tile ${field.on?'active':''} ${field.warning?'warning':''}" ${inspect?`data-info="${E(field.entity)}"`:`data-feature="${field.key}"`} ${!inspect&&(field.disabled||card._busy.has('feature-'+field.key))?'disabled':''} aria-label="${E(field.name+'：'+field.text+' '+field.unit)}">${icon(field.icon.replace('mdi:',''))}<span><span class="feature-name">${E(field.name)}</span><strong>${E(field.text)} <small>${E(field.unit)}</small></strong></span><span class="tile-trailing" aria-hidden="true">${toggle?icon(field.on?'toggle-switch':'toggle-switch-off-outline'):'›'}</span></button>`;
  };
  const tiles=fields=>fields.length?`<div class="feature-grid">${fields.map(tile).join('')}</div>`:'';
  const section=(key,label,fields)=>fields.length?`<details class="device-details" data-device-section="${key}"><summary><span>${icon(key==='rooms'?'home-outline':'tune-variant')}${E(label)}</span>${chevron}</summary>${tiles(fields)}</details>`:'';
  const more=(key,label,content)=>content?`<details class="device-details compact-details" data-device-section="${key}"><summary><span>${icon('tune-variant')}${E(label)}</span>${chevron}</summary><div class="detail-content">${content}</div></details>`:'';
  const metric=(entity,attribute,name,unit)=>{
    const m=readMetric(hass,{entity,attribute,name,unit});return v.online?m:{...m,text:'—',unit:'',valid:false};
  };
  const reading=(m,label,ico)=>{
    const content=`${icon(ico)}<span>${E(label)}<strong>${E(m.text)} <small>${E(m.unit)}</small></strong></span>`;
    return detail&&m.entity===c.entity?`<div class="mini-reading">${content}</div>`:`<button class="mini-reading" data-info="${E(m.entity)}">${content}</button>`;
  };
  const tempUnit=hass.config?.unit_system?.temperature||'°C';
  const isLock=c.device==='door_lock',isCamera=c.device==='camera';
  const battery=isLock?doorLockBattery(hass,c,v.online):f.battery||(attrs.battery_level!=null?metric(c.entity,'battery_level','电池电量','%'):null);
  const customReadout=attribute=>v.primary.number!==null&&(
    c.primary_entity&&c.primary_entity!==c.entity||c.primary_attribute&&c.primary_attribute!==attribute
  )?`<span class="device-note">${E(v.primary.label)} <strong>${E(v.primary.text+' '+v.primary.unit)}</strong></span>`:'';
  let body='';
  if(c.device==='air_conditioner'){
    const mode=v.caps.controls.find(x=>x.id==='mode');
    const temperature=v.caps.controls.find(x=>x.id==='temperature');
    const indoor=f.indoor_temperature||(attrs.current_temperature!=null?metric(c.entity,'current_temperature','室内温度',tempUnit):null);
    const humidity=f.humidity||(attrs.current_humidity!=null?metric(c.entity,'current_humidity','相对湿度','%'):null);
    const modes=mode?`<div class="mode-chips" role="group" aria-label="运行模式">${mode.options.map(option=>`<button data-command="mode" data-value="${E(option)}" aria-pressed="${option===mode.value}" ${card._busy.has('mode')?'disabled':''}>${icon(({cool:'snowflake',heat:'white-balance-sunny',auto:'autorenew',heat_cool:'autorenew',dry:'water-outline',fan_only:'weather-windy',off:'power'})[option]||'tune-variant')}<span>${E(({cool:'制冷',heat:'制热',auto:'自动',heat_cool:'自动',dry:'除湿',fan_only:'送风',off:'关闭'})[option]||option)}</span></button>`).join('')}</div>`:'';
    const otherControls=controls(v.caps.controls.filter(x=>!['temperature','mode'].includes(x.id)));
    const settings=tiles(d.groups('actions'))+section('settings','舒适与清洁',d.groups('settings'))+section('timers','定时设置',d.groups('timers'));
    const readings=[[indoor,'thermometer'],[humidity,'water-outline'],[f.outdoor_temperature,'thermometer']]
      .filter(([metric])=>metric).map(([metric,icon])=>reading(metric,metric.name,icon)).join('');
    const environment=readings?`<div class="environment-readings">${readings}</div>`:'';
    const overview=`<section class="device-overview climate-overview"><div class="climate-target">
      ${temperature?card._control(temperature)+customReadout('temperature'):`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`}
      ${v.online&&!c.read_only&&v.summary!==v.status?`<span class="device-note">${E(v.summary)}</span>`:''}</div>${hero()}</section>`;
    body=detail?`${overview}${environment}
      <section class="climate-options">${modes}${otherControls}<slot name="more-info-extras"></slot></section>
      ${more('climate-advanced','更多设备功能',settings)}`:
      `${overview}${environment}
      ${c.compact?'':`<section class="control-surface climate-controls">${modes}${otherControls}</section>`}
      ${c.compact?more('climate-settings','模式与更多设置',modes+otherControls+settings):settings}`;
  }else if(c.device==='refrigerator'){
    const zones=[f.fridge_temperature||{...v.primary,entity:c.primary_entity||c.entity,name:'冷藏室'},f.freezer_temperature||(v.secondary?{...v.secondary,name:'冷冻室'}:null),f.variable_temperature].filter(Boolean);
    body=`<section class="fridge-overview">${hero()}<div class="temperature-zones">${zones.map((m,i)=>`<button class="temperature-zone" data-info="${E(m.entity)}"><span>${icon(i===1?'snowflake':'thermometer')}${E(m.name)}</span>${value(v.online?m:{text:'—'})}</button>`).join('')}</div></section>
      ${d.groups('settings').length?(c.compact?section('fridge-settings','温区与保鲜设置',d.groups('settings')):`<div class="section-caption">温区与保鲜设置</div>${tiles(d.groups('settings'))}`):''}`;
  }else if(c.device==='temperature_humidity'){
    const temperature={...v.primary,entity:c.primary_entity||c.entity};
    body=`<section class="sensor-overview">
      <div class="sensor-readings"><button class="sensor-reading" data-info="${E(temperature.entity)}"><span class="device-kicker">${icon('thermometer')}温度</span>${value(temperature)}</button>${v.secondary?`<button class="sensor-reading" data-info="${E(v.secondary.entity)}"><span class="device-kicker">${icon('water-outline')}相对湿度</span>${value(v.online?v.secondary:{text:'—'})}</button>`:''}</div>
      ${hero('sensor-art')}</section>
      ${battery||!detail?`<div class="sensor-footer">${battery?`<span>${icon('battery-outline')}${E(battery.text+' '+battery.unit)}</span>`:''}${detail?'':`<button data-info>查看历史 ${icon('chart-line')}</button>`}</div>`:''}`;
  }else if(LIGHT_DEVICES.includes(c.device)){
    const kelvin=v.caps.controls.find(x=>x.id==='color_temperature'),brightness=v.caps.controls.find(x=>x.id==='brightness');
    const brightnessPresets=brightness?`<div class="preset-row brightness-presets" aria-label="快捷亮度">${[25,50,75,100].map(n=>`<button data-command="brightness" data-value="${n}" aria-pressed="${brightness.value===n}" ${card._busy.has('brightness')?'disabled':''}>${n}%</button>`).join('')}</div>`:'';
    const temperaturePresets=kelvin?`<div class="temperature-presets" aria-label="快捷色温">${[kelvin.min,Math.max(kelvin.min,Math.min(kelvin.max,4000)),kelvin.max].filter((n,i,a)=>a.indexOf(n)===i).map((n,i)=>`<button data-command="color_temperature" data-value="${n}" aria-pressed="${Math.abs(kelvin.value-n)<50}" ${card._busy.has('color_temperature')?'disabled':''}><i style="--swatch:${['#f4be85','#efe6ce','#c6dff4'][i]}"></i><span>${['暖光','自然光','冷光'][i]}</span><small>${n} K</small></button>`).join('')}</div>`:'';
    const colors=controls(v.caps.controls.filter(x=>x.id!=='brightness'));
    const overview=`<section class="device-overview light-overview">${hero()}
      <div class="light-level">${brightness?card._control(brightness)+(!c.compact?brightnessPresets:'')+customReadout('brightness'):v.primary.number!==null?`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`:''}</div></section>`;
    body=overview+(c.compact?more('light-settings','快捷亮度与灯光设置',brightnessPresets+colors+temperaturePresets):
      `<section class="control-surface light-controls">${colors}${temperaturePresets}</section>`);
  }else if(COVER_DEVICES.includes(c.device)){
    const position=v.caps.controls.find(x=>x.id==='position');
    const openPresets=position&&!c.compact?`<div class="preset-row" aria-label="快捷位置">${[0,25,75,100].map(n=>`<button data-command="position" data-value="${n}" aria-pressed="${position.value===n}" ${card._busy.has('position')?'disabled':''}>${n}%</button>`).join('')}</div>`:'';
    body=`<section class="cover-overview">${hero()}
      <div class="position-control">${position?card._control(position)+openPresets+customReadout('current_position'):v.primary.number!==null?`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`:''}</div></section>
      <section class="control-surface cover-controls">${controls(v.caps.controls.filter(x=>x.kind==='buttons'))}</section>`;
  }else if(c.device==='vacuum'){
    const progress=f.progress||(c.progress_entity?metric(c.progress_entity,undefined,'清洁进度','%'):null),ratio=progress?.valid?number(progress.text):null;
    const readings=[f.cleaning_time,f.cleaned_area,f.current_room].filter(Boolean);
    const primaryControls=v.caps.controls.filter(x=>x.kind==='buttons').map(x=>({...x,buttons:x.buttons.filter(b=>['start','pause','return_home'].includes(b.id))})).filter(x=>x.buttons.length);
    const advancedControls=v.caps.controls.map(x=>x.kind==='buttons'?{...x,buttons:x.buttons.filter(b=>!['start','pause','return_home'].includes(b.id))}:x).filter(x=>x.kind!=='buttons'||x.buttons.length);
    const settings=tiles(d.groups('actions'))+section('station','基站与任务状态',d.groups('station'))+section('settings','更多清洁设置',d.groups('settings').filter(x=>!['cleaning_mode','suction','wetness'].includes(x.key)))+section('rooms','分房间清洁',d.groups('rooms'));
    const quickSettings=tiles(d.groups('settings').filter(x=>['cleaning_mode','suction','wetness'].includes(x.key)));
    const progressMarkup=ratio!==null?`<div class="cleaning-progress"><div class="control-label"><span>清洁进度</span><output>${E(progress.text)}%</output></div><div class="device-progress" role="progressbar" aria-label="清洁进度" aria-valuenow="${Math.max(0,Math.min(100,ratio))}" aria-valuemin="0" aria-valuemax="100"><span style="width:${Math.max(0,Math.min(100,ratio))}%"></span></div></div>`:'';
    body=`<section class="device-overview vacuum-overview"><div><strong class="device-state">${E(v.status)}</strong>${battery?`<span class="device-note">${icon('battery-outline')}${E(battery.text+' '+battery.unit)}</span>`:''}${progressMarkup}</div>${hero()}</section>
      ${readings.length?`<div class="environment-readings">${readings.map(m=>reading(m,m.name,m.key==='current_room'?'home-outline':m.key==='cleaned_area'?'ruler-square':'timer-outline')).join('')}</div>`:''}
      <section class="control-surface vacuum-controls">${controls(c.compact?primaryControls:v.caps.controls)}${c.compact?'':quickSettings}</section>
      ${c.compact?more('vacuum-settings','清洁与基站设置',controls(advancedControls)+quickSettings+settings):settings}`;
  }else if(c.device==='door_lock'){
    const locked=v.online&&['locked','已上锁'].includes(main?.state);
    const unsafe=v.online&&(['unlocked','jammed','未上锁'].includes(main?.state)||f.tamper?.warning||f.door?.warning);
    const tone=unsafe?'warning':locked?'secure':'';
    const event=f.event,picture=v.online&&f.snapshot?devicePicture(hass,f.snapshot.entity):'';
    const archive=card._snapshotArchive,snapshots=archive?.items||[];
    const snapshotStrip=snapshots.length?`<div class="snapshot-strip" aria-label="本地抓拍记录">${snapshots.map((item,index)=>{
      const time=item.time===null?'':formatDeviceTime(item.time*1000);
      const label=`查看第 ${index+1} 张抓拍${time?' · '+time:''}`;
      return `<button class="snapshot-thumb" data-archive-snapshot="${E(item.id)}" aria-label="${E(label)}"><span class="snapshot-thumb-image">${icon('camera-outline')}<img data-archive-image="${E(item.id)}" alt="" loading="lazy"></span><time>${E(time||'时间未知')}</time></button>`;
    }).join('')}</div>`:'';
    const history=card._history,items=history?.items||[];
    const currentEvent=event?.valid?hass.states[event.entity]:null;
    const currentLabel=doorEventLabel(currentEvent);
    const lastEvent=card._lastDoorEvent,historyEvent=items[0];
    const timeOf=item=>Date.parse(item?.last_changed||item?.last_updated);
    const fallbackEvent=!historyEvent||timeOf(lastEvent)>=timeOf(historyEvent)?lastEvent:historyEvent;
    const recent=v.online?(currentLabel?currentEvent:fallbackEvent):null;
    const recentLabel=currentLabel&&DOMAIN(event.entity)==='sensor'?event.text:doorEventLabel(recent);
    const recentTime=recent?formatDeviceTime(recent.last_changed||recent.last_updated):'';
    const safety=[f.door,f.tamper].filter(Boolean);
    const lockControls=v.caps.lockInfo?`<div class="button-row"><button data-info="${E(v.caps.lockInfo)}">解锁</button></div>`:controls(v.caps.controls)||
      `<div class="button-row"><button class="lock-unavailable" aria-label="解锁" aria-describedby="lock-unavailable-note" disabled>解锁<small id="lock-unavailable-note">${c.read_only?'只读模式':!v.online?'设备离线':'无可用的远程解锁入口'}</small></button></div>`;
    const accessTiles=tiles([f.temporary_code,f.authorizations].filter(Boolean));
    const accessMessage=card._orviboAccess?.deviceId===orviboDeviceId&&card._orviboAccess?.error||'正在加载欧瑞博授权面板…';
    const accessContent=accessTiles||(orviboDeviceId?
      `<slot name="orvibo-lock-access" data-device-id="${E(orviboDeviceId)}"><p class="lock-access-note">${E(accessMessage)}</p></slot>`:
      `<p class="lock-access-note">${c.read_only?'只读模式':!v.online?'设备离线':'未绑定临时密码或授权列表实体'}</p>`);
    const doorbell=f.doorbell;
    const doorbellControl=doorbell?`<button class="lock-doorbell" data-info="${E(doorbell.entity)}">${icon('bell-outline')}<span>${E(doorbell.name)}<small>${E(doorbell.text+(doorbell.unit?' '+doorbell.unit:''))}</small></span></button>`:'';
    body=`<div class="lock-overview ${tone}"><section class="lock-summary ${tone}">${icon(locked||!v.online?'lock-outline':'lock-open-outline')}<div><strong class="device-state">${E(v.status)}</strong>${safety.length?`<div class="lock-safety">${safety.map(m=>`<button data-info="${E(m.entity)}" aria-label="${E(m.name+'：'+m.text)}">${icon(m.icon.replace('mdi:',''))}${E(m.text)}</button>`).join('')}</div>`:''}</div>${detail||!c.compact?hero('lock-art'):''}</section>
      <div class="lock-controls"><div class="lock-actions">${lockControls}</div>${doorbellControl}</div></div>
      ${event?`<button class="recent-event" data-info="${E(event.entity)}"><span class="recent-event-icon">${icon('door-closed')}</span><span class="feature-name">最近开门<strong>${E(recentLabel||'—')}</strong><span class="event-date">${E(recentTime)}</span></span></button>
      <div class="history-heading"><button data-history aria-expanded="${!!card._historyOpen}">${icon('history')}<span>开门记录</span>${history&&!history.loading&&!history.error?`<span class="history-count">${items.length}</span>`:''}${chevron}</button><button data-history-refresh aria-label="刷新开门记录" title="刷新开门记录">${icon('refresh')}</button></div>
      ${card._historyOpen?`<div class="history-list" aria-live="polite" aria-busy="${!!history?.loading}">${history?.error?`<p>${E(history.error)}</p><button data-info="${E(event.entity)}">查看 HA 历史 ›</button>`:items.length?items.map(item=>`<div class="history-item">${icon('key-outline')}<span><strong>${E(doorEventLabel(item))}</strong><time>${E(formatDeviceTime(item.last_changed||item.last_updated))}</time></span></div>`).join(''):history?.loading?'<p>正在读取记录…</p>':'<p>近 7 天没有可用记录</p>'}</div>`:''}`:''}
      ${f.snapshot||archive?`<section class="lock-snapshot"><div class="snapshot-heading"><div class="section-caption">${icon('camera-outline')}猫眼抓拍${snapshots.length?`<span class="history-count">${snapshots.length}</span>`:''}</div>${archive?`<button class="snapshot-refresh" data-snapshot-refresh aria-label="刷新抓拍" title="刷新抓拍" aria-busy="${archive.loading}">${icon('refresh')}</button>`:''}</div><button class="snapshot-button" data-snapshot ${picture?'':'disabled'}>${picture?`<img data-device-picture src="${E(picture)}" alt="猫眼最新抓拍" loading="lazy">`:`<span class="media-unavailable">${icon('camera-outline')}${v.online?'暂无抓拍':'设备离线'}</span>`}</button>
        ${snapshotStrip}${archive?.error||archive&&!snapshots.length?`<p class="snapshot-status" role="status">${E(archive.error||(archive.loading?'正在读取本地抓拍…':'暂无本地抓拍记录'))}</p>`:''}</section>`:''}
      <details class="device-details" data-device-section="access"><summary><span>${icon('tune-variant')}高级功能</span>${chevron}</summary>${accessContent}</details>`;
  }else if(c.device==='camera'){
    const live=card._live&&v.online,liveLabel=live?'暂停实时画面':'播放实时画面';
    const picture=!live&&v.online?devicePicture(hass,c.entity):'';
    const ptzButtons=v.online&&(live||d.orviboPtz)?['ptz_up','ptz_left','ptz_stop','ptz_home','ptz_right','ptz_down'].filter(key=>f[key]).map(key=>{
      const area=key==='ptz_stop'?'home':key==='ptz_home'&&f.ptz_stop?'3 / 3':key.slice(4);
      const field=f[key];
      return `<button style="grid-area:${area}" data-feature="${key}" aria-label="${E(field.name)}" ${field.disabled||card._ptzLocked?'disabled':''}>${icon(field.icon.replace('mdi:',''))}</button>`;
    }).join(''):'';
    const cameraSettings=tiles(d.groups('settings'));
    const resolution=detail?cameraStreamResolution(hass,c):null;
    const preview=live?'<div data-stream-host><slot name="camera-stream"></slot></div>':picture?
      `<img data-device-picture src="${E(picture)}" alt="${E(v.name)}预览">`:
      '<span class="media-unavailable">画面暂不可用</span>';
    body=`<section class="camera-preview" ${live?'data-playing':''}>
      <div class="camera-frame">${preview}</div>
      <div class="camera-feedback">
        ${card._busy.size?'<span class="busy" role="status">正在发送操作…</span>':''}
        ${live?'<span class="status">实时预览</span>':status}
      </div>
      ${v.online?`<button class="camera-live" data-live aria-label="${liveLabel}" title="${liveLabel}">${icon(live?'pause':'play')}</button>`:''}
    </section>
      ${resolution?`<label class="camera-resolution">分辨率<select aria-label="分辨率" data-control="camera-resolution" ${!v.online||c.read_only||card._busy.has('camera-resolution')?'disabled':''}>${resolution.choices.map(([id,label])=>`<option value="${E(id)}" ${id===resolution.value?'selected':''}>${E(label)}</option>`).join('')}</select></label>`:''}
      ${ptzButtons?`<section class="ptz-section"><div><span class="section-caption">云台控制</span><p class="device-note">点按调整镜头方向</p></div><div class="ptz-pad">${ptzButtons}</div></section>`:''}
      ${cameraSettings?`<div class="camera-controls">${cameraSettings}</div>`:''}${section('playback','录像回放',d.groups('playback'))}`;
  }
  const customMetrics=c.metrics&&c.show_stats?v.metrics:[];
  const alerts=Object.values(f).filter(field=>field.warning);
  return `<ha-card class="device-card ${detail?'':'dashboard-card'} ${E(c.device)}-card" style="--accent:var(--soft-${v.accent});--device-action:${v.accent==='warm'?'#925d22':'#286fc4'}" aria-label="${E(v.name)}">
    <header class="header device-header"><div class="identity"><div class="room">${E(v.room)}</div>${isCamera?`<div class="name">${E(v.name)}</div>`:`<button class="name" data-info>${E(v.name)}</button>`}</div>
      ${isLock&&battery?`<button class="battery-badge" data-info="${E(battery.entity)}">${icon('battery-outline')}<span><small>电池电量</small><strong>${E(battery.text+battery.unit)}</strong></span></button>`:''}
      ${!isLock&&!isCamera&&c.device!=='vacuum'?status:''}
      ${v.caps.power?card._powerButton(v):''}
      ${card._detailsButton(isCamera?'查看录像与设备详情':undefined)}</header>
    ${alerts.length?`<div class="device-alert" role="alert">${icon('alert-circle-outline')}${E(alerts.map(x=>x.name+' · '+x.text).join('，'))}</div>`:''}
    ${body}${extras?`<div class="extra device-extras">${extras}</div>`:''}
    ${v.power?`<div class="power-reading"><span>当前功率</span><strong>${E(v.online?v.power.text:'—')} ${E(v.online?v.power.unit:'')}</strong></div>`:''}
    ${customMetrics.length?`<div class="stats device-stats"><div class="stats-title">设备概览</div><div class="metric-grid" style="--metrics:${customMetrics.length}">${customMetrics.map(m=>`<div class="metric"><span class="metric-label">${E(m.name)}</span><span class="metric-value">${E(v.online?m.text:'—')} <small>${E(v.online?m.unit:'')}</small></span></div>`).join('')}</div></div>`:''}
    ${!isCamera&&card._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}${card._error?`<div class="error" role="alert">${E(card._error)}</div>`:''}
  </ha-card>`;
}

function formatDeviceTime(value){
  const date=new Date(value);if(!Number.isFinite(date.getTime()))return '';
  return new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(date);
}


const running=/^(running|washing|rinsing|spinning|drying|heating|boiling|运行中|洗涤中|漂洗中|脱水中|烘干中|加热中|烧水中)$/i;
const stopped=/^(off|idle|standby|paused|finished|completed|error|fault|待机|待机中|已关闭|已暂停|洗涤完成|故障)$/i;

// Motion follows reported operation, never a numeric reading or a pending command.
function deviceMotion(hass,c,v,w){
  if(!v.online||v.off)return '';
  const main=hass.states?.[c.entity],raw=String(main?.state||''),a=main?.attributes||{};
  if(c.device==='washing_machine'){
    const phase=w?.fields.phase,power=w?.fields.power,start=w?.fields.start;
    if(power?.valid&&!power.on||phase?.valid&&stopped.test(hass.states[phase.entity]?.state)||stopped.test(raw))return '';
    const active=phase?.valid?hass.states[phase.entity]?.state:raw;
    return running.test(active)||start?.valid&&start.on?'wash':'';
  }
  if(c.device==='dryer')return running.test(raw)?'dry':'';
  if(['air_conditioner','floor_heating','bathroom_heater','water_heater'].includes(c.device)){
    const action=a.hvac_action;
    if(action&&['idle','off'].includes(action))return '';
    const active=action?['heating','cooling','drying','fan'].includes(action):['heat','cool','heat_cool','dry','fan_only'].includes(raw)||running.test(raw);
    return active?(c.device==='air_conditioner'?'air':'heat'):'';
  }
  if(DOMAIN(c.entity)==='light'||c.device==='bathroom_mirror')return raw==='on'?'light':'';
  if(c.device==='vacuum')return raw==='cleaning'?'clean':raw==='returning'?'return':'';
  if(['curtain','screen','projector_lift'].includes(c.device))return ['opening','closing'].includes(raw)?raw:'';
  if(c.device==='projector')return ['playing','on','buffering'].includes(raw)?'project':'';
  if(c.device==='integrated_stove')return raw==='on'&&number(a.percentage)!==0?'extract':'';
  if(c.device==='tea_machine')return running.test(raw)?'heat':'';
  if(c.device==='door_lock')return ['locking','unlocking'].includes(raw)?'lock':'';
  if(c.device==='camera')return ['recording','streaming'].includes(raw)?'record':'';
  if(c.device==='refrigerator'){
    const freeze=hass.states?.[c.features?.rapid_freeze];
    return available(freeze)&&freeze.state==='on'?'freeze':'';
  }
  return '';
}

const MOTION_CSS=`
.motion-cover-guide,.motion-screen-guide{display:none}.motion-exhaust{opacity:0}
[data-motion=wash] .motion-drum,[data-motion=dry] .motion-drum{transform-box:fill-box;transform-origin:center;animation:soft-tumble 3.8s linear infinite}
[data-motion=dry] .motion-drum{animation-duration:6s}
[data-motion=air] .motion-flow{animation:soft-airflow 2.4s ease-in-out infinite;animation-delay:var(--motion-delay,0s)}
[data-motion=air] .motion-air-glow{animation:soft-breathe 3.8s ease-in-out infinite}
[data-motion=heat] .motion-steam,[data-motion=dry] .motion-steam,[data-motion=extract] .motion-exhaust{animation:soft-steam 3s ease-in-out infinite;animation-delay:var(--motion-delay,0s)}
[data-motion=light] .motion-glow,[data-motion=project] .motion-glow,[data-motion=heat] .motion-glow,[data-motion=freeze] .motion-glow{animation:soft-breathe 4s ease-in-out infinite}
[data-motion=clean] .motion-robot,[data-motion=return] .motion-robot{animation:soft-clean 3.6s ease-in-out infinite}
[data-motion=return] .motion-robot{animation-duration:5s}
[data-motion=clean] .motion-led,[data-motion=project] .motion-led,[data-motion=record] .motion-led{animation:soft-breathe 2.8s ease-in-out infinite}
[data-motion=opening] .motion-cover-guide,[data-motion=closing] .motion-cover-guide,[data-motion=opening] .motion-screen-guide,[data-motion=closing] .motion-screen-guide{display:block}
[data-motion=opening] .motion-guide-left{animation:soft-guide-left 1.8s ease-out infinite}
[data-motion=opening] .motion-guide-right{animation:soft-guide-right 1.8s ease-out infinite}
[data-motion=closing] .motion-guide-left{animation:soft-guide-right 1.8s ease-out infinite}
[data-motion=closing] .motion-guide-right{animation:soft-guide-left 1.8s ease-out infinite}
[data-motion=opening] .motion-travel{animation:soft-travel 1.8s linear infinite}
[data-motion=closing] .motion-travel{animation:soft-travel 1.8s linear infinite reverse}
[data-motion=lock] .motion-handle{transform-box:fill-box;transform-origin:left center;animation:soft-handle 2.4s ease-in-out infinite}
[data-motion]:not([data-motion=""]) .status:not(.neutral):before{animation:soft-status 3s ease-in-out infinite}
:host([motion-paused]) *,:host([motion-paused]) *:before{animation-play-state:paused!important}
@keyframes soft-tumble{to{transform:rotate(360deg)}}
@keyframes soft-airflow{0%{transform:translateY(-5px);opacity:.25}50%{opacity:.85}100%{transform:translateY(8px);opacity:.25}}
@keyframes soft-steam{0%{transform:translateY(3px);opacity:.25}50%{opacity:.8}100%{transform:translateY(-6px);opacity:.25}}
@keyframes soft-breathe{0%,100%{opacity:.55}50%{opacity:.95}}
@keyframes soft-clean{0%,100%{transform:translateX(-4px)}50%{transform:translateX(5px)}}
@keyframes soft-guide-left{0%{transform:translateX(4px);opacity:.25}50%{opacity:.9}100%{transform:translateX(-5px);opacity:.25}}
@keyframes soft-guide-right{0%{transform:translateX(-4px);opacity:.25}50%{opacity:.9}100%{transform:translateX(5px);opacity:.25}}
@keyframes soft-travel{to{stroke-dashoffset:18}}
@keyframes soft-handle{0%,100%{transform:rotate(0)}50%{transform:rotate(7deg)}}
@keyframes soft-status{0%,100%{opacity:.55}50%{opacity:1}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
`;


const DIALOG_VIEWPORT_CSS = `
  --dialog-top:calc(var(--dialog-block-gap) + var(--safe-area-inset-top,env(safe-area-inset-top,0px)));
  --dialog-right:calc(var(--dialog-inline-gap) + var(--safe-area-inset-right,env(safe-area-inset-right,0px)));
  --dialog-bottom:calc(var(--dialog-block-gap) + var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)));
  --dialog-left:calc(var(--dialog-inline-gap) + var(--safe-area-inset-left,env(safe-area-inset-left,0px)));
  position:fixed;inset:var(--dialog-top) var(--dialog-right) var(--dialog-bottom) var(--dialog-left);
  margin:auto;height:fit-content;
  max-width:calc(100vw - var(--dialog-left) - var(--dialog-right));
  max-height:calc(100vh - var(--dialog-top) - var(--dialog-bottom));
  max-height:calc(100dvh - var(--dialog-top) - var(--dialog-bottom));
`;

const CARD_CSS = `
:host{display:block;--soft-bg:#f3f7fc;--soft-panel:#ffffff;--soft-text:#243a55;--soft-muted:#5c7089;--soft-line:#dce6f1;--soft-blue:#286abc;--soft-warm:#ba7a36;--soft-edge:#ffffff;--soft-green:#2c7966;--soft-status:#e8f4ef;--soft-shadow:4px 6px 16px #7892b01a,-3px -3px 9px #ffffffb3;font-family:var(--primary-font-family,"Microsoft YaHei",system-ui,sans-serif);color:var(--soft-text);container-type:inline-size}
:host([dark]){--soft-bg:#202d40;--soft-panel:#293a50;--soft-text:#ecf3fc;--soft-muted:#b5c5da;--soft-line:#40536c;--soft-edge:#40536c;--soft-status:#25483e;--soft-green:#8cdbbb;--soft-blue:#93c5fd;--soft-warm:#edba7e;--soft-shadow:5px 6px 14px #08101e4d,-3px -3px 8px #53637a24}
.device-info{border-radius:50%}
*{box-sizing:border-box}ha-card{display:block;color:var(--soft-text);background:linear-gradient(145deg,color-mix(in srgb,var(--soft-bg),var(--soft-panel) 45%),var(--soft-bg));border:1px solid var(--soft-edge);border-radius:28px;box-shadow:0 6px 24px #45658708;overflow:hidden;padding:20px;position:relative}ha-card:before{display:none}
button,select,input{font:inherit;color:inherit}button,select{border:1px solid var(--soft-line);border-radius:12px;background:var(--soft-panel)}button{cursor:pointer;min-height:44px;padding:9px 12px;transition:background .18s,border-color .18s,transform .18s}button:hover:not(:disabled){background:color-mix(in srgb,var(--accent),var(--soft-panel) 88%)}button:active:not(:disabled){transform:translateY(1px)}button:disabled,select:disabled,input:disabled{opacity:.48;cursor:not-allowed}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.icon-button{width:44px;height:44px;padding:6px;display:flex;align-items:center;justify-content:center;color:var(--soft-blue);box-shadow:var(--soft-shadow);border-color:var(--soft-edge);flex-shrink:0}.icon-button ha-icon{--mdc-icon-size:22px}.header{display:flex;align-items:center;gap:10px;min-width:0}.identity{flex:1;min-width:0;display:flex;flex-direction:column}.identity .room{order:-1;margin:0 0 4px}.name{border:0;background:none;box-shadow:none;padding:0;min-height:0;text-align:left;display:block;font-size:18px;line-height:1.3;font-weight:700;color:var(--soft-text);overflow-wrap:anywhere;text-wrap:balance}.room{font-size:11px;color:var(--soft-muted);margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.status{background:var(--soft-status);color:var(--soft-green);padding:6px 9px;border-radius:20px;font-size:11px;line-height:1.3;display:flex;align-items:center;gap:5px;max-width:108px;flex-shrink:0}.status:before{content:"";width:5px;height:5px;border-radius:50%;background:currentColor;flex-shrink:0}.status.neutral{background:var(--soft-line);color:var(--soft-muted)}.hero{height:202px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse,#ffffff50,transparent 70%);border:0;box-shadow:none;padding:4px 12px 0;min-height:0}.hero:hover:not(:disabled){background:radial-gradient(ellipse,#ffffff70,transparent 70%)}.hero svg{display:block;max-width:320px;width:100%;height:100%;overflow:visible}.hero.inactive{filter:grayscale(.72);opacity:.65}.hero.offline{filter:grayscale(1);opacity:.45}.panel,.stats{background:var(--soft-panel);border:1px solid var(--soft-edge);box-shadow:var(--soft-shadow);border-radius:20px}.panel{padding:17px 14px;display:grid;grid-template-columns:80px minmax(0,1fr);gap:10px 16px;align-items:center}.main-info{min-width:0}.main-title{font-size:16px;font-weight:650;line-height:1.4;margin:0;overflow-wrap:anywhere}.summary{font-size:11px;line-height:1.6;color:var(--soft-muted);margin:5px 0 0;overflow-wrap:anywhere}.controls{margin-top:12px;display:grid;gap:12px;min-width:0}.control-label{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:var(--soft-muted);align-items:center;margin-bottom:5px}.control-label output{font-weight:600;color:var(--soft-text)}input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:44px;margin:0;background:transparent;cursor:pointer;accent-color:var(--accent)}input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:5px;background:var(--soft-line)}input[type=range]::-moz-range-track{height:6px;border-radius:5px;background:var(--soft-line)}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border:4px solid var(--soft-panel);border-radius:50%;background:var(--accent);margin-top:-8px;box-shadow:0 1px 5px #23334c4d}input[type=range]::-moz-range-thumb{width:16px;height:16px;border:4px solid var(--soft-panel);border-radius:50%;background:var(--accent)}.color-temperature::-webkit-slider-runnable-track{background:linear-gradient(90deg,#e5ac6e,#efeee4,#94bdf0)!important}.color-temperature::-moz-range-track{background:linear-gradient(90deg,#e5ac6e,#efeee4,#94bdf0)!important}.button-row{display:flex;gap:6px;align-items:center}.button-row button{flex:1;min-width:0;font-size:11px;padding:7px 4px}.stepper output{flex:1;min-width:0;text-align:center;font-size:13px;font-weight:600;white-space:nowrap}.stepper button{flex:0 0 44px;font-size:19px;padding:0}.stop{color:var(--soft-blue);font-weight:600}.select-control{display:flex;gap:8px;align-items:center;font-size:10px;color:var(--soft-muted)}.select-control select{min-width:0;flex:1;height:44px;padding:6px 9px;font-size:12px}.extra{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px}.extra button{flex:1;min-width:65px;font-size:11px}.extra button.active{color:var(--soft-blue);background:color-mix(in srgb,var(--soft-blue),var(--soft-panel) 90%)}.power-reading{font-size:11px;margin-top:9px;display:flex;justify-content:space-between;color:var(--soft-muted);gap:8px}.power-reading strong{color:var(--soft-text)}.stats{margin-top:16px;padding:13px 14px 15px}.stats-title{font-size:10px;color:var(--soft-muted);margin-bottom:10px}.metric-grid{display:grid;grid-template-columns:repeat(var(--metrics,3),minmax(0,1fr));gap:10px}.metric{min-width:0;border-left:1px solid var(--soft-line);padding-left:10px}.metric:first-child{padding-left:0;border-left:0}.metric-label{display:block;font-size:10px;color:var(--soft-muted);line-height:1.4;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.metric-value{display:block;font-size:13px;font-weight:650;margin-top:7px;line-height:1.4;overflow-wrap:anywhere}.metric-unit{font-size:10px;font-weight:400;color:var(--soft-muted)}.error{font-size:12px;line-height:1.5;border-radius:10px;background:#c5534814;color:var(--error-color,#b64035);padding:10px;margin-top:14px;overflow-wrap:anywhere}.busy{font-size:10px;color:var(--soft-muted);margin-top:7px} [hidden]{display:none!important}

.generic-overview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,48%);gap:8px;align-items:center;min-height:172px;padding:16px;margin:20px 0;border-radius:22px;background:color-mix(in srgb,var(--soft-blue),var(--soft-bg) 94%)}
.generic-overview>div{min-width:0}.generic-kicker,.generic-state{display:block;font-size:11px;line-height:1.7;color:var(--soft-muted)}.generic-value{display:block;font-size:44px;line-height:1.4;font-weight:650;letter-spacing:-1.5px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.generic-value small{font-size:14px;font-weight:450;letter-spacing:0;margin-left:4px;color:var(--soft-muted)}.generic-value.textual{font-size:25px;letter-spacing:0}.generic-overview .hero{height:140px;padding:0}.generic-card .panel{display:block;padding:16px;border-radius:20px;box-shadow:var(--soft-shadow)}.generic-card .panel>.extra{margin-top:12px}.generic-card .controls:empty{display:none}.generic-card .main-title{font-size:15px}.generic-card .stats{padding:15px 0 0;box-shadow:none;border:0;background:transparent}
.generic-progress{margin:0 0 18px}.generic-progress-track{height:6px;border-radius:6px;background:var(--soft-line);overflow:hidden}.generic-progress-track>span{display:block;height:100%;background:var(--accent);border-radius:6px}
.availability-note{display:flex;align-items:center;gap:7px;font-size:11px;line-height:1.6;color:var(--soft-muted);background:var(--soft-panel);border:1px solid var(--soft-line);border-radius:12px;padding:10px 12px;margin-top:16px}.availability-note ha-icon{--mdc-icon-size:18px;flex-shrink:0}.availability-note.unavailable{color:#99632c;background:#fbf2e6;border-color:#edd8b9}:host([dark]) .availability-note.unavailable{color:#f1c995;background:#483a29;border-color:#685134}
.dashboard-card .header .icon-button{border-radius:12px;border-color:transparent;background:transparent;box-shadow:none;color:var(--soft-muted)}
.dashboard-card .header .icon-button:hover:not(:disabled){background:var(--soft-panel);color:var(--accent)}
.dashboard-card .header .card-power{border-color:var(--soft-line);color:var(--soft-blue)}
.dashboard-card .header .card-power.is-on{background:var(--soft-blue);border-color:var(--soft-blue);color:var(--soft-bg)}
.dashboard-card .header .card-power.is-on:hover:not(:disabled){background:color-mix(in srgb,var(--soft-blue),var(--soft-text) 15%);color:var(--soft-bg)}
.dashboard-card .header .status{letter-spacing:0;line-height:1.35}
.dashboard-card :is(.device-overview,.cover-overview,.fridge-overview,.washer-overview,.generic-overview,.sensor-overview){
  background:linear-gradient(120deg,color-mix(in srgb,var(--overview-color,var(--accent)),var(--soft-bg) 88%),var(--soft-bg));
  border:1px solid color-mix(in srgb,var(--overview-color,var(--accent)),var(--soft-line) 90%);
}
.dashboard-card .hero{background:none}
.dashboard-card .hero:hover:not(:disabled){background:radial-gradient(ellipse,color-mix(in srgb,var(--soft-panel),transparent 32%),transparent 70%)}
.card-main-control .control-label,.climate-target .control-label{font-size:11px;line-height:1.35}
.card-main-control:has(.stepper) .control-label,.climate-target:has(.stepper) .control-label{margin-bottom:3px}
:is(.card-main-control,.climate-target) .stepper{display:grid;grid-template-columns:repeat(2,44px);gap:6px;width:max-content;max-width:100%}
:is(.card-main-control,.climate-target) .stepper output{grid-area:1/1/2/3;text-align:start;font-size:clamp(24px,9cqi,42px);font-weight:680;line-height:1.14;letter-spacing:-.04em}
:is(.card-main-control,.climate-target) .stepper button{min-width:44px;padding:0;box-shadow:none;border-color:var(--soft-line)}
.card-main-control .control-label output{font-size:20px;line-height:1.05;font-variant-numeric:tabular-nums}
.generic-card .panel{background:transparent;border:0;padding:0;box-shadow:none}
.generic-card .panel>.controls,.generic-card .panel>.extra{margin-top:0}
.generic-card .panel>.controls+.extra{margin-top:10px}
.generic-card .extra button{min-height:44px;font-size:12px}
.generic-card .metric-summary{padding:10px 0 0;border-top:1px solid var(--soft-line);border-radius:0}
.generic-reading{display:flex;justify-content:space-between;gap:8px;margin:9px 0 0;color:var(--soft-muted);font-size:11px;overflow-wrap:anywhere}
.generic-reading strong{color:var(--soft-text);text-align:end;font-variant-numeric:tabular-nums}
.generic-card .generic-overview:has(.card-main-control){grid-template-columns:minmax(0,1fr) minmax(0,37%)}
input[type=range]:not(.color-temperature)::-webkit-slider-runnable-track{
  background:linear-gradient(var(--range-direction,to right),var(--accent) 0 var(--range-progress,0%),var(--soft-line) var(--range-progress,0%) 100%);
}
input[type=range]:not(.color-temperature)::-moz-range-progress{background:var(--accent);height:6px;border-radius:5px}
:host(:dir(rtl)){--range-direction:to left}
@container(max-width:340px){ha-card{padding:14px}.header{gap:7px}.header>.device-icon{display:none}.generic-overview{padding:12px;min-height:155px;margin:16px 0}.generic-value{font-size:38px}.generic-overview .hero{height:130px}.name{font-size:16px}.hero{height:180px;padding:0 5px}.panel{grid-template-columns:74px minmax(0,1fr);padding:14px 10px;gap:10px}.status{font-size:9px;padding:5px 6px;max-width:67px}.stats{padding:12px 10px}.metric-grid{gap:6px}.metric{padding-left:6px}.metric-value{font-size:12px}}
@container(max-width:260px){.panel{grid-template-columns:1fr}.main-info{text-align:center}.status{display:none}.generic-overview{grid-template-columns:minmax(0,1fr) minmax(0,44%);gap:2px;padding:10px}.generic-value{font-size:32px}.generic-value.textual{font-size:22px}.generic-overview .hero{height:120px}.hero{height:155px}.metric-grid{grid-template-columns:1fr}.metric{border:0;padding:0}.metric-value{margin-top:2px}}
@media(prefers-reduced-motion:reduce){*,*:before{transition:none!important}}
${MOTION_CSS}
`;

const EDITOR_CSS = `
:host{display:block;color:var(--primary-text-color,#23334c);font-family:var(--primary-font-family,system-ui,sans-serif)}*{box-sizing:border-box}.form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}.form>*,label{min-width:0}.help{line-height:1.7;overflow-wrap:anywhere}.full{grid-column:1/-1}label{display:flex;flex-direction:column;gap:7px;font-size:13px}select,input{width:100%;min-height:42px;border:1px solid var(--divider-color,#ccd8e7);border-radius:9px;background:var(--card-background-color,#fff);color:inherit;font:inherit;padding:8px}.check{flex-direction:row;align-items:center}.check input{width:18px;min-height:18px}details{grid-column:1/-1;border-top:1px solid var(--divider-color,#ccd8e7);padding-top:16px}summary{cursor:pointer;font-weight:600;margin-bottom:14px}p{font-size:12px;line-height:1.7;color:var(--secondary-text-color,#71839d)}.help{font-size:12px;padding:12px;border-radius:8px;background:var(--secondary-background-color,#e9eff8)}select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#3f86df);outline-offset:2px}@media(max-width:360px){.form{grid-template-columns:1fr}}
`;

const WASHER_CSS = `
.washer-card{--washer-muted:var(--soft-muted);padding:20px;background:linear-gradient(145deg,color-mix(in srgb,var(--soft-bg),var(--soft-panel) 45%),var(--soft-bg));border-radius:28px}
:host([dark]) .washer-card{--washer-muted:#afbed3;background:linear-gradient(150deg,#29374b,var(--soft-bg) 70%)}
.washer-card:before{display:none}.washer-card button{min-height:44px}.washer-card .header{gap:10px}.washer-card .name{font-size:20px;min-height:28px;letter-spacing:.2px}.washer-card .room{color:var(--washer-muted);font-size:11px;margin:0 0 4px}.washer-card .status{font-size:11px;max-width:100px;padding:6px 9px}
.washer-overview{margin-top:18px;padding:16px 18px 18px;border:1px solid var(--soft-edge);border-radius:20px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%);box-shadow:none}
.washer-label{display:block;font-size:11px;line-height:1.6;font-weight:400;color:var(--washer-muted)}.washer-program{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;border:0;background:transparent;padding:0}.washer-program strong{display:block;font-size:18px;font-weight:650;margin-top:2px;overflow-wrap:anywhere}.washer-chevron{color:var(--washer-muted);font-size:19px;flex-shrink:0}
.washer-hero-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:8px;margin:2px -5px 5px}.washer-card .hero{height:156px;padding:0;background:radial-gradient(ellipse,#90b9e526,transparent 70%)}.washer-card .hero svg{height:100%;width:100%}.washer-countdown{min-width:0;padding-left:5px}.washer-time{font:650 52px/1.15 var(--primary-font-family,"Microsoft YaHei",system-ui,sans-serif);letter-spacing:-2px;margin-top:4px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.washer-time.long{font-size:30px;letter-spacing:-1px}.washer-time>span{display:inline-block;font-size:12px;font-weight:400;letter-spacing:0;margin-left:5px;color:var(--washer-muted)}
.washer-progress-label{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:11px;color:var(--washer-muted);line-height:1.5}.washer-progress-label>span:first-child{display:flex;align-items:center;gap:5px;overflow-wrap:anywhere}.washer-progress-label ha-icon{--mdc-icon-size:16px}.washer-progress-label>span:last-child{font-variant-numeric:tabular-nums;color:var(--soft-text)}.washer-progress{height:5px;border-radius:5px;background:var(--soft-line);margin-top:9px;overflow:hidden}.washer-progress>span{display:block;height:100%;border-radius:5px;background:var(--accent);transition:width .2s}
.washer-quick{display:grid;grid-template-columns:repeat(var(--washer-columns,3),minmax(0,1fr));margin:17px 0;gap:8px}.washer-setting{display:flex;align-items:center;gap:9px;text-align:left;min-width:0;border:0;background:transparent;padding:10px}.washer-setting>span:not(.washer-chevron){flex:1;min-width:0}.washer-setting strong{display:block;font-size:14px;font-weight:600;line-height:1.6;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.washer-setting strong small{font-size:10px;font-weight:400;color:var(--washer-muted)}.washer-setting ha-icon{--mdc-icon-size:18px;color:var(--accent);flex-shrink:0}.washer-quick .washer-setting{display:flex;flex-direction:column;align-items:center;gap:5px;border:1px solid var(--soft-edge);background:color-mix(in srgb,var(--soft-panel),transparent 15%);padding:11px 3px;text-align:center;border-radius:14px}.washer-quick .washer-chevron{display:none}.washer-quick .washer-setting strong{font-size:15px;margin-top:1px}.washer-quick .washer-label{font-size:10px}
.washer-actions{display:flex;gap:9px;margin-top:16px}.washer-actions:empty{display:none}.washer-actions button{display:flex;align-items:center;justify-content:center;gap:7px;flex:1;min-width:0;font-size:12px;font-weight:600;min-height:46px;border-radius:13px;border-color:var(--soft-edge)}.washer-actions ha-icon{--mdc-icon-size:19px}.washer-actions .washer-start{flex:1.5;background:var(--washer-action);color:#fff;border-color:transparent;box-shadow:0 4px 12px color-mix(in srgb,var(--accent),transparent 80%)}.washer-actions .washer-start:hover:not(:disabled){background:color-mix(in srgb,var(--washer-action),#102845 12%)}.washer-extras{margin-top:9px}
.washer-safety{display:flex;flex-wrap:wrap;column-gap:12px;justify-content:center;margin:8px 0 0}.washer-safety button{display:flex;align-items:center;justify-content:center;gap:4px;border:0;background:transparent;font-size:11px;color:var(--washer-muted);padding:5px 0;min-height:44px;overflow-wrap:anywhere}.washer-safety ha-icon{--mdc-icon-size:14px}.washer-safety .warning{color:var(--warning-color,#a46117)}.washer-alert{display:flex;align-items:center;gap:8px;padding:10px 12px;margin-top:14px;border-radius:12px;background:color-mix(in srgb,#bc4c37,transparent 90%);color:var(--error-color,#ab3e2d);font-size:12px;line-height:1.5}.washer-alert ha-icon{--mdc-icon-size:20px;flex-shrink:0}:host([dark]) .washer-alert{color:#ffb1a2}:host([dark]) .washer-safety .warning{color:#edc28e}
.washer-details{margin-top:6px;border-bottom:1px solid var(--soft-line)}.washer-details summary{display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;list-style:none;min-height:46px;font-size:11px;color:var(--washer-muted);border-radius:9px;padding:5px 12px}.washer-details summary::-webkit-details-marker{display:none}.washer-details summary>span:first-child{display:flex;align-items:center;gap:6px}.washer-details summary ha-icon{--mdc-icon-size:17px}.washer-details summary:hover{background:color-mix(in srgb,var(--accent),transparent 94%)}.washer-details summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.washer-details[open] summary>.washer-chevron{transform:rotate(180deg)}.washer-setting-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 5px;padding-bottom:12px}.washer-setting-grid .washer-setting{background:color-mix(in srgb,var(--soft-panel),transparent 25%);border-radius:10px}.washer-setting-grid .washer-setting strong{font-size:12px}.washer-setting-grid .washer-label{font-size:10px}.washer-setting-grid .washer-chevron{font-size:15px}
.washer-usage{padding-top:14px}.washer-usage>.washer-label{font-size:10px;margin-bottom:10px;letter-spacing:.5px}.washer-usage .metric-grid{gap:8px}.washer-usage .metric-label{font-size:10px;color:var(--washer-muted)}.washer-usage .metric-value{font-size:16px;margin-top:4px;font-variant-numeric:tabular-nums}.washer-usage .metric-unit{color:var(--washer-muted)}
@container(max-width:340px){.washer-card{padding:16px}.washer-card .name{font-size:18px}.washer-card .header{gap:6px}.washer-card .status{font-size:10px;padding:5px 7px;max-width:82px}.washer-overview{padding:14px;margin-top:14px}.washer-card .hero{height:140px}.washer-time{font-size:44px}.washer-time>span{font-size:10px}.washer-quick{gap:6px;margin:13px 0}.washer-quick .washer-setting strong{font-size:13px}.washer-safety{column-gap:9px}.washer-setting-grid .washer-setting{gap:6px;padding:9px 6px}.washer-usage .metric-value{font-size:14px}}
@container(max-width:260px){.washer-card{padding:12px}.washer-card .status{display:flex;max-width:70px;font-size:9px}.washer-card .hero{height:120px}.washer-time{font-size:34px}.washer-program strong{font-size:16px}.washer-overview{padding:12px}.washer-quick .washer-setting strong{font-size:12px}.washer-actions{flex-direction:column}.washer-setting-grid{grid-template-columns:1fr}.washer-usage .metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.washer-time.long{font-size:24px}}
.washer-countdown{padding-inline-start:0}
.washer-hero-row{margin:0;grid-template-columns:minmax(0,1fr) minmax(0,42%)}
.washer-program{gap:3px;margin-bottom:3px;width:max-content;max-width:100%;min-height:44px;border-radius:8px}
.washer-program .washer-chevron{margin-inline-start:4px}
.washer-progress-label{margin-top:6px}
`;


const DEVICE_CSS=`
.device-card{padding:22px;--device-inset:inset 2px 2px 6px #8098b61c,inset -2px -2px 6px #ffffff90}
:host([dark]) .device-card{--soft-muted:#afbed3;--soft-blue:#88baf6;--soft-warm:#edba7e;--device-inset:inset 2px 2px 6px #07112345,inset -2px -2px 6px #51607918}
.device-card:before{display:none}.device-header{gap:10px;align-items:center}.device-header .room{margin:0 0 5px;font-size:11px;letter-spacing:.3px}.device-header .name{font-size:20px;letter-spacing:.2px;line-height:1.5}.device-header .icon-button{width:44px;height:44px;border-radius:50%;background:var(--soft-panel)}.device-header .status{font-size:11px;padding:6px 9px;max-width:108px}.device-header button.name:hover{background:none;color:var(--accent)}
.device-overview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,48%);align-items:center;min-height:174px;gap:8px;padding:16px;margin:20px 0;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.device-kicker{font-size:11px;line-height:1.6;color:var(--soft-muted);display:flex;align-items:center;gap:6px}.device-kicker ha-icon{--mdc-icon-size:17px}.device-value{display:block;font-size:50px;line-height:1.35;font-weight:650;letter-spacing:-2px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.device-value.textual{font-size:30px;letter-spacing:0}.device-value small{font-size:18px;line-height:1.3;font-weight:450;letter-spacing:0;margin-left:4px;color:var(--soft-muted)}.device-note{display:flex;align-items:center;gap:5px;color:var(--soft-muted);font-size:11px;line-height:1.6;margin:4px 0 0}.device-note ha-icon{--mdc-icon-size:17px}.device-state{display:block;font-size:25px;line-height:1.5;font-weight:650;overflow-wrap:anywhere}.device-art{height:145px;padding:4px 0;min-width:0}.device-art svg{width:100%;max-width:260px}.control-surface{border-radius:20px;background:var(--soft-panel);border:1px solid var(--soft-edge);padding:16px;box-shadow:0 3px 12px #7892b00d;display:grid;gap:14px}.control-surface:empty{display:none}.device-card .control-label{font-size:11px}.device-card .button-row{flex-wrap:wrap;gap:8px}.device-card .button-row button{min-height:44px;border-radius:12px;font-size:12px;flex:1 1 70px}.device-card .stepper button{flex:0 0 44px;font-size:22px;box-shadow:var(--soft-shadow);border-color:var(--soft-edge)}.device-card .stepper output{font-size:23px;font-variant-numeric:tabular-nums}.device-card .select-control{font-size:11px;min-width:0;flex-wrap:wrap}.device-card .select-control select{height:44px;font-size:12px;flex:1 1 90px}.mode-chips{display:flex;flex-wrap:wrap;gap:7px;padding-top:14px;border-top:1px solid var(--soft-line)}.mode-chips button{flex:1 0 43px;display:flex;align-items:center;flex-direction:column;gap:5px;border:0;background:transparent;font-size:11px;padding:9px 4px;min-height:52px}.mode-chips ha-icon{--mdc-icon-size:19px}.mode-chips [aria-pressed=true],.preset-row [aria-pressed=true]{color:var(--accent);background:color-mix(in srgb,var(--accent),var(--soft-panel) 88%);box-shadow:var(--device-inset)}
.environment-readings{display:grid;grid-template-columns:repeat(auto-fit,minmax(75px,1fr));gap:8px;margin:18px 0}.mini-reading{border:0;background:transparent;min-width:0;display:flex;align-items:flex-start;justify-content:center;gap:6px;padding:4px 0;text-align:left}.mini-reading+.mini-reading{border-left:1px solid var(--soft-line);border-radius:0}.mini-reading>ha-icon{color:var(--accent);--mdc-icon-size:17px;flex-shrink:0}.mini-reading>span{font-size:11px;color:var(--soft-muted);line-height:1.5}.mini-reading strong{display:block;font-size:15px;line-height:1.5;color:var(--soft-text);font-variant-numeric:tabular-nums}.mini-reading small{font-size:10px;font-weight:400}.feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.feature-tile{display:flex;align-items:center;gap:8px;min-width:0;min-height:65px;padding:12px 10px;border:1px solid var(--soft-edge);background:color-mix(in srgb,var(--soft-panel),var(--soft-bg) 25%);border-radius:13px;text-align:left}.feature-tile>ha-icon{--mdc-icon-size:19px;color:var(--accent);flex-shrink:0}.feature-tile>span:not(.tile-trailing){min-width:0;flex:1}.feature-name{font-size:11px;color:var(--soft-muted);display:block;line-height:1.6;overflow-wrap:anywhere}.feature-tile strong{font-size:13px;line-height:1.5;font-weight:550;display:block;overflow-wrap:anywhere}.feature-tile small{font-size:10px;font-weight:400}.tile-trailing{color:var(--soft-muted);font-size:17px;flex-shrink:0}.tile-trailing ha-icon{--mdc-icon-size:21px}.feature-tile.active{border-color:color-mix(in srgb,var(--accent),transparent 70%);background:color-mix(in srgb,var(--accent),var(--soft-panel) 94%)}.feature-tile.active .tile-trailing{color:var(--accent)}
.device-details{border-top:1px solid var(--soft-line);margin-top:18px;padding-top:2px}.device-details summary{padding-inline:12px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px;min-height:48px;cursor:pointer;list-style:none;font-weight:550}.device-details summary::-webkit-details-marker{display:none}.device-details summary>span:first-child{display:flex;align-items:center;gap:8px}.device-details summary ha-icon{--mdc-icon-size:18px;color:var(--soft-muted)}.device-details summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:5px}.device-details summary:hover{background:color-mix(in srgb,var(--accent),transparent 95%)}.device-details[open] summary{margin-bottom:8px}.device-details[open] summary>span:last-child{transform:rotate(180deg)}.device-extras{margin-top:16px}.device-extras button{min-height:40px}.device-stats{box-shadow:none;background:transparent;padding:0;border:0}.section-caption{display:flex;gap:7px;align-items:center;color:var(--soft-muted);font-size:11px;margin:15px 0 10px}.section-caption ha-icon{--mdc-icon-size:18px}.device-footnote{display:flex;align-items:center;gap:6px;color:var(--soft-muted);font-size:10px;line-height:1.7;margin-top:16px}.device-footnote ha-icon{--mdc-icon-size:15px;flex-shrink:0}.device-alert{display:flex;align-items:center;gap:7px;background:#c5751914;border:1px solid #c5751940;color:var(--error-color,#a25b14);padding:10px 12px;border-radius:12px;font-size:12px;line-height:1.5;margin-top:16px}.device-alert ha-icon{--mdc-icon-size:19px;flex-shrink:0}
.fridge-overview{display:grid;grid-template-columns:minmax(0,45%) minmax(0,1fr);gap:12px;align-items:center;margin:20px 0 16px;padding:12px;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.fridge-overview .hero{height:245px}.fridge-overview .hero svg{max-width:none;transform:scale(1.23)}.temperature-zones{display:grid;gap:9px}.temperature-zone{padding:11px 14px;text-align:left;background:var(--soft-panel);border:1px solid var(--soft-edge);border-radius:15px;box-shadow:0 2px 8px #7892b00a}.temperature-zone>span{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--soft-muted)}.temperature-zone ha-icon{--mdc-icon-size:16px;color:var(--accent)}.temperature-zone .device-value{font-size:30px;letter-spacing:-1px;margin-top:2px}.temperature-zone .device-value small{font-size:13px}.sensor-readings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:28px;gap:10px}.sensor-reading{background:transparent;border:0;padding:0 4px;text-align:center;min-width:0}.sensor-reading .device-kicker{justify-content:center}.sensor-reading+.sensor-reading{border-left:1px solid var(--soft-line);border-radius:0}.sensor-reading .device-value{font-size:41px;margin-top:7px;letter-spacing:-1.3px}.sensor-reading .device-value small{font-size:15px}.sensor-art{height:130px;margin-top:15px}.sensor-footer{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding-top:11px;font-size:11px;color:var(--soft-muted)}.sensor-footer>span{display:flex;align-items:center;gap:5px}.sensor-footer ha-icon{--mdc-icon-size:17px}.sensor-footer button{display:flex;align-items:center;gap:5px;background:transparent;border:0;color:var(--accent);font-size:11px;padding:5px 0}
.light-overview{min-height:174px}.light-overview .device-art{height:145px}.light-controls{position:relative}.light-controls input[type=range]{height:44px}.light-controls input[type=range]::-webkit-slider-runnable-track{height:8px}.light-controls input[type=range]::-webkit-slider-thumb{width:22px;height:22px;margin-top:-7px;border-width:4px}.preset-row{display:flex;gap:7px;min-width:0}.preset-row button{flex:1;min-width:0;background:var(--soft-bg);border:0;border-radius:9px;font-size:11px;min-height:44px;padding:9px 2px}.brightness-presets{order:0}.temperature-presets{display:flex;gap:8px;border-top:1px solid var(--soft-line);padding-top:13px}.temperature-presets button{flex:1;display:flex;align-items:center;flex-direction:column;gap:5px;background:transparent;border:1px solid transparent;min-width:0;font-size:11px;padding:8px 4px;border-radius:12px}.temperature-presets i{width:27px;height:27px;border-radius:50%;background:var(--swatch);box-shadow:inset 0 0 0 1px #23334c12,0 3px 5px #23334c14}.temperature-presets small{font-size:9px;color:var(--soft-muted)}.temperature-presets [aria-pressed=true]{border-color:color-mix(in srgb,var(--accent),transparent 65%);background:color-mix(in srgb,var(--accent),var(--soft-panel) 95%)}
.cover-overview{position:relative;margin:20px 0;padding:12px;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.cover-overview .hero{height:185px;padding-right:75px}.cover-controls .button-row{flex-wrap:nowrap}.cover-controls .button-row button{flex:1;min-width:0;font-size:11px}.position-control{display:grid;gap:8px}.cover-controls .stop{color:var(--accent);background:color-mix(in srgb,var(--accent),var(--soft-panel) 92%)}.cleaning-progress{margin:0 0 15px}.device-progress{height:6px;border-radius:8px;background:var(--soft-line);overflow:hidden;box-shadow:var(--device-inset)}.device-progress>span{display:block;height:100%;border-radius:8px;background:var(--accent)}.vacuum-overview .device-art{height:145px}.vacuum-controls .button-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.vacuum-controls [data-command=start]{background:var(--accent);color:white;border-color:var(--accent)}
.battery-badge{display:flex;align-items:center;gap:6px;flex-shrink:0;padding:6px 9px;border-color:var(--soft-line);text-align:left}
.battery-badge ha-icon{color:var(--soft-green);--mdc-icon-size:19px}
.battery-badge small{display:block;font-size:10px;color:var(--soft-muted)}
.battery-badge strong{display:block;font-size:16px;line-height:1.25;font-variant-numeric:tabular-nums}
.lock-summary{display:flex;align-items:center;gap:16px;border-radius:15px;padding:12px 18px;margin-top:18px;background:var(--soft-panel);border:1px solid var(--soft-edge)}
.lock-summary>div{min-width:0}
.lock-summary>ha-icon{--mdc-icon-size:36px;flex-shrink:0;color:var(--soft-muted)}
.lock-summary.secure{background:color-mix(in srgb,var(--soft-green),var(--soft-panel) 94%);border-color:color-mix(in srgb,var(--soft-green),transparent 72%)}
.lock-summary.secure>ha-icon{color:var(--soft-green)}
.lock-summary.warning{border-color:#c5751950}
.lock-safety{display:flex;flex-wrap:wrap;column-gap:12px}
.lock-safety button{display:flex;align-items:center;gap:4px;background:transparent;border:0;font-size:11px;color:var(--soft-muted);padding:2px 6px;min-height:32px}
.lock-safety ha-icon{--mdc-icon-size:14px;flex-shrink:0}
.lock-art{height:125px}
.lock-controls{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-top:8px}
.lock-actions{display:grid;gap:8px;min-width:0}
.lock-actions>.button-row{align-items:stretch}
.lock-unavailable small{display:block;font-size:10px;line-height:1.3;color:var(--soft-muted)}
.lock-doorbell{display:flex;justify-content:center;align-items:center;gap:7px;min-width:0;padding:4px 8px;font-size:12px}
.lock-doorbell ha-icon{--mdc-icon-size:18px;flex-shrink:0;color:var(--soft-muted)}
.lock-doorbell>span{min-width:0;text-align:left}
.lock-doorbell small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;color:var(--soft-muted)}
.recent-event{display:flex;align-items:center;gap:10px;width:100%;border:0;margin-block:8px;padding:10px 12px;background:transparent;text-align:left}
.recent-event-icon{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:12px;background:var(--soft-panel);color:var(--soft-muted)}
.recent-event-icon ha-icon{--mdc-icon-size:19px}
.recent-event strong{display:block;font-size:15px;color:var(--soft-text);line-height:1.35}
.event-date{display:block;min-height:1lh;font-size:11px;color:var(--soft-muted)}
.history-heading{display:flex;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding-block:8px}
.history-heading button{display:flex;align-items:center;gap:8px;border:0;background:transparent;font-size:13px;font-weight:600;padding:0 12px}
.history-heading [data-history-refresh]{width:44px;flex-shrink:0;justify-content:center;padding:0}
.history-heading ha-icon{--mdc-icon-size:18px;color:var(--soft-muted)}
.history-heading [data-history]{flex:1;justify-content:flex-start}
.history-count{border-radius:999px;background:var(--soft-panel);padding:1px 6px;color:var(--soft-muted);font-size:10px;font-variant-numeric:tabular-nums}
:is([data-history],[data-device-section=access]>summary)>ha-icon[icon="mdi:chevron-down"]{--mdc-icon-size:18px;flex:none;color:var(--soft-muted)}
[data-history]>ha-icon[icon="mdi:chevron-down"]{margin-inline-start:auto}
:is([data-history][aria-expanded=true],[data-device-section=access][open]>summary)>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.history-list{max-height:260px;overflow:auto;scrollbar-width:thin}
.history-list p{margin:8px 10px;font-size:11px;line-height:1.6;color:var(--soft-muted)}
.history-item{display:flex;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding:9px 10px}
.history-item>ha-icon{--mdc-icon-size:18px;flex:none;color:var(--soft-muted)}
.history-item strong{display:block;font-size:12px;font-weight:550;overflow-wrap:anywhere}
.history-item time{display:block;margin-top:3px;font-size:10px;color:var(--soft-muted)}
.lock-snapshot{border-top:1px solid var(--soft-line);margin-bottom:20px}
.snapshot-heading{display:flex;align-items:center;justify-content:space-between;gap:8px}
.lock-snapshot .section-caption{font-size:13px;font-weight:600;color:var(--soft-text);margin:10px 0 8px}
.lock-snapshot .section-caption ha-icon{color:var(--soft-muted)}
.snapshot-refresh{display:grid;place-items:center;width:44px;padding:0;border:0;background:transparent;color:var(--soft-muted)}
.snapshot-refresh ha-icon{--mdc-icon-size:18px}
.snapshot-strip{display:grid;grid-auto-flow:column;grid-auto-columns:min(30%,96px);gap:8px;overflow-x:auto;scrollbar-width:thin;margin-top:10px;padding:4px}
.snapshot-thumb{display:grid;gap:4px;min-width:0;padding:0;border:0;background:transparent;text-align:left;font-size:10px;color:var(--soft-muted)}
.snapshot-thumb-image{position:relative;display:grid;place-items:center;aspect-ratio:8/5;border:1px solid var(--soft-line);border-radius:8px;background:var(--soft-panel);overflow:hidden}
.snapshot-thumb-image ha-icon{--mdc-icon-size:18px}
.snapshot-thumb-image img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.snapshot-thumb-image img:not([src]){display:none}
.snapshot-thumb time{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.snapshot-status{font-size:11px;color:var(--soft-muted);margin:8px 0 0}
.snapshot-button{width:100%;display:block;overflow:hidden;padding:0;border:1px solid var(--soft-line);border-radius:12px}
.snapshot-button img{display:block;width:100%;aspect-ratio:16/9;max-height:210px;object-fit:cover}
.snapshot-dialog{
  --dialog-block-gap:12px;--dialog-inline-gap:12px;
  ${DIALOG_VIEWPORT_CSS}
  width:960px;padding:0;border:1px solid var(--soft-line);border-radius:18px;background:var(--soft-bg);color:var(--soft-text);
}
.snapshot-dialog[open]{display:flex;flex-direction:column}
.snapshot-dialog>header,.snapshot-dialog>footer{flex-shrink:0}
.snapshot-dialog::backdrop{background:#101a2acc}
.snapshot-dialog header{display:flex;gap:18px;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--soft-panel)}
.snapshot-dialog h2{margin:0;font-size:15px}
.snapshot-dialog header button{width:44px;font-size:22px;padding:0}
.snapshot-date{display:block;margin-top:4px;color:var(--soft-muted);font-size:11px}
.snapshot-original{display:grid;place-items:center;height:min(54vw,540px);min-height:0;overflow:hidden}
.snapshot-original img{display:block;width:100%;height:100%;min-height:0;object-fit:contain}
.snapshot-navigation{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;padding:8px 12px;border-top:1px solid var(--soft-line);background:var(--soft-panel)}
.snapshot-navigation span{color:var(--soft-muted);font-size:12px;font-variant-numeric:tabular-nums}
.snapshot-navigation button{font-size:12px;padding-inline:8px}
.door_lock-card [data-device-section=access] .feature-grid{grid-template-columns:minmax(0,1fr)}
.lock-access-note{margin:0;padding:6px 12px 10px;color:var(--soft-muted);font-size:12px}
.door_lock-card slot[name=orvibo-lock-access]::slotted(*){display:block;min-width:0}
.media-unavailable{display:flex;align-items:center;justify-content:center;gap:8px;min-height:100px;color:var(--soft-muted);font-size:11px}
.camera-preview{position:relative;margin-top:22px;border-radius:17px;overflow:hidden;box-shadow:var(--soft-shadow);border:1px solid var(--soft-edge);background:var(--soft-panel)}
.camera-frame{aspect-ratio:16/10;background:var(--soft-bg);overflow:hidden;isolation:isolate}
.camera-frame img,.camera-frame [data-stream-host],slot[name=camera-stream]::slotted(ha-camera-stream){display:block;width:100%;height:100%}.camera-frame img{object-fit:cover}
.camera-frame .media-unavailable{height:100%;min-height:0}
.camera-feedback{position:absolute;z-index:1;inset-block-start:10px;inset-inline:10px;display:flex;align-items:flex-start;gap:6px;pointer-events:none}
.camera-feedback .status{display:flex;margin-inline-start:auto;min-width:0;max-width:100%;flex-shrink:1;font-size:11px;overflow-wrap:anywhere}
.camera-feedback .busy{margin:0;padding:6px 9px;border-radius:20px;background:#172438df;color:#f8fbff;line-height:1.3}
.camera-live{position:absolute;z-index:1;inset:0;margin:auto;width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:50%;color:#f8fbff;background:#172438df;border-color:#f8fbff66}
.camera-live:hover:not(:disabled){background:#172438}.camera-live:focus-visible{outline-color:#f8fbff;outline-offset:2px}
@media(hover:hover) and (pointer:fine){
  .camera-preview[data-playing]:not(:hover) .camera-live:not(:focus-visible){opacity:0;pointer-events:none}
}
.ptz-section{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:18px 0;padding-inline:8px}.ptz-section .section-caption{margin:0 0 5px}.ptz-pad{display:grid;grid-template-areas:'. up .' 'left home right' '. down .';grid-template-columns:repeat(3,44px);grid-template-rows:repeat(3,44px);gap:3px;background:var(--soft-panel);padding:8px;border-radius:50%;border:1px solid var(--soft-edge);box-shadow:var(--soft-shadow);flex-shrink:0}.ptz-pad button{border:0;background:transparent;display:flex;align-items:center;justify-content:center;padding:5px;min-height:0;border-radius:50%}.ptz-pad [data-feature=ptz_home],.ptz-pad [data-feature=ptz_stop]{background:var(--soft-bg);color:var(--accent)}.ptz-pad ha-icon{--mdc-icon-size:19px}
.vacuum-controls [data-command=start]{background:var(--device-action);border-color:var(--device-action)}
@container(max-width:340px){.device-card{padding:17px}.device-header .name{font-size:18px}.device-header .status{max-width:79px}.device-header .icon-button{width:44px;height:44px}.device-value{font-size:42px}.device-overview{grid-template-columns:minmax(0,1fr) minmax(0,45%);padding:13px;margin:17px 0}.device-card .control-surface{padding:13px}.feature-tile{gap:6px;padding:10px 8px}.feature-tile>ha-icon{--mdc-icon-size:17px}.feature-tile .tile-trailing ha-icon{--mdc-icon-size:18px}.sensor-reading .device-value{font-size:35px}.sensor-reading .device-value small{font-size:13px}.fridge-overview{gap:10px}.temperature-zone{padding:10px}.mini-reading{gap:3px}.mini-reading strong{font-size:13px}}
@container(max-width:260px){.device-card{padding:14px}.device-header .name{font-size:16px}.device-header .status{display:none}.feature-grid{grid-template-columns:1fr}.device-value{font-size:34px}.device-value small{font-size:14px}.device-overview{min-height:145px;grid-template-columns:minmax(0,1fr) minmax(0,44%);padding:10px;gap:3px}.device-overview .hero{height:140px}.temperature-zone .device-value{font-size:25px}.sensor-reading .device-value{font-size:30px}.fridge-overview{grid-template-columns:minmax(0,40%) minmax(0,1fr)}.fridge-overview .hero{height:210px}.battery-badge{padding:4px;font-size:11px}.device-state{font-size:22px}.device-card .stepper output{font-size:19px}.device-card .stepper button{flex-basis:44px}.device-card .cover-controls .button-row button{font-size:10px;padding:5px 2px}.environment-readings{grid-template-columns:1fr}.mini-reading{justify-content:flex-start;padding:8px 0}.mini-reading+.mini-reading{border-left:0;border-top:1px solid var(--soft-line)}.mini-reading>span{display:flex;justify-content:space-between;width:100%;align-items:center}.ptz-section{flex-wrap:wrap}.sensor-footer{flex-wrap:wrap}.recent-event{flex-wrap:wrap}}
.light-overview,.cover-overview{
  display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);align-items:center;gap:8px;
}
.light-overview{--overview-color:var(--soft-warm)}
.light-overview:has(.light-level:empty),.cover-overview:has(.position-control:empty){grid-template-columns:1fr}
.cover-overview .hero{padding:0;height:145px}
.cover-overview .position-control,.light-overview .light-level{min-width:0}
.light-level .control-label output,.position-control .control-label output{font-size:18px;line-height:1.08}
:host .dashboard-card .control-surface.cover-controls,:host .dashboard-card .control-surface.climate-controls{
  padding:0;border:0;box-shadow:none;background:transparent;
}
.dashboard-card .cover-controls .button-row{gap:5px}
.dashboard-card .cover-controls .button-row button{padding-inline:2px}
.dashboard-card .climate-controls .mode-chips{
  border:1px solid var(--soft-line);border-radius:13px;padding:3px;background:var(--soft-bg);
}
.device-details[open]>summary>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.vacuum-overview .cleaning-progress{margin:8px 0 0}
.sensor-overview{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,30%);align-items:center;gap:12px;
  padding:10px 16px;margin:14px 0 0;border-radius:20px;background:var(--soft-bg);
}
.sensor-overview .sensor-readings{display:grid;grid-template-columns:1fr;gap:4px;margin:0}
.sensor-overview .sensor-reading{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px 8px;
  padding:3px 6px;min-width:0;text-align:start;border:0;border-radius:9px;
}
.sensor-overview .sensor-reading+.sensor-reading{border-top:1px solid var(--soft-line)}
.sensor-overview .sensor-reading .device-value{font-size:clamp(22px,7cqi,36px);margin:0;line-height:1.2}
.sensor-overview .sensor-reading .device-value small{font-size:12px}
.sensor-overview .sensor-art{height:110px;margin:0;padding:0}
.sensor-footer{min-height:44px;padding-top:2px;border:0}
.sensor-footer button{margin-inline-start:auto}
.lock-overview{
  margin-top:14px;padding:10px;border:1px solid var(--soft-line);
  border-radius:18px;background:var(--soft-bg);
}
.lock-overview.secure{
  background:color-mix(in srgb,var(--soft-green),var(--soft-bg) 93%);
  border-color:color-mix(in srgb,var(--soft-green),var(--soft-line) 76%);
}
.lock-overview.warning{border-color:#c5751977}
.lock-overview .lock-summary{margin:0;padding:0 3px;border:0;background:transparent;gap:8px}
.lock-overview .lock-summary>ha-icon{--mdc-icon-size:29px}
.lock-overview .lock-art{height:92px;width:min(112px,27%);margin-inline-start:auto;flex:none;padding:0}
.lock-overview .lock-controls{margin-top:6px}
.dashboard-card .battery-badge{border-color:transparent;background:transparent}
.camera-preview{border-radius:16px;box-shadow:none}
.camera-frame{aspect-ratio:16/9}
.camera-resolution{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-size:13px}
.camera-resolution select{min-width:0;max-width:100%;min-height:38px;padding:4px 9px;border:1px solid var(--soft-line);border-radius:9px;background:var(--soft-bg);color:inherit;font:inherit}
.camera-settings-dialog{
  --dialog-block-gap:16px;--dialog-inline-gap:12px;--accent:var(--soft-blue);
  ${DIALOG_VIEWPORT_CSS}
  width:360px;padding:16px;overflow:auto;border:1px solid var(--soft-line);border-radius:20px;
  background:var(--soft-bg);color:var(--soft-text);color-scheme:light;
}
:host([dark]) .camera-settings-dialog{color-scheme:dark}
.camera-settings-dialog::backdrop{background:#101c30aa}
.camera-settings-dialog header{display:flex;align-items:center;justify-content:space-between;gap:8px}
.camera-settings-dialog h2{margin:0;font-size:18px}
.camera-settings-dialog header button{font-size:22px;box-shadow:none;background:transparent}
.camera-settings-dialog select{min-height:44px;background:var(--soft-panel)}
.camera-settings-dialog [role="status"]{color:var(--soft-muted);font-size:12px}
.camera-entity-details{display:block;margin:16px 0 0 auto;color:var(--soft-blue)}
.camera-controls{
  margin-top:8px;padding:3px 5px;border:1px solid var(--soft-line);
  background:var(--soft-bg);border-radius:13px;
}
.camera-controls .feature-grid{gap:3px}
.camera-controls .feature-tile{min-height:44px;border:0;background:transparent;padding:6px 7px}
.camera-controls .feature-tile.active{background:color-mix(in srgb,var(--accent),var(--soft-bg) 87%)}
@container(max-width:300px){
  .light-overview,.cover-overview{grid-template-columns:minmax(0,30%) minmax(0,1fr)}
  .sensor-overview{grid-template-columns:minmax(0,1fr) minmax(0,24%);gap:4px}
  .sensor-overview .sensor-reading{padding-inline:3px}
  .sensor-overview .sensor-art{height:84px}
}
`;

// Applied after the device styles so compact and spacious layouts share controls.
const COMPACT_CSS = `
:host([compact]) ha-card{padding:15px;border-radius:22px}
:host([compact]) .header{gap:7px;min-height:44px}
:host([compact]) .header .name{font-size:16px;line-height:1.4;text-wrap:balance}
:host([compact]) .header .room{font-size:10px;margin-bottom:2px}
:host([compact]) .header .status{font-size:10px;padding:5px 7px;max-width:78px;flex-shrink:0}
:host([compact]) .header .icon-button{width:44px;height:44px}
:host([compact]) .device-overview,:host([compact]) .generic-overview{min-height:110px;padding:10px 12px;margin:12px 0;border-radius:16px;gap:4px}
:host([compact]) .device-overview .hero,:host([compact]) .generic-overview .hero{height:94px;padding:0}
:host([compact]) .device-value,:host([compact]) .generic-value{font-size:36px;line-height:1.25;letter-spacing:-1px}
:host([compact]) .device-value small{font-size:14px}
:host([compact]) .device-value.textual,:host([compact]) .generic-value.textual{font-size:23px;letter-spacing:0}
:host([compact]) .device-kicker,:host([compact]) .generic-kicker{font-size:10px}
:host([compact]) .device-note,:host([compact]) .generic-state{font-size:10px;margin-top:3px}
:host([compact]) .device-state{font-size:21px}
:host([compact]) .control-surface{padding:10px 12px;gap:8px;border-radius:15px;box-shadow:none}
:host([compact]) .control-label{font-size:10px;margin-bottom:2px}
:host([compact]) :is(.card-main-control,.climate-target) .stepper output{font-size:clamp(24px,9cqi,36px)}
:host([compact]) .environment-readings{margin:8px 0;gap:4px;grid-template-columns:repeat(auto-fit,minmax(64px,1fr))}
:host([compact]) .mini-reading{gap:4px;align-items:center;min-height:44px}
:host([compact]) .mini-reading>ha-icon{display:none}
:host([compact]) .mini-reading>span{font-size:10px}
:host([compact]) .mini-reading strong{font-size:13px}
:host([compact]) .device-details{margin-top:8px}
:host([compact]) .device-details summary{min-height:44px;font-size:11px}
:host([compact]) .detail-content{display:grid;gap:10px;padding:0 0 6px}
:host([compact]) .detail-content .device-details{margin:0}
:host([compact]) .detail-content .mode-chips{padding-top:0;border-top:0;gap:4px}
:host([compact]) .feature-tile{min-height:54px;padding:8px;gap:6px}
:host([compact]) .device-extras{margin-top:10px}
:host([compact]) .device-footnote{font-size:9px;margin-top:8px}
:host([compact]) .device-alert,:host([compact]) .washer-alert,:host([compact]) .availability-note{padding:8px 10px;margin-top:10px;font-size:11px}
:host([compact]) .fridge-overview{margin:12px 0 10px;padding:10px;gap:10px;border-radius:16px;grid-template-columns:minmax(0,42%) minmax(0,1fr)}
:host([compact]) .fridge-overview .hero{height:160px}
:host([compact]) .fridge-overview .hero svg{transform:scale(1.05)}
:host([compact]) .temperature-zones{gap:5px}
:host([compact]) .temperature-zone{padding:6px 9px;border-radius:10px}
:host([compact]) .temperature-zone .device-value{font-size:24px;margin-top:0}
:host([compact]) .temperature-zone .device-value small{font-size:11px}
:host([compact]) .temperature-zone>span{font-size:9px;gap:4px}
:host([compact]) .temperature-zone ha-icon{--mdc-icon-size:13px}
:host([compact]) .temperature-presets{padding-top:8px}
:host([compact]) .cover-overview{margin:12px 0;padding:8px 12px;border-radius:16px}
:host([compact]) .cover-overview .hero{height:94px;padding:0}
:host([compact]) .position-control{gap:0}
:host([compact]) .vacuum-controls .button-row{display:flex;flex-wrap:wrap;gap:6px}
:host([compact]) .vacuum-controls .button-row button{flex:1 1 64px;font-size:10px;padding:6px 3px}
:host([compact]) .cleaning-progress{margin-bottom:8px}
:host([compact]) .sensor-overview{margin:12px 0 0;padding:6px 8px;border-radius:16px}
:host([compact]) .sensor-footer{font-size:11px}
:host([compact]) .washer-overview{margin-top:12px;padding:10px 12px;border-radius:16px}
:host([compact]) .washer-program{min-height:44px}
:host([compact]) .washer-program strong{font-size:14px}
:host([compact]) .washer-label{font-size:10px}
:host([compact]) .washer-hero-row{margin:0;gap:6px}
:host([compact]) .washer-card .hero{height:100px}
:host([compact]) .washer-time{font-size:36px;letter-spacing:-1px}
:host([compact]) .washer-time.long{font-size:25px}
:host([compact]) .washer-progress-label{font-size:10px}
:host([compact]) .washer-actions{margin-top:10px;gap:7px}
:host([compact]) .washer-actions button{min-height:44px;font-size:11px;gap:5px}
:host([compact]) .washer-details{margin-top:8px;border-bottom:0;border-top:1px solid var(--soft-line)}
:host([compact]) .washer-details summary{min-height:44px}
:host([compact]) .washer-quick{margin:8px 0}
:host([compact]) .washer-quick .washer-setting{padding:7px 3px}
:host([compact]) .washer-quick .washer-setting>ha-icon{display:none}
:host([compact]) .washer-usage{padding-top:8px}
:host([compact]) .lock-overview{margin-top:12px}
:host([compact]) .lock-summary .device-state{font-size:clamp(20px,7cqw,26px);line-height:1.25}
:host([compact]) .camera-preview{margin-top:12px}
:host([compact]) .ptz-section{margin:12px 0}
:host([compact]) .generic-card .controls{gap:8px}
:host([compact]) .stats{margin-top:10px;padding-top:8px}
@container(max-width:280px){
  :host([compact]) ha-card{padding:12px}
  :host([compact]) .header .name{font-size:15px}
  :host([compact]) .header .status{font-size:9px;max-width:65px}
  :host([compact]) .environment-readings{gap:2px}
  :host([compact]) .mini-reading{padding:4px 0}
  :host([compact]) .device-value{font-size:32px}
}
`;


const CAMERA_PTZ_DEBOUNCE_MS=400;
const ORVIBO_ACCESS_SERVICES=new Set(['grant_temp_password','list_temp_passwords','revoke_temp_password']);

class SoftHomeCard extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._busy=new Set();this._ptzCoolingDown=false;this._error='';this._interaction=false;
    this.shadowRoot.addEventListener('click',event=>this._click(event));
    this.shadowRoot.addEventListener('input',event=>this._input(event));
    this.shadowRoot.addEventListener('change',event=>this._change(event));
    this.shadowRoot.addEventListener('toggle',event=>{
      if(event.target.matches('details[data-device-section=access]'))this._syncOrviboLockAccess();
    },true);
    this.shadowRoot.addEventListener('pointerdown',event=>{if(event.target.matches('input,select'))this._interaction=true;});
    this.shadowRoot.addEventListener('pointerup',()=>{setTimeout(()=>{this._interaction=false;this._schedule();},0);});
    this.shadowRoot.addEventListener('pointercancel',()=>{this._interaction=false;this._schedule();});
    this.shadowRoot.addEventListener('focusout',()=>{this._interaction=false;this._schedule();});
    this.shadowRoot.addEventListener('error',event=>{
      if(event.target.matches?.('[data-device-picture]')){
        event.target.hidden=true;
        const message=document.createElement('span');
        message.className='media-unavailable';
        const snapshot=event.target.closest('.snapshot-button,.snapshot-dialog');
        message.textContent=snapshot?'抓拍暂不可用':event.target.closest('.camera-frame')?'画面暂不可用':'画面暂不可用，点按查看实体详情';
        if(snapshot?.matches('button'))snapshot.disabled=true;
        event.target.parentElement.append(message);
      }
    },true);
  }
  setConfig(config){const next=validateConfig(config);if(next.device!==this._config?.device||next.entity!==this._config?.entity||next.features?.event!==this._config?.features?.event){this._cameraSettings?.close();this._history=null;this._historyOpen=false;this._lastDoorEvent=null;this._live=false;this._syncCameraStream(false);}this._config=next;this._lastRender='';this._error='';this._interaction=false;this._schedule();}
  set hass(hass){this._hass=hass;if(this._streamElement)Object.assign(this._streamElement,{hass,stateObj:hass.states?.[this._config?.entity]});this._updateOrviboLockAccess();this._schedule();}
  get hass(){return this._hass;}
  get _ptzLocked(){return this._ptzCoolingDown||this._busy.has('camera-ptz');}
  connectedCallback(){
    this._motionVisibility=()=>this.toggleAttribute('motion-paused',document.hidden||this._motionVisible===false);
    if(globalThis.IntersectionObserver){this._motionObserver=new IntersectionObserver(([entry])=>{this._motionVisible=entry.isIntersecting;this._motionVisibility();},{rootMargin:'60px'});this._motionObserver.observe(this);}
    document.addEventListener('visibilitychange',this._motionVisibility);this._motionVisibility();this._schedule();
  }
  disconnectedCallback(){this._cameraSettings?.close();this._snapshotDialog?.close();this._snapshotObserver?.disconnect();this._snapshotArchive=null;cancelAnimationFrame(this._raf);this._raf=0;this._interaction=false;this._motionObserver?.disconnect();document.removeEventListener('visibilitychange',this._motionVisibility);}
  getCardSize(){return this._config?.compact?7:this._config?.show_stats===false?9:11;}
  getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
  static getConfigElement(){return document.createElement('soft-home-card-editor');}
  static getStubConfig(){return {type:'custom:soft-home-card',device:'washing_machine',show_stats:true};}
  _schedule(){if(this._raf||!this.isConnected)return;this._raf=requestAnimationFrame(()=>{this._raf=0;this._render();});}
  _info(entity=this._config.entity){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:entity},bubbles:true,composed:true}));}
  _detailsButton(label='查看详情'){
    const text=escapeHTML(label);
    return `<button class="icon-button device-info" data-info data-device-info aria-label="${text}" title="${text}"><ha-icon icon="mdi:cog-outline" aria-hidden="true"></ha-icon></button>`;
  }
  _powerButton(v){
    return `<button class="icon-button card-power ${v.off?'':'is-on'}" data-command="power" aria-label="${v.off?'开启':'关闭'}" ${this._busy.has('power')?'disabled':''}><ha-icon icon="mdi:power" aria-hidden="true"></ha-icon></button>`;
  }
  _showSnapshot(button){
    const source=button.querySelector('img')?.getAttribute('src');
    const items=this._snapshotArchive?.items||[],mediaId=button.dataset.archiveSnapshot;
    if(this._snapshotDialog?.open||!source&&!mediaId)return;
    let index=mediaId?items.findIndex(item=>item.id===mediaId):0;
    if(index<0)return;
    const dialog=document.createElement('dialog');
    dialog.className='snapshot-dialog';
    dialog.setAttribute('aria-labelledby','snapshot-title');
    dialog.innerHTML=`<header><div><h2 id="snapshot-title">猫眼抓拍</h2><time class="snapshot-date" hidden></time></div><button type="button" aria-label="关闭抓拍" autofocus>×</button></header><div class="snapshot-original"></div>
      ${items.length?`<footer class="snapshot-navigation"><button type="button" data-snapshot-step="-1">上一张</button><span aria-live="polite"></span><button type="button" data-snapshot-step="1">下一张</button></footer>`:''}`;
    const content=dialog.querySelector('.snapshot-original');
    const date=dialog.querySelector('.snapshot-date'),navigation=dialog.querySelector('.snapshot-navigation');
    const previous=navigation?.querySelector('[data-snapshot-step="-1"]'),next=navigation?.querySelector('[data-snapshot-step="1"]');
    let revision=0;
    const showPhoto=async()=>{
      const item=items[index],request=++revision;
      const time=item?.time!=null?formatDeviceTime(item.time*1000):'';
      date.textContent=time;date.hidden=!time;
      if(navigation){
        previous.disabled=index===0;next.disabled=index===items.length-1;
        navigation.querySelector('span').textContent=`${index+1} / ${items.length}`;
      }
      const status=document.createElement('span');
      status.className='media-unavailable';status.setAttribute('role','status');status.textContent='正在读取抓拍…';
      content.replaceChildren(status);
      let url=source;
      if(item){
        try{url=await resolveOrviboSnapshot(this._hass,item.id);}
        catch{url=!mediaId&&index===0?source:null;}
      }
      if(!dialog.open||request!==revision)return;
      if(!url){status.textContent='抓拍暂不可用';return;}
      const image=document.createElement('img');
      image.dataset.devicePicture='';
      image.alt=item?`第 ${index+1} 张抓拍${time?' · '+time:''}`:'猫眼最新抓拍';
      content.replaceChildren(image);image.src=url;
    };
    const move=step=>{
      const target=index+step;
      if(target<0||target>=items.length)return;
      index=target;showPhoto();
    };
    dialog.querySelector('button').onclick=()=>dialog.close();
    if(navigation){
      previous.onclick=()=>move(-1);next.onclick=()=>move(1);
      dialog.addEventListener('keydown',event=>{
        const step={ArrowLeft:-1,ArrowRight:1}[event.key];
        if(step){event.preventDefault();move(step);}
      });
    }
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>{
      dialog.remove();
      this._snapshotDialog=null;
      button.focus({preventScroll:true});
      this._schedule();
    },{once:true});
    this._snapshotDialog=dialog;
    this.shadowRoot.append(dialog);
    dialog.showModal();
    showPhoto();
  }
  _getOrviboLockScope(deviceId,entity){
    const current=this._orviboScope;
    if(current?.deviceId===deviceId&&current.entity===entity)return current.promise;
    const scope={deviceId,entity,promise:orviboLockScope(this._hass,deviceId,entity)};
    this._orviboScope=scope;
    scope.promise.catch(()=>{if(this._orviboScope===scope)this._orviboScope=null;});
    return scope.promise;
  }
  _syncSnapshotArchive(c,v){
    const deviceId=orviboLockDevice(this._hass,c,v,'list_events');
    if(!deviceId){this._snapshotArchive=null;return;}
    const limit=c.snapshot_limit??DEFAULT_SNAPSHOT_LIMIT;
    const source=c.features?.snapshot,revision=this._hass.states?.[source]?.attributes?.entity_picture;
    const key=JSON.stringify([deviceId,c.entity,limit,source,revision]);
    if(this._snapshotArchive?.key!==key)this._loadSnapshotArchive({key,deviceId,entity:c.entity,limit});
  }
  async _loadSnapshotArchive({key,deviceId,entity,limit}){
    const previous=this._snapshotArchive,sameDevice=previous?.deviceId===deviceId&&previous.entity===entity;
    const archive={key,deviceId,entity,limit,loading:true,items:sameDevice?previous.items.slice(0,limit):[],thumbnails:new Map()};
    this._snapshotArchive=archive;this._schedule();
    const hass=this._hass;
    try{
      const scope=await this._getOrviboLockScope(deviceId,entity);
      if(this._snapshotArchive!==archive)return;
      archive.items=await orviboSnapshotRecords(hass,scope,limit);
    }catch{
      archive.error='无法读取本地抓拍';
    }finally{
      archive.loading=false;
      if(this._snapshotArchive===archive)this._schedule();
    }
  }
  _observeSnapshotThumbnails(strip){
    this._snapshotObserver?.disconnect();
    const archive=this._snapshotArchive;
    if(!strip||!archive)return;
    const load=async image=>{
      const id=image.dataset.archiveImage;
      let url=archive.thumbnails.get(id);
      if(!url){
        url=resolveOrviboSnapshot(this._hass,id);
        archive.thumbnails.set(id,url);
      }
      try{
        const source=await url;
        if(this._snapshotArchive===archive&&image.isConnected)image.src=source;
      }catch{
        archive.thumbnails.delete(id);
      }
    };
    const images=[...strip.querySelectorAll('[data-archive-image]')];
    if(!globalThis.IntersectionObserver){images.slice(0,6).forEach(load);return;}
    this._snapshotObserver=new IntersectionObserver((entries,observer)=>{
      for(const entry of entries)if(entry.isIntersecting){
        observer.unobserve(entry.target);
        load(entry.target.querySelector('[data-archive-image]'));
      }
    },{root:strip,rootMargin:'0px 90px'});
    images.forEach(image=>this._snapshotObserver.observe(image.parentElement));
  }
  _syncCameraStream(show){
    const state=this._hass?.states?.[this._config?.entity],resolution=state?.attributes?.stream_resolution;
    if(!show||resolution!==this._streamResolution){
      this._streamElement?.remove();
      this._streamElement=null;
    }
    if(!show||this._streamElement)return;
    const stream=document.createElement('ha-camera-stream');
    Object.assign(stream,{slot:'camera-stream',hass:this._hass,stateObj:state,controls:true,muted:true});
    // Keep the player connected when a control or readout rebuilds the shadow DOM.
    this._streamElement=stream;
    this._streamResolution=resolution;
    this.append(stream);
  }
  _openCameraSettings(){
    if(this._cameraSettings?.open)return;
    const request=new CustomEvent('soft-home-camera-settings',{
      detail:{entityId:this._config.entity},bubbles:true,composed:true,cancelable:true,
    });
    // The optional full details add-on takes over when it can show this camera.
    if(!this.dispatchEvent(request))return;
    if(typeof globalThis.HTMLDialogElement?.prototype.showModal!=='function')return this._info();
    const dialog=document.createElement('dialog');
    dialog.className='camera-settings-dialog';
    dialog.setAttribute('aria-labelledby','camera-settings-title');
    dialog.innerHTML=`<header><h2 id="camera-settings-title">摄像头设置</h2><button type="button" class="icon-button" aria-label="关闭摄像头设置">×</button></header>
      <label class="camera-resolution">分辨率<select data-control="camera-resolution"></select></label>
      <p role="status" hidden>正在切换分辨率…</p><p class="error" role="alert" hidden></p>
      <button type="button" class="camera-entity-details">查看录像与设备详情</button>`;
    dialog.querySelector('header button').onclick=()=>dialog.close();
    dialog.querySelector('.camera-entity-details').onclick=()=>{dialog.close();this._info();};
    dialog.addEventListener('close',()=>{
      dialog.remove();
      if(this._cameraSettings!==dialog)return;
      this._cameraSettings=null;
      this._interaction=false;
      this._schedule();
    },{once:true});
    this._cameraSettings=dialog;
    this.shadowRoot.append(dialog);
    this._refreshCameraSettings(buildView(this._hass,this._config));
    dialog.showModal();
  }
  _refreshCameraSettings(view){
    const dialog=this._cameraSettings,select=dialog.querySelector('select');
    const resolution=cameraStreamResolution(this._hass,this._config),choices=resolution?.choices||[];
    if(select.options.length!==choices.length||choices.some(([value,label],i)=>select.options[i].value!==value||select.options[i].text!==label)){
      select.replaceChildren(...choices.map(([value,label])=>new Option(label,value)));
    }
    select.value=resolution?.value||'';
    const switching=this._busy.has('camera-resolution');
    select.disabled=!resolution||!view.online||this._config.read_only||switching;
    dialog.querySelector('[role="status"]').hidden=!switching;
    const error=dialog.querySelector('[role="alert"]');
    error.textContent=this._error;
    error.hidden=!this._error;
    this._syncCameraStream(view.online&&!!this.shadowRoot.querySelector('slot[name="camera-stream"]'));
  }
  _updateOrviboLockAccess(){
    const access=this._orviboAccess,hass=this._hass;
    if(!access?.panel)return;
    access.panel.hass={...hass,callWS:async message=>{
      if(message.type==='config/entity_registry/list')return access.entities;
      if(message.type==='config/device_registry/list')return [access.device];
      if(message.type==='call_service'&&(
        this._orviboAccess!==access||this._config.entity!==access.entity||this._config.read_only||
        this._hass.connected===false||!available(this._hass.states?.[access.entity])||
        message.domain!=='orvibo_smart_control'||!ORVIBO_ACCESS_SERVICES.has(message.service)||message.service_data?.device_id!==access.identifier
      ))throw new Error('当前门锁授权操作不可用。');
      return this._hass.callWS(message);
    }};
  }
  _syncOrviboLockAccess(){
    const slot=this.shadowRoot.querySelector('slot[name="orvibo-lock-access"]');
    const deviceId=slot?.dataset.deviceId,entity=this._config?.entity;
    if(this._orviboAccess?.deviceId!==deviceId||this._orviboAccess?.entity!==entity){
      this._orviboAccess?.panel?.remove();
      this._orviboAccess=deviceId?{deviceId,entity}:null;
    }
    const access=this._orviboAccess;
    if(!access||!this.isConnected||access.loading||access.panel||access.error||!slot.closest('details').open)return;
    if(!customElements.get(ORVIBO_PASSWORD_CARD)){
      if(!this._waitingForOrviboCard){
        this._waitingForOrviboCard=true;
        customElements.whenDefined(ORVIBO_PASSWORD_CARD).then(()=>this._syncOrviboLockAccess());
      }
      return;
    }
    this._mountOrviboLockAccess(access);
  }
  async _mountOrviboLockAccess(access){
    access.loading=true;
    try{
      const scope=await this._getOrviboLockScope(access.deviceId,access.entity);
      if(this._orviboAccess!==access||!this.isConnected||this._config.entity!==access.entity||this._config.read_only)return;
      const panel=document.createElement(ORVIBO_PASSWORD_CARD);
      panel.setConfig({device_id:scope.identifier});
      Object.assign(access,scope,{panel});
      panel.slot='orvibo-lock-access';
      this._updateOrviboLockAccess();
      this.append(panel);
    }catch{
      access.error='暂时无法加载当前门锁的欧瑞博授权面板。';
    }finally{
      access.loading=false;
      if(this._orviboAccess===access){this._lastRender='';this._schedule();}
    }
  }
  _control(control){const E=escapeHTML,busy=this._busy.has(control.id),disabled=busy?'disabled':'';
    if(control.kind==='color')return `<label class="select-control"><span>${E(control.label)}</span><input type="color" data-control="${control.id}" value="${control.value}" aria-label="选择灯光颜色" ${disabled}></label>`;
    if(control.kind==='range'){
      const progress=this._rangeProgress(control,control.value);
      return `<div><label class="control-label" for="${control.id}"><span>${E(control.label)}</span><output data-output="${control.id}">${E(control.value)} ${E(control.unit)}</output></label><input id="${control.id}" data-control="${control.id}" class="${control.id==='color_temperature'?'color-temperature':''}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" style="--range-progress:${progress}%" aria-label="${E(control.label)}" aria-valuetext="${E(control.value+' '+control.unit)}" ${disabled}></div>`;
    }
    if(control.kind==='stepper')return `<div><div class="control-label">${E(control.label)}</div><div class="button-row stepper"><button data-command="temperature" data-value="${control.value-control.step}" aria-label="降低温度" ${busy||control.value<=control.min?'disabled':''}>−</button><output>${E(control.value)} ${E(control.unit)}</output><button data-command="temperature" data-value="${control.value+control.step}" aria-label="升高温度" ${busy||control.value>=control.max?'disabled':''}>＋</button></div></div>`;
    if(control.kind==='select')return `<label class="select-control"><span>${E(control.label)}</span><select data-control="${control.id}" aria-label="${E(control.label)}" ${disabled}>${!control.options.includes(control.value)?'<option value="" disabled selected>选择</option>':''}${control.options.map(o=>`<option value="${E(o)}" ${o===control.value?'selected':''}>${E(({heat:'制热',cool:'制冷',heat_cool:'自动温控',auto:'自动',off:'关闭',dry:'除湿',fan_only:'送风'})[o]||o)}</option>`).join('')}</select></label>`;
    return `<div class="button-row">${control.buttons.map(b=>`<button data-command="${b.id}" class="${b.id==='stop'?'stop':''}" aria-label="${E(b.label)}" ${this._busy.has(b.id)?'disabled':''}>${E(b.label)}</button>`).join('')}</div>`;
  }
  _rangeProgress({min,max},value){
    return max>min?Math.min(100,Math.max(0,(value-min)/(max-min)*100)):0;
  }
  _washerMarkup(v,w,art,extras){
    const E=escapeHTML,c=this._config,icon=name=>`<ha-icon icon="${name}" aria-hidden="true"></ha-icon>`;
    const detail=this._detailLayout;
    const tile=field=>`<button class="washer-setting" data-info="${E(field.entity)}" aria-label="${E(field.name+'：'+field.text+(field.unit?' '+field.unit:'')+'，查看详情')}">${icon(field.icon)}<span><span class="washer-label">${E(field.name)}</span><strong>${E(field.text)}${field.unit?` <small>${E(field.unit)}</small>`:''}</strong></span><span class="washer-chevron" aria-hidden="true">›</span></button>`;
    const program=w.fields.program,quick=w.groups('quick'),safety=w.groups('safety').filter(f=>!['error','overheat'].includes(f.key));
    const settings=[...w.groups('settings'),...w.groups('safety').filter(f=>['error','overheat'].includes(f.key)),...w.groups('usage').filter(f=>['wash_time','spin_time'].includes(f.key))];
    const usage=c.show_stats?(c.metrics?v.metrics:[...w.groups('usage').filter(f=>['water_usage','energy'].includes(f.key)),...(v.power?[v.power]:[])]):[];
    const opened=this.shadowRoot.querySelector('details[data-washer-settings]')?.open;
    const remaining=w.hasRemaining?v.primary.text:'—',unit=v.primary.unit==='min'?'分钟':v.primary.unit;
    const progress=w.progress===null?null:Math.round(w.progress*100);
    const quickMarkup=quick.length?`<section class="washer-quick" style="--washer-columns:${quick.length}" aria-label="常用洗涤参数">${quick.map(tile).join('')}</section>`:'';
    const safetyMarkup=safety.length?`<section class="washer-safety" aria-label="安全状态">${safety.map(field=>`<button class="${field.warning?'warning':''}" data-info="${E(field.entity)}">${icon(field.icon)}<span>${E(field.name)} · ${E(field.text)}</span></button>`).join('')}</section>`:'';
    const usageMarkup=usage.length?`<section class="washer-usage" aria-label="用量与概览"><span class="washer-label">${c.metrics?'设备概览':v.power?'用量与功率':'本次用量'}</span><div class="metric-grid" style="--metrics:${usage.length}">${usage.map(m=>`<div class="metric"><span class="metric-label">${E(m.name)}</span><span class="metric-value">${E(v.online?m.text:'—')} <span class="metric-unit">${E(v.online?m.unit:'')}</span></span></div>`).join('')}</div></section>`:'';
    const phase=detail||w.phase!==w.status?w.phase:'';
    const programMarkup=program?`<button class="washer-program" data-info="${E(program.entity)}"><span><span class="washer-label">当前程序</span><strong>${E(program.valid?program.text:'程序未知')}</strong></span><span class="washer-chevron" aria-hidden="true">›</span></button>`:'';
    const artClasses=`hero ${!v.online?'offline':v.off?'inactive':''}`;
    const picture=art.replace('viewBox="0 0 320 210"','viewBox="65 0 195 210"');
    const illustration=detail?`<div class="${artClasses}" aria-hidden="true">${picture}</div>`:
      `<button class="${artClasses}" data-info aria-label="查看${E(v.name)}详情">${picture}</button>`;
    return `<ha-card class="washer-card ${detail?'':'dashboard-card'}" style="--accent:var(--soft-${v.accent});--washer-action:${v.accent==='warm'?'#966022':'#286fc4'}" aria-label="${E(v.name)}">
      <header class="header"><div class="identity"><button class="name" data-info>${E(v.name)}</button><div class="room" title="${E(v.room)}">${E(v.room)}</div></div><span class="status ${!v.online||v.off||/待机|暂停/.test(w.status)?'neutral':''}">${E(w.status)}</span>${this._detailsButton('查看'+v.name+'详情')}</header>
      ${w.alerts.length?`<div class="washer-alert" role="alert">${icon('mdi:alert-circle-outline')}<span>${E(w.alerts.map(f=>f.name+' · '+f.text).join('，'))}</span></div>`:''}
      <section class="washer-overview" aria-label="洗涤概况">
        <div class="washer-hero-row"><div class="washer-countdown">${programMarkup}<span class="washer-label">${E(c.primary_label||'剩余时间')}</span><div class="washer-time ${remaining.length>5?'long':''}">${E(remaining)}${w.hasRemaining&&v.primary.number!==null?`<span>${E(unit)}</span>`:''}</div></div>${illustration}</div>
        ${phase||progress!==null?`<div class="washer-progress-label"><span>${phase?icon('mdi:progress-clock')+E(phase):'洗涤进度'}</span><span>${progress===null?'':`${progress}%`}</span></div>`:''}
        ${progress!==null?`<div class="washer-progress" role="progressbar" aria-label="洗涤进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>`:''}
      </section>
      ${c.compact?'':quickMarkup}
      ${w.controls.length?`<div class="washer-actions">${w.controls.map(control=>`<button class="${control.key==='start'?'washer-start':''}" ${control.key==='main-power'?'data-command="power"':`data-washer="${control.key}"`} ${control.disabled||this._busy.has(control.key==='main-power'?'power':'washer-'+control.key)?'disabled':''}>${icon(control.icon)}${E(control.label)}</button>`).join('')}</div>`:''}
      ${extras?`<div class="extra washer-extras">${extras}</div>`:''}
      ${v.caps.controls.length?`<div class="controls">${v.caps.controls.map(control=>this._control(control)).join('')}</div>`:''}
      ${this._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}
      ${c.compact?'':safetyMarkup}
      ${settings.length||c.compact&&(quick.length||safety.length||usage.length)?`<details class="washer-details" data-washer-settings ${opened?'open':''}><summary><span>${icon('mdi:tune-variant')}${c.compact?'参数与更多设置':'更多设置与状态'}</span><span class="washer-chevron" aria-hidden="true">⌄</span></summary>${c.compact?quickMarkup+safetyMarkup:''}<div class="washer-setting-grid">${settings.map(tile).join('')}</div>${c.compact?usageMarkup:''}</details>`:''}
      ${c.compact?'':usageMarkup}
      ${this._error?`<div class="error" role="alert">${E(this._error)}</div>`:''}
    </ha-card>`;
  }
  _genericMarkup(v,art,extras){
    const c=this._config,E=escapeHTML,detail=this._detailLayout;
    const {domain,controls}=v.caps;
    const primaryControl={climate:'temperature',water_heater:'temperature',media_player:'volume',fan:'percentage',light:'brightness',cover:'position',number:'number',input_number:'number'}[domain];
    const customPrimary=c.primary_entity||c.primary_attribute;
    const featured=customPrimary?null:controls.find(control=>control.id===primaryControl);
    const hasReading=v.primary.number!==null||customPrimary&&!['—','ON','OFF'].includes(v.primary.text);
    const showPrimary=hasReading&&!featured;
    const title=domain==='media_player'&&v.online?this._hass.states[c.entity]?.attributes?.media_title:'';
    const action=v.online&&!c.read_only&&v.summary!==v.status?v.summary:'';
    const hasPrimary=featured||showPrimary||title;
    const modeShowsStatus=domain==='climate'&&controls.some(control=>control.id==='mode'&&control.options.includes(control.value));
    const headerStatus=!detail&&hasPrimary&&(modeShowsStatus?action:v.status);
    const bodyStatus=detail&&hasPrimary?[modeShowsStatus?'':v.status,action].filter(Boolean).join(' · '):headerStatus===action?'':action;
    const controlMarkup=controls.filter(control=>control!==featured).map(control=>this._control(control)).join('');
    const showSecondary=v.secondary?.valid&&v.online;
    const metrics=v.metrics.filter(metric=>c.metrics||(
      !(['设备状态','运行状态'].includes(metric.name)&&(metric.text===v.status||metric.text===action))&&
      !(showPrimary&&metric.name===v.primary.label&&metric.text===v.primary.text&&metric.unit===v.primary.unit)&&
      !(title&&metric.name==='正在播放')&&
      !(showSecondary&&metric.name==='辅助读数')&&
      !(v.power&&metric.name==='当前功率')&&
      !controls.some(control=>control.label===metric.name)
    ));
    const primary=showPrimary?`<span class="generic-kicker">${E(v.primary.label)}</span><strong class="generic-value ${v.primary.number===null?'textual':''}">${E(v.primary.text)}<small>${E(v.primary.unit)}</small></strong>`:'';
    const artwork=detail?`<div class="hero ${!v.online?'offline':v.off?'inactive':''}" aria-hidden="true">${art}</div>`:
      `<button class="hero ${!v.online?'offline':v.off?'inactive':''}" data-info aria-label="查看${E(v.name)}详情">${art}</button>`;
    const ratio=v.primary.ratio===null?null:Math.round(v.primary.ratio*100);
    return `<ha-card class="generic-card ${E(c.device)}-card ${detail?'':'dashboard-card'}" style="--accent:var(--soft-${v.accent})" aria-label="${E(v.name)}">
      <header class="header"><div class="identity"><button class="name" data-info>${E(v.name)}</button><div class="room" title="${E(v.room)}">${E(v.room)}</div></div>
      ${headerStatus?`<span class="status ${!v.online||v.off?'neutral':''}" title="${E(headerStatus)}">${E(headerStatus)}</span>`:''}${v.caps.power?this._powerButton(v):''}${this._detailsButton()}</header>
      <section class="generic-overview"><div>
        ${title?`<strong class="generic-value textual">${E(title)}</strong>`:''}
        ${primary}
        ${featured?`<div class="card-main-control">${this._control(featured)}</div>`:''}
        ${!hasPrimary?`<strong class="generic-value textual">${E(v.status)}</strong>`:''}
        ${bodyStatus?`<span class="generic-state">${E(bodyStatus)}</span>`:''}
      </div>${artwork}</section>
      ${c.progress_entity&&ratio!==null?`<div class="generic-progress" role="progressbar" aria-label="运行进度" aria-valuenow="${ratio}" aria-valuemin="0" aria-valuemax="100"><div class="control-label"><span>运行进度</span><output>${ratio}%</output></div><div class="generic-progress-track"><span style="width:${ratio}%"></span></div></div>`:''}
      ${controlMarkup||extras?`<section class="panel">${controlMarkup?`<div class="controls">${controlMarkup}</div>`:''}${extras?`<div class="extra">${extras}</div>`:''}</section>`:''}
      ${showSecondary?`<p class="generic-reading"><span>${E(v.secondary.name)}</span><strong>${E(v.secondary.text+' '+v.secondary.unit)}</strong></p>`:''}
      ${v.power?`<p class="generic-reading"><span>当前功率</span><strong>${E(v.power.text+' '+v.power.unit)}</strong></p>`:''}
      ${c.show_stats&&metrics.length?`<section class="stats metric-summary" aria-label="设备读数"><div class="metric-grid" style="--metrics:${metrics.length}">${metrics.map(m=>`<div class="metric"><span class="metric-label" title="${E(m.name)}">${E(m.name)}</span><span class="metric-value">${E(m.text)} <span class="metric-unit">${E(m.unit)}</span></span></div>`).join('')}</div></section>`:''}
      ${this._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}
      ${this._error?`<div class="error" role="alert">${E(this._error)}</div>`:''}</ha-card>`;
  }
  _render(){if(!this._hass||!this._config||this._interaction||this._snapshotDialog?.open)return;const c=this._config,E=escapeHTML;
    this.toggleAttribute('compact',c.compact===true);
    if(!c.entity){
      this.toggleAttribute('dark',c.theme==='dark'||c.theme==='auto'&&!!this._hass.themes?.darkMode);
      this.shadowRoot.innerHTML=`<style>${CARD_CSS}</style><ha-card><p class="main-title">${E(c.name||DEVICES[c.device][0])}</p><div class="hero">${ART[c.device].replace(/(<text\b[^>]*data-readout="\d+"[^>]*>)[\s\S]*?(<\/text>)/g,'$1—$2')}</div><p role="status">请在编辑器中选择具体设备和主实体。</p></ha-card>`;
      this._lastRender='';return;
    }
    const v=buildView(this._hass,c);
    if(this._cameraSettings?.open){this._refreshCameraSettings(v);return;}
    if(c.device==='door_lock'&&c.features?.event&&v.online){
      const event=this._hass.states?.[c.features.event];
      if(doorEventLabel(event))this._lastDoorEvent=event;
      if(!this._history&&this._hass.callApi)this._loadHistory();
    }
    const dark=c.theme==='dark'||(c.theme==='auto'&&!!this._hass.themes?.darkMode);this.toggleAttribute('dark',dark);
    const w=c.device==='washing_machine'?washerView(this._hass,c,v):null;
    const orviboDeviceId=!c.read_only&&!c.features?.temporary_code&&!c.features?.authorizations?orviboLockDevice(this._hass,c,v,'list_temp_passwords'):'';
    this._syncSnapshotArchive(c,v);
    const archive=this._snapshotArchive;
    const onvif=onvifPtzTarget(this._hass,c),orviboPtz=orviboPtzTarget(this._hass,c),resolution=cameraStreamResolution(this._hass,c);
    const renderKey=JSON.stringify([v,w,c,Object.values(c.features||{}).map(id=>this._hass.states?.[id]),this._hass.states?.[c.entity],onvif,this._hass.states?.[onvif]?.state,orviboPtz,resolution,orviboDeviceId,archive?.key,archive?.loading,archive?.items,archive?.error,this._history,this._historyOpen,this._live,this._ptzLocked,[...this._busy],this._error,dark]);if(renderKey===this._lastRender)return;this._lastRender=renderKey;
    const focused=this.shadowRoot.activeElement;
    const focusKind=focused?.hasAttribute('data-control')?'control':'command',focusKey=focused?.dataset?.[focusKind];
    const focusIndex=focusKey?[...this.shadowRoot.querySelectorAll(`[data-${focusKind}]`)].filter(el=>el.dataset[focusKind]===focusKey).indexOf(focused):-1;
    const transientFocus=['data-live','data-history','data-history-refresh','data-device-info','data-snapshot','data-snapshot-refresh'].find(attribute=>focused?.hasAttribute(attribute));
    const washerFocus=transientFocus?null:focused?.hasAttribute('data-washer')?['data-washer',focused.dataset.washer]:focused?.hasAttribute('data-info')?['data-info',focused.dataset.info]:focused?.matches('summary')?['summary',null]:null;
    const art=ART[c.device].replace(/<text\b[^>]*data-readout="\d+"[^>]*>[\s\S]*?<\/text>/g,'');
    const actionButtons=(c.actions||[]).map((a,i)=>`<button data-action="${i}" ${this._busy.has('action-'+i)||a.action!=='more-info'&&(!v.online||c.read_only)?'disabled':''}>${E(a.label)}</button>`).join('');
    const auxButtons=v.auxiliary.map((a,i)=>`<button data-aux="${i}" class="${a.on?'active':''}" title="${E(a.state)}" ${a.disabled||this._busy.has('aux-'+i)?'disabled':''}>${E(a.name)}</button>`).join('');
    const deviceMarkup=!w?deviceLayout(this,v,art,auxButtons+actionButtons,orviboDeviceId):'';
    const openedSections=new Set([...this.shadowRoot.querySelectorAll('details[data-device-section][open]')].map(el=>el.dataset.deviceSection));
    const featureFocus=focused?.hasAttribute('data-feature')?focused.dataset.feature:null;
    const historyScrollTop=this.shadowRoot.querySelector('.history-list')?.scrollTop;
    const snapshotScrollLeft=this.shadowRoot.querySelector('.snapshot-strip')?.scrollLeft;
    const snapshotFocus=focused?.dataset.archiveSnapshot;
    this.shadowRoot.innerHTML=w?`<style>${CARD_CSS}${WASHER_CSS}</style>${this._washerMarkup(v,w,art,auxButtons+actionButtons)}`:
      deviceMarkup?`<style>${CARD_CSS}${DEVICE_CSS}</style>${deviceMarkup}`:
      `<style>${CARD_CSS}</style>${this._genericMarkup(v,art,auxButtons+actionButtons)}`;
    if(c.compact){const style=document.createElement('style');style.textContent=COMPACT_CSS;this.shadowRoot.append(style);}
    const motion=deviceMotion(this._hass,c,v,w);
    if(motion!==this._motion){this._motion=motion;this._motionSince=performance.now();}
    this.shadowRoot.querySelector('ha-card').dataset.motion=motion;
    // Restore the phase after readout updates; no timers or animation frame loop.
    if(motion)for(const animation of this.shadowRoot.getAnimations())animation.currentTime=performance.now()-this._motionSince;
    if(!v.online||c.read_only){
      const notice=document.createElement('div');notice.className='availability-note'+(!v.online?' unavailable':'');notice.setAttribute('role','status');
      notice.innerHTML=`<ha-icon icon="mdi:${!v.online?'cloud-off-outline':'eye-outline'}" aria-hidden="true"></ha-icon><span>${!v.online?'暂时无法读取设备状态':'只读模式 · 仅查看设备状态'}</span>`;
      this.shadowRoot.querySelector('ha-card .header')?.after(notice);
    }
    if(focusKey){const targets=[...this.shadowRoot.querySelectorAll(`[data-${focusKind}]`)].filter(el=>el.dataset[focusKind]===focusKey),target=targets[focusIndex];if(target&&!target.disabled)target.focus({preventScroll:true});}
    if(transientFocus)this.shadowRoot.querySelector(`[${transientFocus}]`)?.focus({preventScroll:true});
    if(w&&washerFocus){const [attribute,value]=washerFocus;const target=attribute==='summary'?this.shadowRoot.querySelector('summary'):[...this.shadowRoot.querySelectorAll(`[${attribute}]`)].find(el=>el.getAttribute(attribute)===value&&!el.disabled);target?.focus({preventScroll:true});}
    for(const el of this.shadowRoot.querySelectorAll('details[data-device-section]'))if(openedSections.has(el.dataset.deviceSection))el.open=true;
    if(deviceMarkup&&washerFocus){const [attribute,value]=washerFocus;const target=attribute==='summary'?this.shadowRoot.querySelector(`details[data-device-section="${focused?.parentElement?.dataset.deviceSection}"] summary`):[...this.shadowRoot.querySelectorAll('[data-info]')].find(el=>el.dataset.info===value);target?.focus({preventScroll:true});}
    if(featureFocus)[...this.shadowRoot.querySelectorAll('[data-feature]')].find(el=>el.dataset.feature===featureFocus&&!el.disabled)?.focus({preventScroll:true});
    const historyList=this.shadowRoot.querySelector('.history-list');
    if(historyScrollTop&&historyList)historyList.scrollTop=historyScrollTop;
    const snapshotStrip=this.shadowRoot.querySelector('.snapshot-strip');
    if(snapshotScrollLeft&&snapshotStrip)snapshotStrip.scrollLeft=snapshotScrollLeft;
    if(snapshotFocus)[...snapshotStrip?.querySelectorAll('[data-archive-snapshot]')||[]].find(el=>el.dataset.archiveSnapshot===snapshotFocus)?.focus({preventScroll:true});
    this._observeSnapshotThumbnails(snapshotStrip);
    this._syncCameraStream(this.shadowRoot.querySelector('slot[name="camera-stream"]')!==null);
    this._syncOrviboLockAccess();
  }
  _input(event){const input=event.target,id=input.dataset.control;if(!id||input.type!=='range')return;this._interaction=true;
    const control=buildView(this._hass,this._config).caps.controls.find(x=>x.id===id);const output=this.shadowRoot.querySelector(`[data-output="${id}"]`);
    if(output&&control)output.textContent=`${input.value} ${control.unit}`;
    if(control)input.style.setProperty('--range-progress',this._rangeProgress(control,input.valueAsNumber)+'%');
    input.setAttribute('aria-valuetext',`${input.value} ${control?.unit||''}`);
  }
  _change(event){const input=event.target,id=input.dataset.control;if(!id)return;this._interaction=false;
    this._execute(id,()=>id==='camera-resolution'?deviceCommand(this._hass,this._config,id,input.value):commandFor(this._hass,this._config,id,input.value));}
  _click(event){const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.hasAttribute('data-history')){this._historyOpen=!this._historyOpen;if(this._historyOpen&&!this._history)this._loadHistory();this._lastRender='';this._schedule();return;}
    if(button.hasAttribute('data-history-refresh')){this._historyOpen=true;this._loadHistory();return;}
    if(button.hasAttribute('data-live')){if(!customElements.get('ha-camera-stream'))return this._info();this._live=!this._live;this._lastRender='';this._schedule();return;}
    if(button.hasAttribute('data-snapshot')||button.hasAttribute('data-archive-snapshot'))return this._showSnapshot(button);
    if(button.hasAttribute('data-snapshot-refresh')){if(this._snapshotArchive&&!this._snapshotArchive.loading)this._loadSnapshotArchive(this._snapshotArchive);return;}
    if(button.hasAttribute('data-device-info')&&!this._detailLayout&&cameraStreamResolution(this._hass,this._config))return this._openCameraSettings();
    if(button.hasAttribute('data-info'))return this._info(button.dataset.info||undefined);
    if(button.dataset.washer)return this._execute('washer-'+button.dataset.washer,()=>washerCommand(this._hass,this._config,button.dataset.washer));
    if(button.dataset.feature){
      const key=button.dataset.feature;
      const busyKey=this._config.device==='camera'&&key.startsWith('ptz_')?'camera-ptz':'feature-'+key;
      return this._execute(busyKey,()=>deviceCommand(this._hass,this._config,key));
    }
    const {command,value,aux,action}=button.dataset;
    if(command)this._execute(command,()=>commandFor(this._hass,this._config,command,value));
    if(aux!==undefined)this._execute('aux-'+aux,()=>auxiliaryCommand(this._hass,this._config,Number(aux)));
    if(action!==undefined)this._execute('action-'+action,()=>actionCommand(this._hass,this._config,Number(action)));
  }
  async _loadHistory(){
    const entity=this._config.features?.event;if(!entity||this._history?.loading)return;
    const request={entity,loading:true,items:this._history?.items||[]};this._history=request;this._lastRender='';this._schedule();
    try{
      if(!this._hass.callApi)throw new Error('当前会话不支持历史查询，请在 HA 详情中查看。');
      const end=new Date(),start=new Date(end.getTime()-7*86400000);
      const response=await this._hass.callApi('GET',`history/period/${encodeURIComponent(start.toISOString())}?filter_entity_id=${encodeURIComponent(entity)}&end_time=${encodeURIComponent(end.toISOString())}`);
      request.items=(Array.isArray(response?.[0])?response[0]:[]).filter(item=>{
        const time=Date.parse(item?.last_changed||item?.last_updated);
        return time>=start&&doorEventLabel(item);
      }).slice(-20).reverse();
    }catch(error){request.error=error?.message||'暂时无法读取记录，请在 HA 详情中查看。';}
    finally{request.loading=false;if(this._history===request){this._lastRender='';this._schedule();}}
  }
  async _execute(key,makeCommand){
    const isPtz=key==='camera-ptz';
    if(isPtz?this._ptzLocked:this._busy.has(key))return;
    try{let command=makeCommand();if(command.moreInfo)return this._info(command.moreInfo);
      if(command.confirmation){if(!window.confirm(typeof command.confirmation==='string'?command.confirmation:'执行此操作？'))return;command=makeCommand();}
      if(isPtz){
        this._ptzCoolingDown=true;
        setTimeout(()=>{this._ptzCoolingDown=false;this._schedule();},CAMERA_PTZ_DEBOUNCE_MS);
      }
      this._error='';this._busy.add(key);this._schedule();
      await this._hass.callService(command.domain,command.service,command.data,command.target);
    }catch(error){this._error=error?.message||String(error)||'操作失败，请检查设备连接。';}
    finally{this._busy.delete(key);this._lastRender='';this._schedule();}
  }
}


const richDomains = {climate:'air_conditioner',light:'wall_light',cover:'curtain',water_heater:'water_heater',vacuum:'vacuum',lock:'door_lock',camera:'camera'};
const nativeControlDomains = new Set(['alarm_control_panel','automation','calendar','camera','climate','configurator','conversation','counter','cover','date','datetime','fan','group','humidifier','image','input_datetime','input_text','lawn_mower','light','lock','media_player','person','remote','script','siren','sun','text','time','timer','update','vacuum','valve','water_heater','weather']);
const registryEntry = (collection,key,value) => Array.isArray(collection) ? collection.find(item=>item[key]===value) : collection?.[value];
const moreInfoIsText = entityId => ['text','input_text'].includes(DOMAIN(entityId));

function moreInfoHasHistory(entityId,hass){
  const domain=DOMAIN(entityId);
  if(['camera','configurator'].includes(domain))return false;
  const components=hass?.config?.components;
  return components?components.includes('history')||components.includes('logbook'):['sensor','binary_sensor','event'].includes(domain);
}

function moreInfoHasNativeControls(hass,config){
  const state=hass?.states?.[config.entity];
  if(config.read_only||hass?.connected===false||!actionAvailable(state))return false;
  if(config.lock_kind==='child'&&!state.attributes?.code_format)return false;
  return nativeControlDomains.has(DOMAIN(config.entity))||!!state.attributes?.custom_ui_more_info;
}
function moreInfoLockKind(hass,entityId,source={}){
  const domain=DOMAIN(entityId);
  if(!['lock','switch','input_boolean','sensor','binary_sensor'].includes(domain))return null;
  const state=hass?.states?.[entityId],entry=registryEntry(hass?.entities,'entity_id',entityId);
  const text=`${state?.attributes?.friendly_name||''} ${entry?.name||''} ${entry?.original_name||''} ${entityId}`;
  if(source.lock_kind==='child'||source.washer?.child_lock===entityId||/童锁|儿童锁|child[ _-]?lock|(?:control|panel|button)[ _-]?lock/i.test(text))return 'child';
  return domain==='lock'?'door':null;
}

function moreInfoCapabilities(hass,config){
  const state=hass?.states?.[config.entity],caps=capabilities(hass,config,state);
  if(moreInfoLockKind(hass,config.entity,config)!=='child')return caps;
  if(['locking','unlocking'].includes(state?.state))return {...caps,power:null,controls:[]};
  const controls=caps.controls.map(control=>control.kind==='buttons'?{...control,buttons:control.buttons.map(button=>({...button,label:button.id==='lock'?'开启童锁':button.id==='unlock'?'关闭童锁':button.label}))}:control);
  if(['switch','input_boolean'].includes(caps.domain)&&caps.power)controls.push({id:'child_lock_actions',kind:'buttons',buttons:[{id:'power',service:caps.power,label:state.state==='off'?'开启童锁':'关闭童锁'}]});
  return {...caps,power:null,controls};
}

function moreInfoCommand(hass,config,id,input){
  if(moreInfoLockKind(hass,config.entity,config)!=='child')return commandFor(hass,config,id,input);
  const caps=moreInfoCapabilities(hass,config),button=caps.controls.flatMap(control=>control.buttons||[]).find(button=>button.id===id);
  if(!button)throw new Error('当前童锁不可操作。');
  const command=commandFor(hass,config,id,input);
  if(id==='unlock'||id==='power'&&command.service==='turn_off')command.confirmation='确认关闭童锁？';
  return command;
}

function moreInfoStateLabel(hass,entityId,config={}){
  if(hass?.connected===false)return '连接已断开';
  const state=hass?.states?.[entityId];
  if(moreInfoIsText(entityId)&&state?.attributes?.mode==='password'&&available(state))return '••••••';
  if(moreInfoLockKind(hass,entityId,config)==='child'&&available(state)){
    const labels={locked:'童锁已开启',unlocked:'童锁已关闭',on:'童锁已开启',off:'童锁已关闭','1':'童锁已开启','0':'童锁已关闭',locking:'正在开启童锁',unlocking:'正在关闭童锁',jammed:'童锁异常'};
    if(labels[state.state])return labels[state.state];
  }
  if(DOMAIN(entityId)==='event'&&available(state)&&state.attributes?.event_type){
    try{return hass.formatEntityAttributeValue?.(state,'event_type')||String(state.attributes.event_type);}catch{return String(state.attributes.event_type);}
  }
  return formattedState(hass,state);
}

function moreInfoConfig(hass,entityId,source={},options={}) {
  const state=hass?.states?.[entityId],domain=DOMAIN(entityId);
  if(!state)return null;
  const entry=registryEntry(hass.entities,'entity_id',entityId);
  const physical=registryEntry(hass.devices,'id',entry?.device_id);
  const a=state.attributes||{},text=`${a.friendly_name||''} ${entry?.name||entry?.original_name||''} ${physical?.name_by_user||physical?.name||''} ${entityId}`;
  let device=richDomains[domain]||null;
  if(domain==='climate'&&/地暖|underfloor|floor[_ -]?heat/i.test(text))device='floor_heating';
  if(domain==='light'){
    for(const [kind,pattern] of [['bathroom_mirror',/镜|mirror/i],['led_strip',/灯带|灯条|strip/i],['spotlight',/射灯|spot/i],['downlight',/筒灯|downlight|recessed/i],['wall_light',/壁灯|wall[ _-]?(?:light|lamp)|sconce/i],['pendant_light',/主灯|吊灯|pendant|chandelier|(?:^|[ ._-])(?:main|primary)[ _-]?(?:light|lamp)(?:$|[ ._-])/i]])if(pattern.test(text)){device=kind;break;}
  }
  if(domain==='cover'){
    if(['garage','door','gate','damper'].includes(a.device_class))device=null;
    else if(/升降|支架|lift|mount/i.test(text))device='projector_lift';
    else if(/幕布|screen/i.test(text))device='screen';
  }
  if(domain==='media_player'&&/投影|projector/i.test(text))device='projector';
  const configured=options.entities?.[entityId]||(source.entity===entityId?source:null);
  if(configured?.device)device=configured.device;
  const lockKind=moreInfoLockKind(hass,entityId,{...source,...configured});
  if(lockKind==='child')device=null;
  const area=registryEntry(hass.areas,'area_id',entry?.area_id||physical?.area_id);
  const config={device:device||'projector',entity:entityId,name:a.friendly_name||entityId,room:area?.name||'',theme:'auto',compact:false,show_stats:true,read_only:source.read_only===true};
  if(device&&entry?.device_id){
    const entities=Array.isArray(hass.entities)?hass.entities:Object.values(hass.entities||{});
    const ids=entities.filter(item=>item.device_id===entry.device_id).map(item=>item.entity_id);
    Object.assign(config,detectDeviceBindings(hass,device,ids));
    if(device==='washing_machine')Object.assign(config,detectWasherBindings(hass,ids));
  }
  // An explicit per-entity override may customize bindings, never the event's entity ID.
  Object.assign(config,configured||{},{entity:entityId,compact:false,theme:'auto'});
  if(lockKind)config.lock_kind=lockKind;else delete config.lock_kind;
  config.read_only=source.read_only===true||configured?.read_only===true;
  try{return {config:validateConfig(config),rich:!!device};}catch{return null;}
}

function moreInfoRoute(hass,detail,source,options={}) {
  const view=detail?.view||detail?.tab||'info';
  if(options.enabled===false||!['info','history','details'].includes(view)||!detail?.entityId)return null;
  if(detail.fromUrl||detail.parentElement||detail.large!=null||Object.keys(detail.data||{}).length)return null;
  if(options.exclude_entities?.includes(detail.entityId)||options.exclude_domains?.includes(DOMAIN(detail.entityId)))return null;
  const entry=moreInfoConfig(hass,detail.entityId,source,options);
  return entry&&{...entry,view};
}

function moreInfoExtraControls(hass,config) {
  const state=hass?.states?.[config.entity],a=state?.attributes||{},domain=DOMAIN(config.entity);
  if(config.read_only||hass?.connected===false||!available(state))return [];
  const controls=[];
  const select=(id,attribute,label,bit,service)=>{
    if(feature(state,bit)&&Array.isArray(a[attribute])&&a[attribute].length&&hasService(hass,domain,service))controls.push({id,kind:'select',label,options:a[attribute],value:a[id]??'',service});
  };
  if(domain==='climate'){
    select('preset_mode','preset_modes','预设模式',16,'set_preset_mode');
    select('swing_horizontal_mode','swing_horizontal_modes','左右摆风',512,'set_swing_horizontal_mode');
    const min=number(a.min_temp),max=number(a.max_temp),low=number(a.target_temp_low),high=number(a.target_temp_high);
    if(feature(state,2)&&hasService(hass,domain,'set_temperature')&&min!==null&&max>min&&low!==null&&high!==null){
      const step=number(a.target_temp_step)||(hass.config?.unit_system?.temperature==='°F'?1:.5),unit=hass.config?.unit_system?.temperature||'°C';
      for(const [id,label,value] of [['target_temp_low','温度下限',low],['target_temp_high','温度上限',high]])controls.push({id,kind:'number',label,value,min,max,step,unit,service:'set_temperature'});
    }
    if(feature(state,4)&&hasService(hass,domain,'set_humidity')&&number(a.humidity)!==null){
      controls.push({id:'humidity',kind:'number',label:'目标湿度',value:number(a.humidity),min:number(a.min_humidity)??30,max:number(a.max_humidity)??99,step:1,unit:'%',service:'set_humidity'});
    }
  }
  if(domain==='fan')select('preset_mode','preset_modes','预设模式',8,'set_preset_mode');
  return controls;
}

function moreInfoExtraCommand(hass,config,id,input) {
  const controls=moreInfoExtraControls(hass,config),control=controls.find(item=>item.id===id);
  if(!control)throw new Error('当前实体不支持该操作，或暂时不可操作。');
  let data;
  if(control.kind==='select'){
    if(!control.options.includes(input))throw new Error('不支持该选项。');
    data={[id]:input};
  }else{
    const raw=number(input);if(raw===null)throw new Error('请输入有效数值。');
    const value=Number(clamp(control.min+Math.round((clamp(raw,control.min,control.max)-control.min)/control.step)*control.step,control.min,control.max).toFixed(6));
    if(id==='target_temp_low'||id==='target_temp_high'){
      data=Object.fromEntries(controls.filter(item=>['target_temp_low','target_temp_high'].includes(item.id)).map(item=>[item.id,item.id===id?value:item.value]));
      if(data.target_temp_low>data.target_temp_high)throw new Error('温度下限不能高于温度上限。');
    }else data={[id]:value};
  }
  return {domain:DOMAIN(config.entity),service:control.service,data,target:{entity_id:config.entity}};
}


const MORE_INFO_CSS = `
:host {
  --mi-bg:#f8fbff;--mi-inset:#e9f0f9;--mi-text:#243a55;--mi-muted:#596f8a;
  --mi-line:#d7e2ef;--mi-edge:#fff;--mi-blue:#286abc;--mi-green:#2c7966;--mi-error:#b64035;
  font-family:var(--primary-font-family,"Microsoft YaHei","PingFang SC",system-ui,sans-serif);
}
:host([dark]) {
  --mi-bg:#243449;--mi-inset:#202d40;--mi-text:#ecf3fc;--mi-muted:#b5c5da;
  --mi-line:#3b506a;--mi-edge:#40536c;--mi-blue:#93c5fd;--mi-green:#8cdbbb;--mi-error:#ffb4a9;
}
*{box-sizing:border-box}
dialog {
  --gutter:24px;--dialog-block-gap:24px;--dialog-inline-gap:16px;
  ${DIALOG_VIEWPORT_CSS}
  color:var(--mi-text);background:var(--mi-bg);border:1px solid var(--mi-edge);border-radius:28px;
  box-shadow:0 24px 90px #08101e38;padding:0;width:600px;
  overflow:hidden;font:inherit;color-scheme:light;
}
dialog[open]{display:flex;flex-direction:column}
dialog.dark{color-scheme:dark}
dialog::backdrop{background:#08101e55;backdrop-filter:blur(5px)}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;min-height:44px;transition:background .18s,border-color .18s;touch-action:manipulation}
button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--mi-blue);outline-offset:2px}
button:disabled,input:disabled,select:disabled{opacity:.5;cursor:not-allowed}
.dialog-header{display:flex;align-items:center;flex-shrink:0;gap:4px;padding:18px var(--gutter) 14px}
.heading{flex:1;min-width:0;padding-inline-end:8px}
.heading-meta,.title-row{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px}
.heading-meta{margin-bottom:3px}
.eyebrow{margin:0;font-size:11px;color:var(--mi-muted);overflow-wrap:anywhere}
h2{font-size:22px;font-weight:700;line-height:1.35;margin:0;overflow-wrap:anywhere}
h2:focus{outline:none}
.icon-button {
  border:1px solid transparent;border-radius:14px;width:44px;height:44px;display:grid;place-items:center;
  flex-shrink:0;background:transparent;color:var(--mi-muted);padding:0;
}
.icon-button:hover{background:var(--mi-inset);color:var(--mi-text)}
.icon-button.close{font-size:25px;line-height:1;font-weight:400}
.icon-button.power{border-color:var(--mi-line);color:var(--mi-blue);margin-inline-end:2px}
.icon-button.power.active{background:var(--mi-blue);color:var(--mi-bg);border-color:var(--mi-blue)}
ha-icon{--mdc-icon-size:20px;display:inline-flex}
.status-pill,.dialog-battery{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--mi-muted)}
.status-pill{color:var(--mi-green);overflow-wrap:anywhere}
.status-pill::before{content:'';width:6px;height:6px;flex:none;border-radius:50%;background:currentColor}
.status-pill.neutral{color:var(--mi-muted)}
.dialog-battery ha-icon{--mdc-icon-size:15px;color:var(--mi-green)}
.dialog-battery strong{color:var(--mi-text);font-variant-numeric:tabular-nums}
.content{flex:1;min-height:0;overflow-y:auto;padding:4px var(--gutter) 20px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--mi-line) transparent}
.panel-host{min-width:0}
.door-lock-dialog{margin-top:0}
.door-lock-dialog .content{overflow-anchor:none;scrollbar-gutter:stable}
.extras{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}
.extras[slot]{display:contents}
.extras:empty{display:none}
.extra-control{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--mi-muted);min-width:0}
.extra-control select,.extra-control input{background:var(--mi-bg);border:1px solid var(--mi-line);border-radius:12px;min-height:44px;width:100%;padding:8px 10px;color:var(--mi-text);font-size:13px}
.extra-input{display:flex;align-items:center;gap:7px}
.extra-input input{min-width:0}
.extra-input span{font-size:11px;white-space:nowrap}
.detail-error{font-size:12px;line-height:1.6;color:var(--mi-error);padding:12px;border:1px solid var(--mi-error);border-radius:12px;margin:16px 0 0}
.detail-section{margin-top:12px;border-top:1px solid var(--mi-line);min-width:0}
.detail-section summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;font-size:13px;color:var(--mi-text)}
.detail-section summary:focus-visible,.native-history:focus-visible{outline:2px solid var(--mi-blue);outline-offset:2px}
.detail-section[open] summary ha-icon{transform:rotate(180deg)}
.entity-controls-host>*{display:block;min-width:0}
.entity-attributes dl{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px 12px;font-size:12px}
.entity-attributes dt{color:var(--mi-muted);overflow-wrap:anywhere}
.entity-attributes dd{margin:0;text-align:right;overflow-wrap:anywhere}
.native-history{min-width:0;margin-top:14px;padding-top:6px;border-top:1px solid var(--mi-line)}
.native-history>ha-more-info-history-and-logbook,.native-history>ha-more-info-history,.native-history>ha-more-info-logbook{display:block;min-width:0}
.native-history>ha-more-info-logbook{margin-top:20px}
.component-message{font-size:12px;line-height:1.8;color:var(--mi-muted);margin:8px 0 10px}
[hidden]{display:none!important}
@media(max-width:500px){
  dialog{--gutter:16px;--dialog-block-gap:12px;--dialog-inline-gap:10px;border-radius:24px}
  .dialog-header{padding-block:14px 12px;gap:0}
  .heading{padding-inline-end:4px}
  h2{font-size:19px}
  .title-row{gap:3px 7px}
}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important}}
`;

const MORE_INFO_PANEL_CSS = `
:host{display:block;--accent:var(--soft-blue)}
ha-card{border:0!important;border-radius:0!important;padding:0!important;background:transparent!important;box-shadow:none!important;overflow:visible}
.header{display:none!important}
:host([native-camera]) .camera-preview{display:none}
.availability-note,.device-alert{margin:0 0 10px}
.device-overview,.fridge-overview,.washer-overview,.cover-overview,.camera-preview,.generic-overview,.lock-overview,.sensor-overview{margin-top:0}
.device-overview,.cover-overview,.generic-overview {
  --detail-tint:var(--accent);
  padding:16px 18px;gap:16px;margin-bottom:12px;border-radius:20px;
  background:linear-gradient(120deg,color-mix(in srgb,var(--detail-tint),var(--soft-bg) 91%),var(--soft-bg));
  border:1px solid color-mix(in srgb,var(--detail-tint),var(--soft-line) 88%);
}
.device-overview .hero,.cover-overview .hero,.generic-overview .hero{height:116px;padding:0;background:none;min-width:0}
.generic-overview{min-height:0}
.generic-card .panel{padding:0;background:transparent;border:0;box-shadow:none}
.device-overview>div,.control-surface>*,.climate-options>*{min-width:0}
.control-surface,.climate-options .mode-chips{background:transparent;border:0;box-shadow:none;padding:0}
.control-surface .control-label,.climate-target .control-label,.light-level .control-label,.position-control .control-label{font-size:12px}
.device-card .control-label output{font-variant-numeric:tabular-nums}
.device-card .select-control{display:flex;flex-direction:column;align-items:stretch;gap:5px;font-size:12px}
.device-card .select-control select{flex:none;font-size:13px;padding-inline:10px}
.device-card .mini-reading{align-items:center;justify-content:flex-start;padding:5px 10px;min-height:44px}
.device-card .mini-reading>span{display:block}
.environment-readings{gap:0;margin:0 0 12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr))}
.environment-readings:empty{display:none}
.device-details{margin-top:12px}
.device-details summary{font-size:12px}
.device-details summary>span:last-child{margin-inline-start:auto}
.device-details[open]>summary>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.detail-content>.device-details:first-child{margin-top:0}
.preset-row{gap:4px}
.preset-row button{border:1px solid var(--soft-line);background:var(--soft-panel);padding-inline:1px}
.preset-row [aria-pressed=true]{border-color:color-mix(in srgb,var(--accent),var(--soft-line) 60%);box-shadow:none}

:host .climate-overview{grid-template-columns:minmax(0,1fr) minmax(0,48%);min-height:144px;gap:6px}
.climate-target .control-label{margin-bottom:2px}
.climate-target .stepper{display:grid;grid-template-columns:repeat(2,minmax(44px,1fr));gap:8px;width:max-content;max-width:100%}
.climate-target .stepper output{grid-area:1/1/2/3;color:var(--soft-text);text-align:start;font-size:clamp(32px,10cqi,50px);font-weight:680;letter-spacing:-.04em;line-height:1.12}
.climate-target .stepper button{width:44px;border-radius:14px;box-shadow:none}
.climate-target .device-note{margin-top:8px}
.climate-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.climate-options slot{display:contents}
.climate-options .mode-chips {
  grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:4px;
  padding:4px;background:var(--soft-bg);border:1px solid var(--soft-line);border-radius:15px;
}
.mode-chips button{min-width:0;padding:7px 1px;font-size:11px;justify-content:center}
.mode-chips [aria-pressed=true]{background:var(--soft-panel);box-shadow:0 1px 4px #08101e19;font-weight:650}

.light-overview,.cover-overview{display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);align-items:center;min-height:128px}
.light-overview{--detail-tint:var(--soft-warm)}
.light-overview:has(.light-level:empty),.cover-overview:has(.position-control:empty){grid-template-columns:1fr}
.light-overview .hero,.cover-overview .hero{width:100%;margin:0}
.light-level .control-label output,.position-control .control-label output{font-size:20px;line-height:1}
.light-level input[type=range],.position-control input[type=range]{margin-bottom:4px}
.light-controls{gap:6px;padding-top:12px;border-top:1px solid var(--soft-line);border-radius:0}
.temperature-presets{padding-top:6px;gap:6px;border:0}
.temperature-presets button{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;gap:1px 8px;padding:7px 3px}
.temperature-presets i{grid-row:span 2;width:18px;height:18px;align-self:center}
.temperature-presets small{text-align:start}
.cover-controls .button-row{gap:6px}

.vacuum-overview{min-height:136px}
.vacuum-overview .cleaning-progress{margin:10px 0 0}
.vacuum-overview .control-label{font-size:12px}
.vacuum-controls{gap:8px}
.lock-summary .lock-art{background:none}
.lock-safety{column-gap:6px}
.lock-safety button{padding:0 4px;min-height:44px}

.generic-detail{display:grid;gap:12px;min-width:0}
.detail-readout{display:flex;align-items:center;gap:14px;padding-block:6px}
.detail-readout>div{min-width:0}
.detail-symbol {
  display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:15px;
  background:color-mix(in srgb,var(--soft-blue),var(--soft-bg) 88%);color:var(--soft-blue);
}
.detail-symbol ha-icon{--mdc-icon-size:24px}
.detail-symbol.enabled{background:var(--soft-status);color:var(--soft-green)}
.generic-detail-label{display:block;font-size:12px;line-height:1.5;color:var(--soft-muted)}
.generic-detail-value{display:block;font-size:44px;font-weight:680;line-height:1.1;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.generic-detail-value.textual{font-size:22px;line-height:1.3}
.generic-detail-value small{font-size:16px;font-weight:500;color:var(--soft-muted);margin-inline-start:5px}
.generic-detail .controls{margin:0}
.generic-detail .button-row{flex-wrap:wrap}
.generic-detail .button-row button{flex:1 1 75px;font-size:13px}
.child-lock-detail .button-row button,.detail-toggle{font-size:13px;font-weight:650;color:var(--soft-blue)}
.media-title{font-size:18px;line-height:1.4;overflow-wrap:anywhere}
.generic-detail-value.media-status{font-size:12px;color:var(--soft-muted);font-weight:500;margin-top:3px}
.generic-detail .media-transport{justify-content:center;gap:12px;border-radius:18px;padding:10px;background:var(--soft-bg)}
.generic-detail .media-transport button{display:grid;place-items:center;flex:0 0 46px;min-height:46px}
.media-transport button:is([data-command=media_play],[data-command=media_pause]){background:var(--soft-blue);color:var(--soft-bg);border-color:var(--soft-blue)}
.media-transport button:is([data-command=media_play],[data-command=media_pause]):hover:not(:disabled){background:color-mix(in srgb,var(--soft-blue),var(--soft-text) 14%)}
.media-transport ha-icon{--mdc-icon-size:23px}

@container(max-width:430px){
  .climate-options{grid-template-columns:repeat(2,minmax(0,1fr))}
  .light-overview,.cover-overview{grid-template-columns:minmax(0,30%) minmax(0,1fr);gap:8px;padding-inline:10px}
  .lock-summary .device-state{font-size:22px}
}
@container(max-width:295px){
  .light-overview,.cover-overview{grid-template-columns:minmax(0,1fr);gap:0}
  .light-overview .hero,.cover-overview .hero{height:90px}
  .device-card .mini-reading{padding-inline:5px}
  .mini-reading+.mini-reading{border-left:1px solid var(--soft-line);border-top:0}
  .lock-summary>ha-icon{display:none}
}
`;


const addonKey=Symbol.for('soft-home-more-info');
const combinedHistory='ha-more-info-history-and-logbook';
const separateHistory=['ha-more-info-history','ha-more-info-logbook'];
const nativeControls='more-info-content';
const nativeStateControl='state-card-content';
const playbackIcons={media_previous_track:'skip-previous',media_play:'play',media_pause:'pause',media_next_track:'skip-next',media_stop:'stop'};

class SoftHomeEntityPanel extends SoftHomeCard {
  get _detailLayout(){return true;}
  _control(control){
    if(control.id!=='media_transport')return super._control(control);
    return `<div class="button-row media-transport" role="group" aria-label="播放控制">${control.buttons.map(({id,label})=>
      `<button data-command="${id}" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}" ${this._busy.has(id)?'disabled':''}><ha-icon icon="mdi:${playbackIcons[id]}" aria-hidden="true"></ha-icon></button>`).join('')}</div>`;
  }
  _execute(key,makeCommand){
    return super._execute(key,this._config?.lock_kind==='child'?()=>moreInfoCommand(this._hass,this._config,key):makeCommand);
  }
  _click(event){
    if(event.target.closest('button[data-live]')&&!customElements.get('ha-camera-stream')){
      this.dispatchEvent(new Event('soft-home-camera-fallback',{bubbles:true,composed:true}));
      return;
    }
    super._click(event);
  }
  _render(){
    if(!this._config||!this._hass||this._interaction)return;
    if(this.rich){
      super._render();
      if(!this.shadowRoot.querySelector('[data-more-info-style]')){
        const style=document.createElement('style');style.dataset.moreInfoStyle='';style.textContent=MORE_INFO_PANEL_CSS;this.shadowRoot.append(style);
      }
      return;
    }
    const c=this._config,hass=this._hass,state=hass.states?.[c.entity],v=buildView(hass,c),E=escapeHTML;
    const dark=!!hass.themes?.darkMode;
    this.toggleAttribute('dark',dark);
    const key=JSON.stringify([state,v,dark,[...this._busy],this._error]);
    if(key===this._lastRender)return;this._lastRender=key;
    const active=this.shadowRoot.activeElement;
    const childLock=c.lock_kind==='child',caps=childLock?moreInfoCapabilities(hass,c):v.caps;
    const domain=DOMAIN(c.entity),media=domain==='media_player',history=moreInfoHasHistory(c.entity);
    const toggle=!childLock&&['switch','input_boolean'].includes(domain);
    const primaryControl={number:'number',input_number:'number',select:'option',input_select:'option',media_player:'volume',fan:'percentage',cover:'position'}[domain];
    const hasPrimaryControl=caps.controls.some(control=>control.id===primaryControl);
    const numeric=!childLock&&!media&&!moreInfoIsText(c.entity)&&v.primary.number!==null&&!hasPrimaryControl;
    const showReadout=!hasPrimaryControl||!['number','option'].includes(primaryControl);
    const status=moreInfoStateLabel(hass,c.entity,c);
    const value=numeric?v.primary.text:status;
    const title=media&&v.online?state?.attributes?.media_title:'';
    const symbol=childLock?(status==='童锁已开启'?'lock-outline':'lock-open-outline'):
      ({temperature:'thermometer',humidity:'water-percent'}[state?.attributes?.device_class]||
      ({event:'history',sensor:'chart-line',binary_sensor:'pulse',media_player:'music-note',switch:'power',input_boolean:'power',fan:'fan',cover:'curtains',button:'gesture-tap-button',input_button:'gesture-tap-button'}[domain]||'tune-variant'));
    const controls=caps.controls.map(control=>this._control(control)).join('');
    const power=toggle&&caps.power?`<button class="detail-toggle" data-command="power" ${this._busy.has('power')?'disabled':''}>${v.off?'开启设备':'关闭设备'}</button>`:'';
    this.shadowRoot.innerHTML=`<style>${CARD_CSS}${MORE_INFO_PANEL_CSS}</style><ha-card>
      <section class="generic-detail ${childLock?'child-lock-detail':''}" ${childLock?'data-lock-kind="child"':''}>
        ${showReadout?`<div class="detail-readout"><span class="detail-symbol ${childLock&&status==='童锁已开启'?'enabled':''}"><ha-icon icon="mdi:${symbol}" aria-hidden="true"></ha-icon></span>
        <div>${numeric||history?`<span class="generic-detail-label">${E(numeric?v.primary.label:'当前状态')}</span>`:''}
        ${title?`<strong class="media-title">${E(title)}</strong>`:''}
        <strong class="generic-detail-value ${numeric?'':'textual'} ${title?'media-status':''}">${E(value)}${numeric&&v.primary.unit?`<small>${E(v.primary.unit)}</small>`:''}</strong>
        ${childLock?'<p class="summary">设备按键保护</p>':''}
        ${media&&!hasPrimaryControl&&v.primary.number!==null?`<p class="summary">${E(v.primary.label+' '+v.primary.text+' '+v.primary.unit)}</p>`:''}</div></div>`:''}
        ${c.read_only?'<p class="summary" role="status">只读模式</p>':''}
        ${controls||power?`<div class="controls">${controls}${power}</div>`:''}</section>
      ${this._busy.size?'<p class="busy" role="status">正在发送操作…</p>':''}${this._error?`<p class="error" role="alert">${E(this._error)}</p>`:''}</ha-card>`;
    const focus=[...this.shadowRoot.querySelectorAll('[data-control],[data-command]')].find(el=>el.dataset.control&&el.dataset.control===active?.dataset.control||el.dataset.command&&el.dataset.command===active?.dataset.command);
    focus?.focus({preventScroll:true});
  }
}
if(!customElements.get('soft-home-entity-panel'))customElements.define('soft-home-entity-panel',SoftHomeEntityPanel);

class SoftHomeMoreInfoDialog extends HTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});this._pending=new Set();
    this.shadowRoot.innerHTML=`<style>${MORE_INFO_CSS}</style><dialog aria-labelledby="soft-detail-title"><header class="dialog-header"><button class="icon-button back" aria-label="返回上一项详情" hidden><ha-icon icon="mdi:arrow-left" aria-hidden="true"></ha-icon></button><div class="heading"><div class="heading-meta" hidden><p class="eyebrow"></p><span class="dialog-battery" hidden><ha-icon icon="mdi:battery-outline" aria-hidden="true"></ha-icon>电池电量 <strong></strong></span></div><div class="title-row"><h2 id="soft-detail-title" tabindex="-1" autofocus></h2><span class="status-pill" hidden></span></div></div><button class="icon-button power" aria-label="电源" hidden><ha-icon icon="mdi:power" aria-hidden="true"></ha-icon></button>
      <button class="icon-button close" aria-label="关闭设备详情">×</button></header><div class="content"><div class="panel-host"></div><p class="detail-error" role="alert" hidden></p>
      <details class="detail-section extra-entity-controls" hidden><summary>更多设备控制<ha-icon icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary><div class="entity-controls-host"></div></details>
      <section class="native-history" tabindex="-1" aria-label="历史与活动" hidden></section>
      <details class="detail-section entity-attributes"><summary>状态属性<ha-icon icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary><dl></dl></details></div></dialog>`;
    this._dialog=this.shadowRoot.querySelector('dialog');
    this._historyHost=this.shadowRoot.querySelector('.native-history');
    this._nativeSection=this.shadowRoot.querySelector('.extra-entity-controls');
    this._nativeHost=this.shadowRoot.querySelector('.entity-controls-host');
    this._attributes=this.shadowRoot.querySelector('.entity-attributes');
    this._extras=document.createElement('div');this._extras.className='extras';
    this._nativeSection.addEventListener('toggle',()=>this._refreshNativeControls());
    this.addEventListener('soft-home-camera-fallback',()=>{
      if(!moreInfoHasNativeControls(this._hass,this._params.config))return;
      this._nativeSection.open=true;this._refreshNativeControls();
    });
    for(const name of [combinedHistory,...separateHistory,nativeControls,nativeStateControl]){
      customElements.whenDefined(name).then(()=>{this._refreshHistory();this._refreshNativeControls();});
    }
    customElements.whenDefined('ha-camera-stream').then(()=>this._refreshNativeControls());
    this.shadowRoot.querySelector('.close').onclick=()=>this.closeDialog();
    this.shadowRoot.querySelector('.back').onclick=()=>{
      const previous=this._previousDetails.pop();
      this._showEntity(previous.params,previous.source,previous.controlsOpen);
      this._attributes.open=previous.attributesOpen;
      this.shadowRoot.querySelector('.content').scrollTop=previous.scrollTop;
    };
    this.shadowRoot.querySelector('.power').onclick=async()=>{
      const panel=this._panel,params=this._params;if(!panel||!params)return;
      this.shadowRoot.querySelector('.power').disabled=true;
      await panel._execute('power',()=>commandFor(this._hass,params.config,'power'));
      if(this._params===params)this._refresh();
    };
    this.addEventListener('hass-more-info',event=>{
      if(event.detail?.entityId===null){this.closeDialog();event.stopPropagation();return;}
      if(this._showRelated(event.detail))event.stopPropagation();
    });
    this.addEventListener('close-dialog',event=>{event.stopPropagation();this.closeDialog();});
    this._dialog.addEventListener('cancel',event=>{event.preventDefault();this.closeDialog();});
    this._dialog.addEventListener('close',()=>{if(!this._dialog.open)this._finishClose();});
    this._dialog.addEventListener('click',event=>{
      const rect=this._dialog.getBoundingClientRect();
      if(event.target===this._dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom))this.closeDialog();
    });
    this.shadowRoot.addEventListener('change',event=>{
      if(event.target.dataset.extra)this._executeExtra(event.target.dataset.extra,event.target.value);
    });
    this.shadowRoot.addEventListener('focusout',()=>queueMicrotask(()=>this._refreshExtras()));
  }
  set hass(value){this._hass=value;if(this._params)this._refresh();}
  get hass(){return this._hass;}
  connectedCallback(){this._openWhenReady();}
  disconnectedCallback(){this.closeDialog();}
  showDialog(params){
    if(!params?.entityId||!params.config)return;
    this._previousDetails=[];
    this._showEntity(params,params.config);
  }
  _showEntity(params,source,controlsOpen){
    this._sourceConfig=source;
    clearTimeout(this._componentTimer);
    this._componentsTimedOut=false;
    this._historyHost.replaceChildren();
    this._nativeHost.replaceChildren();
    this._historyComponents=[];this._nativeComponent=null;this._nativeEntry=undefined;
    this._params=params;this._active=true;this._extraKey='';this._error='';this._pending=new Set();this._showError();
    this._dialog.classList.toggle('door-lock-dialog',params.config.device==='door_lock'&&params.rich);
    this._panel=document.createElement('soft-home-entity-panel');this._panel.rich=params.rich;
    this._panel.setConfig(params.config);this._panel.hass=this._hass;
    const panelHost=this.shadowRoot.querySelector('.panel-host');
    panelHost.replaceChildren(this._panel);
    this._extras.slot=params.rich&&params.config.device==='air_conditioner'?'more-info-extras':'';
    (this._extras.slot?this._panel:panelHost).append(this._extras);
    const {config,entityId,rich,view}=params,hass=this._hass;
    const pinLock=DOMAIN(entityId)==='lock'&&!!hass?.states?.[entityId]?.attributes?.code_format;
    this._nativeSection.open=DOMAIN(entityId)!=='camera'&&(controlsOpen??(view==='info'&&moreInfoHasNativeControls(hass,config)&&
      (pinLock||!rich&&!buildView(hass,config).caps.controls.length)));
    this._attributes.open=params.view==='details';
    this.shadowRoot.querySelector('.back').hidden=!this._previousDetails.length;
    this.shadowRoot.querySelector('.content').scrollTop=0;
    this._refresh();
    if(this._dialog.open)this._focusView(view);
    else this._openWhenReady();
    this._componentTimer=setTimeout(()=>{
      this._componentsTimedOut=true;this._refreshHistory();this._refreshNativeControls();
    },3000);
  }
  _openWhenReady(){
    if(!this.isConnected||!this._active||this._dialog.open)return;
    this._dialog.showModal();
    this._focusView(this._params.view);
  }
  _refresh(){
    const params=this._params,hass=this._hass;if(!params||!hass)return;
    const {config,entityId,rich}=params,state=hass.states?.[entityId],v=buildView(hass,config),dark=!!hass.themes?.darkMode;
    this.toggleAttribute('dark',dark);this._dialog.classList.toggle('dark',dark);
    const room=this.shadowRoot.querySelector('.eyebrow');
    room.textContent=config.room||'';
    room.hidden=!config.room;
    this.shadowRoot.querySelector('h2').textContent=config.name||state?.attributes?.friendly_name||entityId;
    const batteryBadge=this.shadowRoot.querySelector('.dialog-battery');
    const battery=config.device==='door_lock'&&rich?doorLockBattery(hass,config,v.online):null;
    batteryBadge.hidden=!battery;
    batteryBadge.querySelector('strong').textContent=battery?battery.text+battery.unit:'';
    this.shadowRoot.querySelector('.heading-meta').hidden=room.hidden&&batteryBadge.hidden;
    const mode=v.caps.controls.find(control=>control.id==='mode');
    const showStatus=rich&&(LIGHT_DEVICES.includes(config.device)||COVER_DEVICES.includes(config.device)||
      config.device==='air_conditioner'&&v.online&&!mode?.options.includes(mode.value));
    const pill=this.shadowRoot.querySelector('.status-pill');
    pill.hidden=!showStatus;
    pill.textContent=showStatus?v.status:'';
    pill.classList.toggle('neutral',!v.online||v.off||state?.state==='closed');
    const power=this.shadowRoot.querySelector('.power');
    power.hidden=!v.caps.power||config.lock_kind==='child'||!rich&&['switch','input_boolean'].includes(v.caps.domain);
    power.classList.toggle('active',!v.off);power.setAttribute('aria-label',v.off?'开启设备':'关闭设备');
    power.title=power.getAttribute('aria-label');
    power.disabled=this._panel?._busy.has('power')||false;
    if(this._panel)this._panel.hass=hass;
    this._refreshExtras();
    this._refreshHistory();
    this._refreshNativeControls();
    this._refreshAttributes(state);
  }
  _refreshHistory(){
    const params=this._params,hass=this._hass;
    if(!params||!hass)return;
    const {entityId}=params,host=this._historyHost;
    host.hidden=!moreInfoHasHistory(entityId,hass);
    if(host.hidden){
      host.replaceChildren();this._historyComponents=[];return;
    }
    const names=customElements.get(combinedHistory)?[combinedHistory]:separateHistory.filter(name=>customElements.get(name));
    if(!names.length){
      this._componentMessage(host,this._componentsTimedOut?'历史与活动暂不可用。':'正在加载历史与活动…');
      return;
    }
    if(names.join()!==this._historyComponents.map(component=>component.localName).join()){
      this._historyComponents=names.map(name=>{
        const component=document.createElement(name);
        Object.assign(component,{hass,entityId});return component;
      });
      host.replaceChildren(...this._historyComponents);
    }
    for(const component of this._historyComponents)component.hass=hass;
  }
  _componentMessage(host,text){
    if(host.firstElementChild?.textContent===text)return;
    const status=document.createElement('p');status.className='component-message';status.setAttribute('role','status');
    status.textContent=text;host.replaceChildren(status);
  }
  _refreshNativeControls(){
    const params=this._params,hass=this._hass;
    if(!params||!hass)return;
    const {config,entityId}=params,host=this._nativeHost;
    const inlineCamera=params.rich&&DOMAIN(entityId)==='camera';
    // The native fallback loads HA's player lazily. Hand playback back once ready.
    if(inlineCamera&&this._nativeSection.open&&customElements.get('ha-camera-stream')){
      this._nativeSection.open=false;
      this._panel._live=true;this._panel._schedule();
    }
    this._nativeSection.hidden=!moreInfoHasNativeControls(hass,config)||(inlineCamera&&!this._nativeSection.open);
    if(this._nativeSection.hidden||!this._nativeSection.open){
      this._panel.removeAttribute('native-camera');
      host.replaceChildren();this._nativeComponent=null;return;
    }
    const tag=moreInfoIsText(entityId)?nativeStateControl:nativeControls;
    if(!customElements.get(tag)){
      this._componentMessage(host,this._componentsTimedOut?'更多设备控制暂不可用。':'正在加载更多设备控制…');
      return;
    }
    const props={hass,stateObj:hass.states[entityId]};
    if(tag===nativeStateControl)props.inDialog=true;
    else props.entry=this._nativeEntry;
    if(!this._nativeComponent){
      if(inlineCamera)this._panel.setAttribute('native-camera','');
      const component=document.createElement(tag);
      Object.assign(component,props);
      this._nativeComponent=component;host.replaceChildren(component);
      if(tag===nativeControls&&this._nativeEntry===undefined){
        this._nativeEntry=null;this._loadNativeEntry(params);
      }
    }else{
      Object.assign(this._nativeComponent,props);
    }
  }
  async _loadNativeEntry(params){
    let entry=null;
    try{entry=await this._hass.callWS?.({type:'config/entity_registry/get',entity_id:params.entityId})||null;}catch{/* Some entities have no registry entry. */}
    if(this._params!==params)return;
    this._nativeEntry=entry;
    if(this._nativeComponent)this._nativeComponent.entry=entry;
  }
  _refreshAttributes(state){
    const hass=this._hass,E=escapeHTML,list=this._attributes.querySelector('dl');
    const attrs=Object.entries(state?.attributes||{}).filter(([name])=>!['friendly_name','entity_picture','icon'].includes(name)&&!/token|password|secret|auth/i.test(name));
    const entries=[['实体 ID',this._params.entityId]];
    if(state){
      entries.push(['当前状态',moreInfoStateLabel(hass,this._params.entityId,this._params.config)]);
      for(const [label,time] of [['最后变化',state.last_changed],['最后更新',state.last_updated]])if(time)entries.push([label,formatDeviceTime(time)]);
    }
    for(const [name,value] of attrs){
      let label=name,formatted=typeof value==='object'&&value!==null?JSON.stringify(value):String(value??'—');
      try{
        label=hass.formatEntityAttributeName?.(state,name)||label;
        formatted=hass.formatEntityAttributeValue?.(state,name)||formatted;
      }catch{/* Use the raw attribute when HA cannot format it. */}
      entries.push([label,formatted]);
    }
    const markup=entries.map(([label,value])=>`<dt>${E(label)}</dt><dd>${E(value)}</dd>`).join('');
    if(list.innerHTML!==markup)list.innerHTML=markup;
  }
  _focusView(view){
    if(!this._dialog.open)return;
    if(view==='history'&&!this._historyHost.hidden){this._historyHost.focus();return;}
    if(view==='details'){this._attributes.open=true;this._attributes.querySelector('summary').focus();return;}
    this.shadowRoot.querySelector('h2').focus();
  }
  _showRelated(detail){
    if(!this._params)return false;
    const source={...this._sourceConfig,read_only:this._params.config.read_only};
    const route=moreInfoRoute(this._hass,detail,source,window.softHomeMoreInfoConfig||{});
    if(!route)return false;
    if(detail.entityId===this._params.entityId){
      if(route.view==='info'&&!this._nativeSection.hidden){
        this._nativeSection.open=true;
        this._nativeSection.querySelector('summary').focus();
      }else this._focusView(route.view);
      return true;
    }
    this._previousDetails.push({params:this._params,source:this._sourceConfig,controlsOpen:this._nativeSection.open,
      attributesOpen:this._attributes.open,scrollTop:this.shadowRoot.querySelector('.content').scrollTop});
    this._showEntity({entityId:detail.entityId,...route},source);
    return true;
  }
  _refreshExtras(){
    if(!this._params||!this._hass)return;
    const extras=this._extras;
    if(extras.contains(this.shadowRoot.activeElement))return;
    const controls=moreInfoExtraControls(this._hass,this._params.config),key=JSON.stringify([controls,[...this._pending]]);
    if(key===this._extraKey)return;this._extraKey=key;
    const E=escapeHTML,labels={none:'无',home:'在家',away:'离家',sleep:'睡眠',eco:'节能',comfort:'舒适',boost:'强力',auto:'自动'};
    extras.innerHTML=controls.map(control=>`<label class="extra-control"><span>${E(control.label)}</span>${control.kind==='select'?`<select data-extra="${control.id}" ${this._pending.has(control.id)?'disabled':''}>${!control.options.includes(control.value)?'<option value="" selected disabled>选择</option>':''}${control.options.map(option=>`<option value="${E(option)}" ${option===control.value?'selected':''}>${E(labels[option]||option)}</option>`).join('')}</select>`:`<div class="extra-input"><input type="number" data-extra="${control.id}" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" ${this._pending.has(control.id)?'disabled':''}><span>${E(control.unit)}</span></div>`}</label>`).join('');
  }
  async _executeExtra(id,input){
    if(this._pending.has(id)||!this._params)return;
    const request=this._params,pending=this._pending;
    try{
      const command=moreInfoExtraCommand(this._hass,request.config,id,input);
      this._error='';pending.add(id);this.shadowRoot.activeElement?.blur();this._refreshExtras();this._showError();
      await this._hass.callService(command.domain,command.service,command.data,command.target);
    }catch(error){if(this._params===request)this._error=error?.message||'操作失败，请检查设备连接。';}
    finally{pending.delete(id);if(this._params===request){this._refreshExtras();this._showError();}}
  }
  _showError(){const error=this.shadowRoot.querySelector('.detail-error');error.hidden=!this._error;error.textContent=this._error||'';}
  closeDialog(){
    if(this._dialog.open)this._dialog.close();
    this._finishClose();return true;
  }
  _finishClose(){
    if(!this._active)return;
    this._active=false;this._params=null;this._panel=null;this._extraKey='';this._error='';
    clearTimeout(this._componentTimer);
    this._sourceConfig=null;this._previousDetails=[];
    this._nativeComponent=null;this._nativeEntry=undefined;this._nativeHost.replaceChildren();
    this._historyComponents=[];this._historyHost.replaceChildren();this._historyHost.hidden=true;
    this._attributes.querySelector('dl').replaceChildren();
    this.shadowRoot.querySelector('.panel-host').replaceChildren();
    this._extras.replaceChildren();
    this._showError();
    this.dispatchEvent(new CustomEvent('dialog-closed',{detail:{dialog:this.localName},bubbles:true,composed:true}));
  }
}
if(!customElements.get('soft-home-more-info-dialog'))customElements.define('soft-home-more-info-dialog',SoftHomeMoreInfoDialog);

if(!window[addonKey]){
  let enabled=false;
  const handle=event=>{
    const path=event.composedPath(),root=path.find(node=>node?.localName==='home-assistant')||document.querySelector('home-assistant');
    if(path.some(node=>node?.localName==='soft-home-more-info-dialog'))return;
    if(!root?.hass||typeof root.provideHass!=='function'||!root.shadowRoot)return;
    if(event.detail?.entityId===null){root.shadowRoot.querySelector('soft-home-more-info-dialog')?.closeDialog();return;}
    if(typeof globalThis.HTMLDialogElement?.prototype.showModal!=='function')return;
    const source=path.find(node=>node?.localName==='soft-home-card')?._config||{};
    const route=moreInfoRoute(root.hass,event.detail,source,window.softHomeMoreInfoConfig||{});
    if(!route||event.type==='soft-home-camera-settings'&&(!route.rich||route.config.device!=='camera'))return;
    const openEvent=new CustomEvent('show-dialog',{detail:{dialogTag:'soft-home-more-info-dialog',dialogImport:()=>Promise.resolve(),dialogParams:{entityId:event.detail.entityId,...route},addHistory:true},bubbles:true,composed:true});
    root.dispatchEvent(openEvent);
    event.preventDefault();event.stopImmediatePropagation();
  };
  const api={
    get enabled(){return enabled;},
    enable(){if(!enabled){window.addEventListener('hass-more-info',handle,true);window.addEventListener('soft-home-camera-settings',handle,true);enabled=true;}},
    disable(){if(enabled){window.removeEventListener('hass-more-info',handle,true);window.removeEventListener('soft-home-camera-settings',handle,true);enabled=false;}document.querySelector('home-assistant')?.shadowRoot?.querySelector('soft-home-more-info-dialog')?.closeDialog();},
    open(entityId){document.querySelector('home-assistant')?.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));},
  };
  window[addonKey]=api;window.softHomeMoreInfo=api;api.enable();
}

})();
