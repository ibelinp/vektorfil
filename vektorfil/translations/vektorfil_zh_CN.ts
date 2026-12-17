<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>Coil</name>
    <message>
        <location filename="../analysis/coil.py" line="55"/>
        <source>inductance, form and wire diameter must be positive</source>
        <translation>电感量、骨架直径和线径必须为正值</translation>
    </message>
    <message>
        <location filename="../analysis/coil.py" line="59"/>
        <source>the pitch is smaller than the wire diameter</source>
        <translation>匝间距小于导线直径</translation>
    </message>
    <message>
        <location filename="../analysis/coil.py" line="70"/>
        <source>needs more than a million turns</source>
        <translation>所需匝数超过一百万匝</translation>
    </message>
</context>
<context>
    <name>CoilDialog</name>
    <message>
        <location filename="../gui/coil_dialog.py" line="26"/>
        <location filename="../gui/coil_dialog.py" line="83"/>
        <source>Air-core coil</source>
        <translation>空芯线圈</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="29"/>
        <location filename="../gui/coil_dialog.py" line="84"/>
        <source>Typed value</source>
        <translation>手动输入</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="47"/>
        <location filename="../gui/coil_dialog.py" line="85"/>
        <source>close wound</source>
        <translation>密绕</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="48"/>
        <location filename="../gui/coil_dialog.py" line="86"/>
        <source>Inductor</source>
        <translation>电感</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="49"/>
        <location filename="../gui/coil_dialog.py" line="87"/>
        <source>Inductance (nH)</source>
        <translation>电感量 (nH)</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="50"/>
        <location filename="../gui/coil_dialog.py" line="88"/>
        <source>Form diameter</source>
        <translation>骨架直径</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="51"/>
        <location filename="../gui/coil_dialog.py" line="89"/>
        <source>Wire</source>
        <translation>导线</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="52"/>
        <location filename="../gui/coil_dialog.py" line="90"/>
        <source>Turn spacing</source>
        <translation>匝间距</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="63"/>
        <location filename="../gui/coil_dialog.py" line="92"/>
        <source>Single-layer air core, Wheeler&apos;s formula (about 0.1 % for the current sheet). Leads, wire thickness effects and self-capacitance are not included: trim by spreading or squeezing the turns.</source>
        <translation>单层空芯线圈，采用 Wheeler 公式（对电流片模型约 0.1% 精度）。未计入引线、导线粗细效应和自身电容：可通过拉开或压紧匝间距离进行微调。</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="108"/>
        <source>enter an inductance</source>
        <translation>请输入电感量</translation>
    </message>
    <message>
        <location filename="../gui/coil_dialog.py" line="116"/>
        <source>Turns: &lt;b&gt;{turns:.2f}&lt;/b&gt; &amp;nbsp;(&lt;b&gt;{whole}&lt;/b&gt; turns give {l_whole:.4g} nH)&lt;br&gt;Winding length: &lt;b&gt;{length:.2f} mm&lt;/b&gt; &amp;nbsp; pitch {pitch:.3f} mm&lt;br&gt;Coil diameter to wire centre: {diameter:.2f} mm&lt;br&gt;Wire in the winding: {wire:.0f} mm (plus leads)</source>
        <translation>匝数：&lt;b&gt;{turns:.2f}&lt;/b&gt; &amp;nbsp;（&lt;b&gt;{whole}&lt;/b&gt; 匝时电感为 {l_whole:.4g} nH）&lt;br&gt;绕线长度：&lt;b&gt;{length:.2f} mm&lt;/b&gt; &amp;nbsp; 匝间距 {pitch:.3f} mm&lt;br&gt;线圈至导线中心直径：{diameter:.2f} mm&lt;br&gt;绕组导线长度：{wire:.0f} mm（不含引线）</translation>
    </message>
</context>
<context>
    <name>Coupled</name>
    <message>
        <location filename="../synth/coupled.py" line="122"/>
        <source>resonator {what} outside the limit ({comparison} {limit:.4g})</source>
        <translation>谐振器 {what} 超出限值（{comparison} {limit:.4g}）</translation>
    </message>
    <message>
        <location filename="../synth/coupled.py" line="147"/>
        <source>negative loading capacitor: use a higher line impedance</source>
        <translation>加载电容为负：请提高传输线阻抗</translation>
    </message>
    <message>
        <location filename="../synth/coupled.py" line="153"/>
        <source>negative resonator capacitor: use a larger inductor</source>
        <translation>谐振器电容为负：请增大电感</translation>
    </message>
    <message>
        <location filename="../synth/coupled.py" line="159"/>
        <source>negative resonator inductor: use a smaller capacitor</source>
        <translation>谐振器电感为负：请减小电容</translation>
    </message>
    <message>
        <location filename="../synth/coupled.py" line="177"/>
        <source>resonator L outside the limit (&lt;= {limit:.4g})</source>
        <translation>谐振器 L 超出限值（&lt;= {limit:.4g}）</translation>
    </message>
    <message>
        <location filename="../synth/coupled.py" line="207"/>
        <source>negative resonator capacitor: use a smaller inductor</source>
        <translation>谐振器电容为负：请减小电感</translation>
    </message>
</context>
<context>
    <name>Design</name>
    <message>
        <location filename="../filters/design.py" line="257"/>
        <source>cannot read mask segment &apos;{part}&apos; (use start-stop:dB)</source>
        <translation>无法读取模板段“{part}”（格式应为 start-stop:dB）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="263"/>
        <source>enter at least one mask segment, e.g. 125-200:40</source>
        <translation>请至少输入一个模板段，例如 125-200:40</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="278"/>
        <source>enter a stopband mask, e.g. 125-200:40, 200-:70</source>
        <translation>请输入阻带模板，例如 125-200:40, 200-:70</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="291"/>
        <source>a mask segment may not span the passband</source>
        <translation>模板段不得跨越通带</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="294"/>
        <source>the mask reaches into the passband</source>
        <translation>模板进入了通带</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="317"/>
        <source>Elliptic filters need order 3 or more</source>
        <translation>椭圆滤波器至少需要 3 阶</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="323"/>
        <source>The stopband frequency must lie in the stopband</source>
        <translation>阻带频率必须位于阻带内</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="326"/>
        <source>unknown shape {shape}</source>
        <translation>未知的逼近方式：{shape}</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="335"/>
        <source>attenuation at cutoff is never reached</source>
        <translation>永远无法达到截止点处的衰减</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="369"/>
        <source>band edge not found</source>
        <translation>未找到频带边缘</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="401"/>
        <source>{shape} filters are limited to order {order}</source>
        <translation>{shape} 滤波器的阶数上限为 {order}</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="409"/>
        <source>Not realizable at order {order}: element values would turn negative or the numbers break down ({detail}). Lower the order, or relax the specification (e.g. a lower Amin).</source>
        <translation>无法在 {order} 阶实现：元件值会变为负值或数值计算失败（{detail}）。请降低阶数，或放宽技术规格（例如降低 Amin）。</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="425"/>
        <source>Singly terminated filters are plain ladders: shunt or series element first</source>
        <translation>单端接滤波器只能采用梯形结构：并联元件在前或串联元件在前</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="429"/>
        <source>order must be at least 1</source>
        <translation>阶数至少为 1</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="431"/>
        <source>frequency and impedance must be positive</source>
        <translation>频率和阻抗必须为正值</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="434"/>
        <source>bandwidth must be positive</source>
        <translation>带宽必须为正值</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="443"/>
        <source>Attenuation at cutoff below the ripple; using the ripple value</source>
        <translation>截止点处的衰减小于纹波值；已改用纹波值</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="459"/>
        <source>Coupled-resonator types are all-pole: choose another shape</source>
        <translation>耦合谐振器类型均为全极点响应：请选择其他逼近方式</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="479"/>
        <source>{shape} {ftype}, order {order}</source>
        <translation>{shape}{ftype}，阶数 {order}</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="482"/>
        <source>, {topology}</source>
        <translation>，{topology}</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="514"/>
        <source>No usable resonator value for this specification (try a narrower bandwidth or another topology)</source>
        <translation>该规格没有可用的谐振器取值（请尝试更窄的带宽或其他电路结构）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="523"/>
        <source>Resonator value limited to the usable range ({old:.4g} -&gt; {new:.4g})</source>
        <translation>谐振器取值已限制到可用范围（{old:.4g} -&gt; {new:.4g}）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="546"/>
        <source>Band edges not found for re-tuning; narrow-band approximation used</source>
        <translation>重新调谐时未找到频带边缘；已采用窄带近似结果</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="578"/>
        <source>Passband loss reaches {worst:.2f} dB (specified {aa:.2f} dB): the coupled-resonator formulas are stretched here; try a resonator value closer to the default or a narrower bandwidth</source>
        <translation>通带损耗达到 {worst:.2f} dB（规格为 {aa:.2f} dB）：此处已超出耦合谐振器公式的适用范围；请尝试更接近默认值的谐振器取值或更窄的带宽</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="584"/>
        <source>Coupled types are accurate below about 30 % bandwidth</source>
        <translation>耦合类电路在约 30 % 带宽以下才准确</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="588"/>
        <source>Symmetry preserving is an all-pole type: choose another shape</source>
        <translation>准对称类型为全极点响应：请选择其他逼近方式</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="597"/>
        <source>Bandwidth of {fraction:.0%}: the symmetric transform is meant for 10 % to 50 %</source>
        <translation>带宽为 {fraction:.0%}：准对称变换适用于 10 % 到 50 %</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="604"/>
        <source>The zig-zag elliptic bandpass needs an even order</source>
        <translation>锯齿形椭圆带通需要偶数阶</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="609"/>
        <source>No zig-zag realization found for this specification</source>
        <translation>未找到符合该规格的锯齿形实现</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="615"/>
        <source>Zig-zag output resistance is {resistance:.4g} Ω (impedance-transforming topology)</source>
        <translation>锯齿形的输出电阻为 {resistance:.4g} Ω（阻抗变换型电路）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="669"/>
        <source>The mask is missed by {amount:.2f} dB: raise the order or relax the mask</source>
        <translation>模板未满足，差距为 {amount:.2f} dB：请提高阶数或放宽模板</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="683"/>
        <source>Unrealistic element values ({names}{more}): reactance far from the impedance level</source>
        <translation>元件值不合理（{names}{more}）：电抗与阻抗电平相差过大</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="691"/>
        <source>{title} — {series} values</source>
        <translation>{title} — {series} 标准值</translation>
    </message>
</context>
<context>
    <name>DiplexerModel</name>
    <message>
        <location filename="../filters/diplexer.py" line="122"/>
        <source>elliptic channels need order 3 or more</source>
        <translation>椭圆通道至少需要 3 阶</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="136"/>
        <source>no channel realization with a series element at the common port</source>
        <translation>找不到公共端采用串联元件的通道实现</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="141"/>
        <source>{shape} {ftype}, order {order}, {frequency} MHz</source>
        <translation>{shape}{ftype}，阶数 {order}，{frequency} MHz</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="186"/>
        <source>the highpass cutoff must not lie below the lowpass cutoff</source>
        <translation>高通截止频率不得低于低通截止频率</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="203"/>
        <source>not needed: complementary pair, already exact</source>
        <translation>无需校正：互补对已精确匹配</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="210"/>
        <source>not useful here (would improve the match by {gain:.2f} dB)</source>
        <translation>此处无益（仅能将匹配改善 {gain:.2f} dB）</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="213"/>
        <source>improves the worst passband match by {gain:.1f} dB</source>
        <translation>将通带最差匹配改善 {gain:.1f} dB</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="233"/>
        <source>Diplexer</source>
        <translation>双工器</translation>
    </message>
    <message>
        <location filename="../filters/diplexer.py" line="236"/>
        <source>Port 1 = common, port 2 = lowpass output, port 3 = highpass output</source>
        <translation>端口 1 = 公共端，端口 2 = 低通输出，端口 3 = 高通输出</translation>
    </message>
</context>
<context>
    <name>DiplexerWindow</name>
    <message>
        <location filename="../gui/diplexer_window.py" line="72"/>
        <source>Passband ripple (dB)</source>
        <translation>通带纹波 (dB)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="78"/>
        <source>Stopband Amin (dB)</source>
        <translation>阻带最小衰减 (dB)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="80"/>
        <source>3 dB frequency (MHz)</source>
        <translation>3 dB 频率 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="81"/>
        <source>Approximation</source>
        <translation>逼近方式</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="82"/>
        <source>Order</source>
        <translation>阶数</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="124"/>
        <source>VektorFIL — Diplexer</source>
        <translation>VektorFIL — 双工器</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="135"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="176"/>
        <source>Common crossover (both channels 3 dB down there)</source>
        <translation>公共分频点（两通道均在该频率处下降 3 dB）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="178"/>
        <source>Impedance R0 (Ω)</source>
        <translation>阻抗 R0 (Ω)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="179"/>
        <source>Crossover frequency (MHz)</source>
        <translation>分频频率 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="182"/>
        <source>Lowpass channel (port 2)</source>
        <translation>低通通道（端口 2）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="183"/>
        <source>Highpass channel (port 3)</source>
        <translation>高通通道（端口 3）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="191"/>
        <source>Export S3P…</source>
        <translation>导出 S3P…</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="192"/>
        <source>3-port Touchstone file (dB/angle): 1 = common, 2 = lowpass, 3 = highpass</source>
        <translation>3 端口 Touchstone 文件（dB/角度）：1 = 公共端，2 = 低通，3 = 高通</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="210"/>
        <source>Lowpass channel: common port (1) → port 2</source>
        <translation>低通通道：公共端 (1) → 端口 2</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="211"/>
        <source>Highpass channel: common port (1) → port 3</source>
        <translation>高通通道：公共端 (1) → 端口 3</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="224"/>
        <source>Frequency</source>
        <translation>频率</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="231"/>
        <source>S21 common → lowpass</source>
        <translation>S21 公共端 → 低通</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="232"/>
        <source>S31 common → highpass</source>
        <translation>S31 公共端 → 高通</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="233"/>
        <source>S11 common port</source>
        <translation>S11 公共端</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="234"/>
        <source>S22 lowpass port</source>
        <translation>S22 低通端口</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="235"/>
        <source>S33 highpass port</source>
        <translation>S33 高通端口</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="236"/>
        <source>S32 isolation</source>
        <translation>S32 隔离度</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="241"/>
        <source>Response</source>
        <translation>响应</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="263"/>
        <source>enter the crossover / 3 dB frequencies</source>
        <translation>请输入分频频率 / 3 dB 频率</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="300"/>
        <source>Input: {error}</source>
        <translation>输入：{error}</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="306"/>
        <source>Computing…</source>
        <translation>正在计算…</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="312"/>
        <source>Cannot design: {error}</source>
        <translation>无法设计：{error}</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="334"/>
        <source>&lt;b&gt;exact&lt;/b&gt; constant-resistance pair (complementary Butterworth)</source>
        <translation>&lt;b&gt;精确&lt;/b&gt;恒阻对（互补巴特沃斯）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="335"/>
        <source>approximately constant-resistance pair</source>
        <translation>近似恒阻对</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="337"/>
        <source>Worst common-port return loss in the passbands: &lt;b&gt;{value:.1f} dB&lt;/b&gt;</source>
        <translation>通带内公共端口最差回波损耗：&lt;b&gt;{value:.1f} dB&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="339"/>
        <source>Crossover: &lt;b&gt;{crossover}&lt;/b&gt;; isolation there {isolation:.1f} dB</source>
        <translation>分频点：&lt;b&gt;{crossover}&lt;/b&gt;；该处隔离度 {isolation:.1f} dB</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="342"/>
        <source>Common-port ends: series L (lowpass) and series C (highpass)</source>
        <translation>公共端口端接方式：串联 L（低通）和串联 C（高通）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="346"/>
        <source>{name} notches: {zeros} (Amin {amin:.1f} dB)</source>
        <translation>{name} 陷波点：{zeros}（Amin {amin:.1f} dB）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="349"/>
        <source>Diplexer designed</source>
        <translation>双工器设计完成</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="356"/>
        <source>Export S3P (Touchstone)</source>
        <translation>导出 S3P（Touchstone）</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="357"/>
        <source>Touchstone (*.s3p)</source>
        <translation>Touchstone 文件 (*.s3p)</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="362"/>
        <source>VektorFIL diplexer</source>
        <translation>VektorFIL 双工器</translation>
    </message>
    <message>
        <location filename="../gui/diplexer_window.py" line="363"/>
        <source>Saved {path}</source>
        <translation>已保存 {path}</translation>
    </message>
</context>
<context>
    <name>FilterTerms</name>
    <message>
        <location filename="../filters/design.py" line="80"/>
        <source>Butterworth</source>
        <translation>巴特沃斯</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="81"/>
        <source>Chebyshev</source>
        <translation>切比雪夫</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="82"/>
        <source>Bessel</source>
        <translation>贝塞尔</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="83"/>
        <source>Elliptic</source>
        <translation>椭圆</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="90"/>
        <source>Lowpass</source>
        <translation>低通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="91"/>
        <source>Highpass</source>
        <translation>高通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="92"/>
        <source>Bandpass</source>
        <translation>带通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="93"/>
        <source>Bandstop</source>
        <translation>带阻</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="103"/>
        <source>{shape}, singly terminated</source>
        <translation>{shape}（单端接）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="110"/>
        <source>Shunt element first</source>
        <translation>并联元件在前</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="111"/>
        <source>Series element first</source>
        <translation>串联元件在前</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="113"/>
        <source>Shunt resonators, capacitive coupling</source>
        <translation>并联谐振器，电容耦合</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="115"/>
        <source>Shunt resonators, inductive coupling</source>
        <translation>并联谐振器，电感耦合</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="117"/>
        <source>Series resonators, shunt-C coupling</source>
        <translation>串联谐振器，并联 C 耦合</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="118"/>
        <source>Tubular</source>
        <translation>管形</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="119"/>
        <source>Tumbular</source>
        <translation>翻转管形</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="121"/>
        <source>Coaxial resonators, capacitive coupling</source>
        <translation>同轴谐振器，电容耦合</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="123"/>
        <source>Zig-zag, fewest inductors (Saal–Ulbrich)</source>
        <translation>锯齿形，电感最少（Saal–Ulbrich）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="125"/>
        <source>Quasi-symmetric (Carassa)</source>
        <translation>准对称（Carassa）</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="138"/>
        <source>lowpass</source>
        <translation>低通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="139"/>
        <source>highpass</source>
        <translation>高通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="140"/>
        <source>bandpass</source>
        <translation>带通</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="141"/>
        <source>bandstop</source>
        <translation>带阻</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="148"/>
        <source>Ideal</source>
        <translation>理想</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="149"/>
        <source>5% (E24)</source>
        <translation>5% (E24)</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="150"/>
        <source>2% (E48)</source>
        <translation>2% (E48)</translation>
    </message>
    <message>
        <location filename="../filters/design.py" line="151"/>
        <source>1% (E96)</source>
        <translation>1% (E96)</translation>
    </message>
</context>
<context>
    <name>FilterWindow</name>
    <message>
        <location filename="../gui/filter_window.py" line="64"/>
        <source>cannot read &apos;{text}&apos;</source>
        <translation>无法读取“{text}”</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1473"/>
        <source>output open (singly terminated)</source>
        <translation>输出开路（单端接）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1476"/>
        <source>output shorted (singly terminated)</source>
        <translation>输出短路（单端接）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1507"/>
        <source>Internal error ({type}: {value}) — details in vektorfil.log (Help → Show log folder)</source>
        <translation>内部错误（{type}：{value}）— 详情见 vektorfil.log（帮助 → 显示日志文件夹）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="307"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="371"/>
        <location filename="../gui/filter_window.py" line="634"/>
        <source>Response</source>
        <translation>响应</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="384"/>
        <source>Approximation</source>
        <translation>逼近方式</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="391"/>
        <source>Singly terminated (far end open or shorted)</source>
        <translation>单端接（远端开路或短路）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="393"/>
        <source>The building block of diplexers and multiplexers: the source resistance on one side only.</source>
        <translation>双工器和多路复用器的基本单元：仅在一侧存在源电阻。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="396"/>
        <source>Type C: equal terminations</source>
        <translation>C 型：等端接</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="397"/>
        <source>Type B: unequal terminations</source>
        <translation>B 型：不等端接</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="398"/>
        <source>Even order</source>
        <translation>偶数阶</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="403"/>
        <source>Circuit</source>
        <translation>电路</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="412"/>
        <source>Specification</source>
        <translation>技术规格</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="416"/>
        <location filename="../gui/filter_window.py" line="838"/>
        <source>Cutoff frequency (MHz)</source>
        <translation>截止频率 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="418"/>
        <source>Bandwidth (MHz)</source>
        <translation>带宽 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="421"/>
        <source>auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="422"/>
        <location filename="../gui/filter_window.py" line="856"/>
        <source>Resonator L (nH)</source>
        <translation>谐振器 L (nH)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="433"/>
        <source>for</source>
        <translation>目标</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="435"/>
        <source>dB at</source>
        <translation>dB，频率</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="437"/>
        <source>MHz</source>
        <translation>MHz</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="448"/>
        <source>default</source>
        <translation>默认</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="450"/>
        <source>Minimum attenuation</source>
        <translation>最小衰减</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="451"/>
        <source>Stopband frequency</source>
        <translation>阻带频率</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="452"/>
        <source>Stepped mask</source>
        <translation>阶梯模板</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="462"/>
        <source>Segments start-stop:attenuation in MHz and dB, separated by commas; an empty stop means &apos;and above&apos; (e.g. 125-200:40, 200-:60). The notches are placed so that every step has the same margin.</source>
        <translation>各段格式为 起始-终止:衰减，频率单位 MHz、衰减单位 dB，段间用逗号分隔；终止留空表示“及以上”（例如 125-200:40, 200-:60）。陷波位置会使每一段具有相同裕量。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="465"/>
        <source>Mask (MHz:dB)</source>
        <translation>模板 (MHz:dB)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="466"/>
        <source>Stopband Amin (dB)</source>
        <translation>阻带最小衰减 (dB)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="467"/>
        <location filename="../gui/filter_window.py" line="875"/>
        <source>Stopband Fs (MHz)</source>
        <translation>阻带频率 Fs (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="468"/>
        <source>Stopband set by</source>
        <translation>阻带设定方式</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="469"/>
        <source>Passband ripple (dB)</source>
        <translation>通带纹波 (dB)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="470"/>
        <source>Edge attenuation (dB)</source>
        <translation>边缘衰减 (dB)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="471"/>
        <source>Impedance R (Ω)</source>
        <translation>阻抗 R (Ω)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="474"/>
        <source>Order</source>
        <translation>阶数</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="475"/>
        <source>Order needed</source>
        <translation>所需阶数</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="491"/>
        <source>Line length at f0</source>
        <translation>f0 处的线长</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="493"/>
        <source>Exact band edges (re-tune coupled filter)</source>
        <translation>精确频带边缘（重新调谐耦合滤波器）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="496"/>
        <source>Off: plain narrow-band formulas -- the edges then move when you change the resonator value.</source>
        <translation>关闭：使用原始窄带公式——此时改变谐振器取值会使频带边缘移动。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="500"/>
        <location filename="../gui/filter_window.py" line="848"/>
        <source>End coils (extend the resonator range)</source>
        <translation>端部线圈（扩展谐振器范围）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="502"/>
        <source>Adds a series element at each port once the resonator value goes past the point where the end capacitor to ground vanishes; below that point nothing changes.</source>
        <translation>当谐振器取值超过端部对地电容消失的临界点后，在每个端口加入一个串联元件；低于该临界点时保持不变。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="508"/>
        <source>Components</source>
        <translation>元件</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="512"/>
        <source>Re-tune others while snapping</source>
        <translation>取标准值时重新调谐其余元件</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="516"/>
        <location filename="../gui/filter_window.py" line="517"/>
        <location filename="../gui/filter_window.py" line="1420"/>
        <location filename="../gui/filter_window.py" line="1421"/>
        <source>lossless</source>
        <translation>无耗</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="518"/>
        <source>Values</source>
        <translation>取值</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="520"/>
        <source>Inductor Q</source>
        <translation>电感 Q</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="521"/>
        <source>Capacitor Q</source>
        <translation>电容 Q</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="589"/>
        <source>Group delay (ns)</source>
        <translation>群时延 (ns)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="592"/>
        <source>Frequency</source>
        <translation>频率</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="598"/>
        <source>S21 ideal</source>
        <translation>S21 理想</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="601"/>
        <location filename="../gui/filter_window.py" line="635"/>
        <source>Group delay</source>
        <translation>群时延</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="628"/>
        <source>Step / impulse</source>
        <translation>阶跃 / 冲激</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="628"/>
        <source>Time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="629"/>
        <source>Step response</source>
        <translation>阶跃响应</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="630"/>
        <source>Impulse response (peak = 1)</source>
        <translation>冲激响应（峰值 = 1）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="636"/>
        <source>Smith chart</source>
        <translation>史密斯圆图</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="637"/>
        <source>Time domain</source>
        <translation>时域</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="638"/>
        <source>Monte Carlo</source>
        <translation>蒙特卡洛</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="639"/>
        <source>Element values</source>
        <translation>元件值</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="659"/>
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="659"/>
        <source>&amp;View</source>
        <translation>视图(&amp;V)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="659"/>
        <source>&amp;Tools</source>
        <translation>工具(&amp;T)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="660"/>
        <source>&amp;Help</source>
        <translation>帮助(&amp;H)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="661"/>
        <source>Open design…</source>
        <translation>打开设计…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="661"/>
        <location filename="../gui/filter_window.py" line="1310"/>
        <location filename="../gui/filter_window.py" line="1319"/>
        <source>Save design</source>
        <translation>保存设计</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="662"/>
        <source>Save design as…</source>
        <translation>设计另存为…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="662"/>
        <source>Export report (PDF)…</source>
        <translation>导出报告 (PDF)…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="663"/>
        <source>Save picture (PNG)…</source>
        <translation>保存图片 (PNG)…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="663"/>
        <source>Export S2P (Touchstone)…</source>
        <translation>导出 S2P (Touchstone)…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="664"/>
        <source>Export SPICE netlist…</source>
        <translation>导出 SPICE 网表…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="664"/>
        <source>Copy element values</source>
        <translation>复制元件值</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="665"/>
        <source>Quit</source>
        <translation>退出</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="665"/>
        <source>Plot range…</source>
        <translation>绘图范围…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="666"/>
        <source>Clear markers</source>
        <translation>清除标记</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="666"/>
        <source>Diplexer…</source>
        <translation>双工器…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="667"/>
        <source>Air-core coil…</source>
        <translation>空芯线圈…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="667"/>
        <location filename="../gui/filter_window.py" line="747"/>
        <source>User guide</source>
        <translation>用户指南</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="668"/>
        <source>VektorFIL on GitHub</source>
        <translation>GitHub 上的 VektorFIL</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="668"/>
        <source>Show log folder</source>
        <translation>显示日志文件夹</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="669"/>
        <source>Licenses…</source>
        <translation>许可证…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="669"/>
        <source>About VektorFIL…</source>
        <translation>关于 VektorFIL…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="748"/>
        <source>The user guide was not found next to the program.</source>
        <translation>在程序所在目录中未找到用户指南。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="753"/>
        <source>About VektorFIL</source>
        <translation>关于 VektorFIL</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="755"/>
        <source>&lt;h3&gt;VektorFIL {version}&lt;/h3&gt;&lt;p&gt;Interactive L-C filter and diplexer synthesis.&lt;/p&gt;&lt;p&gt;by &lt;b&gt;Pieter Ibelings&lt;/b&gt;&lt;br&gt;Copyright © 2026 Pieter Ibelings&lt;/p&gt;&lt;p&gt;Created from scratch with the help of Claude (Anthropic), written from published filter-synthesis theory. It contains no code or data from any other program.&lt;/p&gt;&lt;p&gt;This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes with &lt;b&gt;absolutely no warranty&lt;/b&gt;.&lt;/p&gt;&lt;p&gt;&lt;a href=&apos;{url}&apos;&gt;{url}&lt;/a&gt;&lt;/p&gt;&lt;p&gt;Built with Python, Qt for Python (PySide6, LGPLv3), numpy, scipy, mpmath and pyqtgraph — see Help → Licenses.&lt;/p&gt;</source>
        <translation>&lt;h3&gt;VektorFIL {version}&lt;/h3&gt;&lt;p&gt;交互式 L-C 滤波器和双工器综合工具。&lt;/p&gt;&lt;p&gt;作者：&lt;b&gt;Pieter Ibelings&lt;/b&gt;&lt;br&gt;版权所有 © 2026 Pieter Ibelings&lt;/p&gt;&lt;p&gt;在 Claude（Anthropic）的协助下从零编写，基于公开发表的滤波器综合理论。本程序不包含来自任何其他程序的代码或数据。&lt;/p&gt;&lt;p&gt;本程序是自由软件：你可以依据自由软件基金会发布的 GNU 通用公共许可证（第 3 版或你选择的任何更新版本）的条款重新分发和/或修改它。本程序&lt;b&gt;不提供任何担保&lt;/b&gt;。&lt;/p&gt;&lt;p&gt;&lt;a href=&apos;{url}&apos;&gt;{url}&lt;/a&gt;&lt;/p&gt;&lt;p&gt;使用 Python、Qt for Python（PySide6，LGPLv3）、numpy、scipy、mpmath 和 pyqtgraph 构建 — 见“帮助 → 许可证”。&lt;/p&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="776"/>
        <source>Licenses</source>
        <translation>许可证</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="781"/>
        <source>Licence files not found.</source>
        <translation>未找到许可证文件。</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="838"/>
        <source>Center frequency (MHz)</source>
        <translation>中心频率 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="847"/>
        <source>End capacitors (extend the resonator range)</source>
        <translation>端部电容（扩展谐振器范围）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="852"/>
        <source>Resonator C (pF)</source>
        <translation>谐振器 C (pF)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="854"/>
        <source>Resonator line Z0 (Ω)</source>
        <translation>谐振器线 Z0 (Ω)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="873"/>
        <source>Stopband Fs (MHz) (upper)</source>
        <translation>阻带频率 Fs (MHz)（上侧）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="874"/>
        <source>Stopband Fs (MHz) (lower)</source>
        <translation>阻带频率 Fs (MHz)（下侧）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="884"/>
        <source>3.0103 (default)</source>
        <translation>3.0103（默认）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="885"/>
        <source>= ripple (default)</source>
        <translation>= 纹波（默认）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="933"/>
        <source>enter an attenuation and a frequency</source>
        <translation>请输入衰减和频率</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="940"/>
        <source>above the cutoff</source>
        <translation>截止频率以上</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="941"/>
        <source>below the cutoff</source>
        <translation>截止频率以下</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="942"/>
        <source>outside the band</source>
        <translation>频带以外</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="943"/>
        <source>inside the stopband</source>
        <translation>阻带以内</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="945"/>
        <source>choose a frequency {side}</source>
        <translation>请选择{side}的频率</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="961"/>
        <source>enter cutoff frequency and impedance</source>
        <translation>请输入截止频率和阻抗</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="963"/>
        <source>Input: {error}</source>
        <translation>输入：{error}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="969"/>
        <source>Matching standard values…</source>
        <translation>正在匹配标准值…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="970"/>
        <source>Computing…</source>
        <translation>正在计算…</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="978"/>
        <source>Cannot design: {error}</source>
        <translation>无法设计：{error}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="991"/>
        <source>Ideal (unrounded) values:</source>
        <translation>理想（未取整）值：</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="999"/>
        <source>Output: &lt;b&gt;open&lt;/b&gt; (singly terminated; S21 = voltage transfer into the open end)</source>
        <translation>输出：&lt;b&gt;开路&lt;/b&gt;（单端接；S21 = 至开路端的电压传输）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1001"/>
        <source>Output: &lt;b&gt;short&lt;/b&gt; (singly terminated; S21 = current into the short)</source>
        <translation>输出：&lt;b&gt;短路&lt;/b&gt;（单端接；S21 = 流入短路端的电流）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1003"/>
        <source>Output R: &lt;b&gt;{resistance:.6g} Ω&lt;/b&gt;</source>
        <translation>输出电阻：&lt;b&gt;{resistance:.6g} Ω&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1005"/>
        <source>Band edges ({aa_db:.4g} dB): &lt;b&gt;{edges}&lt;/b&gt;</source>
        <translation>频带边缘（{aa_db:.4g} dB）：&lt;b&gt;{edges}&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1009"/>
        <source>&lt;span style=&apos;color:#c0392b&apos;&gt;Actual edges: &lt;b&gt;{edges}&lt;/b&gt;&lt;/span&gt;</source>
        <translation>&lt;span style=&apos;color:#c0392b&apos;&gt;实际边缘：&lt;b&gt;{edges}&lt;/b&gt;&lt;/span&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1013"/>
        <source>Skirts: &lt;b&gt;{a_lo:.1f} dB&lt;/b&gt; at {f_lo}, &lt;b&gt;{a_hi:.1f} dB&lt;/b&gt; at {f_hi}</source>
        <translation>裙边：{f_lo} 处 &lt;b&gt;{a_lo:.1f} dB&lt;/b&gt;，{f_hi} 处 &lt;b&gt;{a_hi:.1f} dB&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1017"/>
        <source>3 dB frequencies: &lt;b&gt;{values}&lt;/b&gt;</source>
        <translation>3 dB 频率：&lt;b&gt;{values}&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1019"/>
        <source>3 dB frequency: &lt;b&gt;{value}&lt;/b&gt;</source>
        <translation>3 dB 频率：&lt;b&gt;{value}&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1021"/>
        <source>Stopband: Amin &lt;b&gt;{amin:.3f} dB&lt;/b&gt; at &lt;b&gt;{frequency}&lt;/b&gt;</source>
        <translation>阻带：Amin 为 &lt;b&gt;{amin:.3f} dB&lt;/b&gt;，位于 &lt;b&gt;{frequency}&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1029"/>
        <source>Resonator L</source>
        <translation>谐振器 L</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1031"/>
        <source>Resonator C</source>
        <translation>谐振器 C</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1033"/>
        <source>Line Z0</source>
        <translation>线 Z0</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1035"/>
        <source>{what}: &lt;b&gt;{value}&lt;/b&gt; (usable {low} … {high})</source>
        <translation>{what}：&lt;b&gt;{value}&lt;/b&gt;（可用范围 {low} … {high}）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1040"/>
        <source>Mask margin: &lt;b&gt;{margin:+.2f} dB&lt;/b&gt;</source>
        <translation>模板裕量：&lt;b&gt;{margin:+.2f} dB&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1042"/>
        <source>Transmission zeros: {zeros}</source>
        <translation>传输零点：{zeros}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1046"/>
        <source>Standard values {series} ({method}): passband within &lt;b&gt;{pass_dev:.3f} dB&lt;/b&gt; of ideal</source>
        <translation>标准值 {series}（{method}）：通带与理想的偏差在 &lt;b&gt;{pass_dev:.3f} dB&lt;/b&gt; 以内</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1050"/>
        <source>, stopband short by &lt;b&gt;{stop_short:.2f} dB&lt;/b&gt;</source>
        <translation>，阻带衰减少 &lt;b&gt;{stop_short:.2f} dB&lt;/b&gt;</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1055"/>
        <source>{title} — designed in {seconds:.0f} ms</source>
        <translation>{title} — 设计耗时 {seconds:.0f} ms</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1120"/>
        <source>Delay</source>
        <translation>时延</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1127"/>
        <source>ideal {value:.3f} dB</source>
        <translation>理想 {value:.3f} dB</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1278"/>
        <source>{name} — VektorFIL</source>
        <translation>{name} — VektorFIL</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1279"/>
        <source>VektorFIL — L-C filter synthesis</source>
        <translation>VektorFIL — L-C 滤波器综合</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1283"/>
        <location filename="../gui/filter_window.py" line="1292"/>
        <source>Open design</source>
        <translation>打开设计</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1283"/>
        <location filename="../gui/filter_window.py" line="1310"/>
        <source>VektorFIL design (*.vfil)</source>
        <translation>VektorFIL 设计文件 (*.vfil)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1293"/>
        <source>Cannot read {path}:
{error}</source>
        <translation>无法读取 {path}：
{error}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1321"/>
        <location filename="../gui/filter_window.py" line="1355"/>
        <location filename="../gui/filter_window.py" line="1363"/>
        <location filename="../gui/filter_window.py" line="1437"/>
        <source>Saved {path}</source>
        <translation>已保存 {path}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1349"/>
        <source>Export report</source>
        <translation>导出报告</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1350"/>
        <source>PDF (*.pdf)</source>
        <translation>PDF 文件 (*.pdf)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1359"/>
        <source>Save picture</source>
        <translation>保存图片</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1360"/>
        <source>PNG (*.png)</source>
        <translation>PNG 图片 (*.png)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1396"/>
        <source>the plot range needs 0 &lt;= Start &lt; Stop (View -&gt; Plot range)</source>
        <translation>绘图范围需满足 0 &lt;= 起点 &lt; 终点（视图 -&gt; 绘图范围）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1398"/>
        <location filename="../gui/filter_window.py" line="1400"/>
        <source>Export S2P</source>
        <translation>导出 S2P</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1400"/>
        <source>Reference impedance (Ω)</source>
        <translation>参考阻抗 (Ω)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1410"/>
        <source>Export S2P (Touchstone)</source>
        <translation>导出 S2P (Touchstone)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1411"/>
        <source>Touchstone (*.s2p)</source>
        <translation>Touchstone 文件 (*.s2p)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1415"/>
        <source>Filter terminations: {r_source:.6g} / {r_load:.6g} ohm; S-parameters referenced to {z0:g} ohm at both ports</source>
        <translation>滤波器端接：{r_source:.6g} / {r_load:.6g} Ω；S 参数在两端均以 {z0:g} Ω 为参考</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1419"/>
        <source>Component Q: L {q_l}, C {q_c}</source>
        <translation>元件 Q：L {q_l}，C {q_c}</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1424"/>
        <source>Saved {path} ({points} points, {start} to {stop})</source>
        <translation>已保存 {path}（{points} 个点，{start} 至 {stop}）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1431"/>
        <source>Export SPICE netlist</source>
        <translation>导出 SPICE 网表</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="1432"/>
        <source>SPICE (*.cir *.sp)</source>
        <translation>SPICE 文件 (*.cir *.sp)</translation>
    </message>
</context>
<context>
    <name>LanguageMenu</name>
    <message>
        <location filename="../i18n.py" line="413"/>
        <source>&amp;Language</source>
        <extracomment>Catalogues loaded for a language, in order. ``vektorfil`` is the application&apos;s own interface; ``pyqtgraph`` covers the Qt widgets (plot context menus, export dialog) that pyqtgraph supplies and translates through QCoreApplication.translate.</extracomment>
        <translation>语言(&amp;L)</translation>
    </message>
    <message>
        <location filename="../i18n.py" line="419"/>
        <source>Follow system</source>
        <translation>跟随系统</translation>
    </message>
    <message>
        <location filename="../i18n.py" line="420"/>
        <source>Use the language of the operating system</source>
        <translation>使用操作系统的语言</translation>
    </message>
    <message>
        <location filename="../i18n.py" line="423"/>
        <source>Switch the interface language</source>
        <translation>切换界面语言</translation>
    </message>
</context>
<context>
    <name>MonteCarloTab</name>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="78"/>
        <source>Uniform</source>
        <translation>均匀分布</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="79"/>
        <source>Gaussian (tolerance = 3σ)</source>
        <translation>高斯分布（容差 = 3σ）</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="80"/>
        <source>Run</source>
        <translation>运行</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="82"/>
        <source>Runs</source>
        <translation>运行次数</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="82"/>
        <source>  L ±</source>
        <translation>  L ±</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="83"/>
        <source>  C ±</source>
        <translation>  C ±</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="87"/>
        <location filename="../gui/montecarlo_tab.py" line="114"/>
        <source>Set the tolerances and press Run.</source>
        <translation>设置容差后点击“运行”。</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="91"/>
        <source>S21 nominal</source>
        <translation>S21 标称</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="92"/>
        <source>S11 nominal</source>
        <translation>S11 标称</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="143"/>
        <source>Running {runs} variations…</source>
        <translation>正在运行 {runs} 次容差变化…</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="169"/>
        <source>{runs} runs, L ±{tol_l:g} %, C ±{tol_c:g} % ({distribution}).</source>
        <translation>共 {runs} 次，L ±{tol_l:g} %，C ±{tol_c:g} %（{distribution}）。</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="171"/>
        <source>gaussian</source>
        <translation>高斯分布</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="171"/>
        <source>uniform</source>
        <translation>均匀分布</translation>
    </message>
    <message>
        <location filename="../gui/montecarlo_tab.py" line="174"/>
        <source>In the passband: worst S21 &lt;b&gt;{s21_worst:.2f} dB&lt;/b&gt; (nominal {s21_nom:.2f}), worst S11 &lt;b&gt;{s11_worst:.1f} dB&lt;/b&gt; (nominal {s11_nom:.1f}).</source>
        <translation>通带内：最差 S21 &lt;b&gt;{s21_worst:.2f} dB&lt;/b&gt;（标称 {s21_nom:.2f}），最差 S11 &lt;b&gt;{s11_worst:.1f} dB&lt;/b&gt;（标称 {s11_nom:.1f}）。</translation>
    </message>
</context>
<context>
    <name>Network</name>
    <message>
        <location filename="../synth/network.py" line="199"/>
        <source>parallel resonator</source>
        <translation>并联谐振器</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="200"/>
        <source>series resonator</source>
        <translation>串联谐振器</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="202"/>
        <location filename="../synth/network.py" line="222"/>
        <source>shunt</source>
        <translation>并联</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="203"/>
        <source>ohm</source>
        <translation>Ω</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="204"/>
        <source>Source</source>
        <translation>源</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="208"/>
        <source>{name:&lt;6s}  Z0={z0:.5g} ohm, {theta:.4g} deg at {frequency}   {position}   (shorted line, loaded by {load})</source>
        <translation>{name:&lt;6s}  Z0={z0:.5g} Ω，{theta:.4g}° @ {frequency}   {position}   （短路线，由 {load} 加载）</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="212"/>
        <source>{name:&lt;6s}  {value:&gt;12s}   {position}   (loading capacitor of {line})</source>
        <translation>{name:&lt;6s}  {value:&gt;12s}   {position}   （{line} 的加载电容）</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="218"/>
        <source>{kind} {inductor}+{capacitor}, f0 = {frequency}</source>
        <translation>{kind} {inductor}+{capacitor}，f0 = {frequency}</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="221"/>
        <source>series</source>
        <translation>串联</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="230"/>
        <source>open</source>
        <translation>开路</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="232"/>
        <source>short</source>
        <translation>短路</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="233"/>
        <source>Load    {state} (singly terminated)</source>
        <translation>负载    {state}（单端接）</translation>
    </message>
    <message>
        <location filename="../synth/network.py" line="236"/>
        <source>Load    {resistance:.6g} ohm</source>
        <translation>负载    {resistance:.6g} Ω</translation>
    </message>
</context>
<context>
    <name>Placer</name>
    <message>
        <location filename="../synth/placer.py" line="366"/>
        <source>a stopband mask is required</source>
        <translation>需要提供阻带模板</translation>
    </message>
    <message>
        <location filename="../synth/placer.py" line="408"/>
        <source>order incompatible with n_inf / fixed zeros</source>
        <translation>阶数与 n_inf / 固定零点不兼容</translation>
    </message>
    <message>
        <location filename="../synth/placer.py" line="416"/>
        <source>mask not met up to max_order</source>
        <translation>在 max_order 以内无法满足模板</translation>
    </message>
</context>
<context>
    <name>Plot</name>
    <message>
        <location filename="../gui/plotstyle.py" line="19"/>
        <source>Frequency</source>
        <translation>频率</translation>
    </message>
</context>
<context>
    <name>PlotRangeDialog</name>
    <message>
        <location filename="../gui/filter_window.py" line="236"/>
        <source>Plot range</source>
        <translation>绘图范围</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="238"/>
        <source>Automatic (follows the design)</source>
        <translation>自动（跟随设计）</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="245"/>
        <source>Start (MHz)</source>
        <translation>起点 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="246"/>
        <source>Stop (MHz)</source>
        <translation>终点 (MHz)</translation>
    </message>
    <message>
        <location filename="../gui/filter_window.py" line="247"/>
        <source>Points</source>
        <translation>点数</translation>
    </message>
</context>
<context>
    <name>Project</name>
    <message>
        <location filename="../filters/project.py" line="54"/>
        <source>not a VektorFIL design file</source>
        <translation>不是 VektorFIL 设计文件</translation>
    </message>
</context>
<context>
    <name>SchematicView</name>
    <message>
        <location filename="../gui/schematic.py" line="147"/>
        <source>open</source>
        <translation>开路</translation>
    </message>
    <message>
        <location filename="../gui/schematic.py" line="149"/>
        <source>short</source>
        <translation>短路</translation>
    </message>
    <message>
        <location filename="../gui/schematic.py" line="249"/>
        <source>No design</source>
        <translation>尚无设计</translation>
    </message>
</context>
<context>
    <name>StandardValues</name>
    <message>
        <location filename="../filters/stdvalues.py" line="135"/>
        <source>nearest value</source>
        <translation>就近取值</translation>
    </message>
    <message>
        <location filename="../filters/stdvalues.py" line="188"/>
        <source>snap and re-tune</source>
        <translation>吸附并重新调谐</translation>
    </message>
</context>
<context>
    <name>Symmetric</name>
    <message>
        <location filename="../synth/symmetric.py" line="96"/>
        <source>bandwidth too wide for the symmetric topology</source>
        <translation>带宽过宽，不适合准对称拓扑</translation>
    </message>
    <message>
        <location filename="../synth/symmetric.py" line="145"/>
        <source>the symmetric refinement produced a negative element</source>
        <translation>准对称优化产生了负值元件</translation>
    </message>
</context>
</TS>
