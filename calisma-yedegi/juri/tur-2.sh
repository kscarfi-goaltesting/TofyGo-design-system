S=/tmp/claude-0/s/845220281294/scratchpad; D=$S/juri/duzelen
cd $S/juri
for p in web native; do
  node kare-dizi.mjs $p tag-input--filled "Remove|Delete" $D/etiket-$p.png 390 500 0,60,140,240,500 || echo "etiket $p olmadı"
  node kare-dizi.mjs $p file-upload--with-files "Remove" $D/dosya-$p.png 390 700 0,60,140,240,500 || echo "dosya $p olmadı"
  node kare-dizi.mjs $p form--default "Save the class" $D/form-$p.png 390 844 0,100,200,300,600 || echo "form $p olmadı"
done
