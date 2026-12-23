/* Questions écartées car le fait demandé n'est ni dans le syllabus, ni dans les diaporamas, ni dans les annales du cours
   (demande de Sonia, 23/12/2026 : « les questions de l'app doivent se baser sur le cours du prof »).
   Rien n'est supprimé des fichiers : retirer un identifiant de cette liste suffit à remettre la question.
   Les annales ne sont jamais écartées. Une question « cas » garde ses autres affirmations s'il en reste au moins trois. */
(function () {
  const VF = `
  xvt1022 xvt1024 xvt1025 xvt1026 xvt1030 xvt1032 xvt1038 xvt1047 xvt1057 xvt1070 xvt1074 xvt2016 xvt2018 xvt2021 xvt2032 xvt2036
  xvt2043 xvt2055 xvt2067 xvt2069 rt40 ivt3022 ivt1028 ivt1037 ict010 ivt1045 ivt1048 ivt1049 xvt1027 ivt1053 ivt1054 xvt1035 ivt1084
  ivt1088 ivt1089 ivt2019 ivt2020 ivt2023 ivt2025 ivt2026 xvt2020 ict067 ivt2030 ivt2047 ivt2059 ivt2061 ivt2070 ivt2089 ivt3028 ivt3055 ivt3054
  ivt3056 ivt3062 ivt3070 ivt3083 ict012 ict015 ict018 ict019 ict022 ict036 ict043 ict053 ict083 ict084 ict096 ict103 ict107 ict114
  ict126 ict130 ict131 xvt1046 xvt1053 xvt2037 xvt2048 xvt2052
  ag027 xva1035 nxa018 xva2017 xva2021 nxa036 xva2019 xva2032 nxa038 xva2034 xva2035 xva2040 xva2090 nfa006 xva1005 iva3019 ica022
  nxa012 nfa042 iva2015 iva2016 iva2033 iva2039 ica048 iva2053 iva2054 iva2061 iva2062 iva2073 iva2076 iva3049 ica154 iva3053 iva3058
  ica103 ica105 ica114 ica119 xva2018 xva2020 xva2033 xva2041 ra35 xva1047
  xvu1015 xvu1056 nxp011 xvu1073 xvu1093 xvu1095 xvu1099 xvu2003 xvu2004 nxp020 nfu004 xvu2009 xvu2017 xvu2035 xvu2036 nxp027 xvu2046
  nfu035 xvu2037 nxp002 xvu2051 nxp034 nxp033 xvu2079 xvu2092 xvu2090 nxp045 xvu2105 nxp016 nxp025 nfu033 xvu2023 nfu038 xvu2049
  xvu1011 isp120 nfu026 xvu1069 xvu1070 nxp012 ug032 ug036 ug040 ug052 ug064 ug071 ru03 ru04 ivu1016 ivu1025 ivu1041 ivu1049 ivu1059
  ivu1071 ivu1069 ivu1090 ivu1094 ivu1095 icu045 ivu2009 ivu2014 ivu2022 ivu2026 ivu2028 ivu2031 ivu2032 ivu2033 ivu2034 ivu2035 ivu2043 ivu2046
  ivu2049 ivu2053 ivu2070 ivu2078 ivu2083 ivu2085 ivu2087 ivu2088 ivu2101 ivu2102 ivu2104 ivu3001 ivu3008 ivu3011 ivu3012 ivu3018 ivu3019
  ivu3022 ivu3047 ivu3048 ivu3066 ivu3080 ivu3093 ivu3109 icu010 icu032 icu033 icu035 icu037 icu048 icu057 icu058 icu062 icu063 icu064 icu065 icu071
  icu072 icu074 icu079 icu089 icu094 icu096 icu100 icu103 icu106 icu120 icu129 icu131 icu142 isp101 isp111 isp112 isp209 isp214 isp219
  isp304 isp305 isp315 isp318 isp409 isp410 isp501 isp503 isp506 isp514 xvu1010 xvu1016 xvu1023 xvu1040 xvu1059 xvu1094 xvu2018 xvu2024
  xvu2032 xvu2043 xvu2044 xvu2057 xvu2058 xvu2063 xvu2076 xvu2078 xvu2102 xvu2104`.split(/\s+/).filter(Boolean);
  const AFFIRMATIONS = 'tc16-1 tc20-3 tc21-4 tc22-4 ac04-4 ac20-2 ac24-4 uc03-2 uc07-2 uc09-3 uc10-1 xcu01-2'.split(' ');
  const CAS = 'tc24 ac06 uc05 xcu04'.split(' ');
  const h = new Set(VF), a = new Set(AFFIRMATIONS), c = new Set(CAS);
  ANAT.horsCours = VF.length;
  ANAT.vf = ANAT.vf.filter(q => q.annale || !h.has(q.id));
  ANAT.clinical.forEach(q => { if (q.vf) q.vf = q.vf.filter(v => !a.has(v.id)); });
  ANAT.clinical = ANAT.clinical.filter(q => q.annale || !c.has(q.id));
})();
