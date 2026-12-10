insert into str_program_details (
    program_code,
    scheme_year,
    language,
    content_json,
    sources_json,
    official_url,
    is_active,
    last_reviewed_at
)
values
(
    'STR',
    2026,
    'en',
    '{
  "description": "Government financial assistance for eligible households, elderly individuals without spouses and single individuals.",
  "benefitSummary": "Category-dependent financial assistance under STR 2026",
  "eligibilityRequirements": [
    "Household category:",
    "Malaysian citizen residing in Malaysia.",
    "Gross monthly household income of RM5,000 or below.",
    "Married couples or single parents, widows or widowers with eligible children.",
    "Elderly without spouse category:",
    "Malaysian citizen residing in Malaysia.",
    "Aged 60 years and above.",
    "Gross monthly income of RM5,000 or below.",
    "Single, widowed or widower without children.",
    "Single category:",
    "Malaysian citizen residing in Malaysia.",
    "Single or single parent, widow or widower without children.",
    "Aged 21 to 59 years, or 19 years and above for persons with disabilities (OKU).",
    "Not a full-time student at a public or private higher education institution.",
    "Gross monthly income of RM2,500 or below."
  ],
  "benefits": [
    "Households with monthly income of RM2,500 or below:",
    "No children: Up to RM700 per year.",
    "1 to 2 children: Up to RM1,200 per year.",
    "3 to 4 children: Up to RM1,700 per year.",
    "5 or more children: Up to RM2,200 per year.",
    "Households with monthly income of RM2,501 to RM5,000:",
    "No children: Up to RM200 per year.",
    "1 to 2 children: Up to RM450 per year.",
    "3 to 4 children: Up to RM700 per year.",
    "5 or more children: Up to RM950 per year.",
    "Elderly without spouse:",
    "Monthly income of RM5,000 or below: Up to RM600 per year.",
    "Single recipients:",
    "RM600 per year through Sumbangan Asas Rahmah (SARA), equivalent to RM50 per month."
  ],
  "requiredDocuments": [
    "Applicant''s supporting documents, where applicable:",
    "Marriage certificate.",
    "Spouse''s death certificate.",
    "Divorce certificate or applicable court-issued divorce documentation.",
    "Spouse''s supporting documents, where applicable:",
    "MyKad, MyPR, MyKAS or another accepted identification document.",
    "Biological child''s supporting documents, where applicable:",
    "MyKad or MyKid.",
    "Birth certificate issued by JPN.",
    "Adopted child''s supporting documents, where applicable:",
    "MyKad or MyKid.",
    "Adoption registration certificate issued by JPN."
  ],
  "applicationProcedures": [
    "Access the official STR application portal or obtain the applicable paper application form.",
    "Provide applicant information.",
    "Provide spouse information, where applicable.",
    "Provide child information, where applicable.",
    "Prepare the applicable supporting documents.",
    "Provide next-of-kin information.",
    "Review and submit the application."
  ],
  "applicationPeriod": "STR 2026 applications are open throughout the year beginning from 13 October 2025. Applications are assessed in phases.",
  "notes": [
    "Assistance amounts depend on the approved recipient category, income and number of eligible children.",
    "STR payments are distributed in phases. Payments from phases before application approval are not included.",
    "Applicable STR cash payments may be credited to a registered bank account or collected through Bank Simpanan Nasional (BSN).",
    "Eligible single recipients receive assistance through SARA rather than the standard STR cash payment method.",
    "The official STR online application guide specifies PDF, JPG, JPEG and PNG documents of less than 3 MB per file.",
    "Refer to the official STR portal for the latest phase processing dates and application requirements."
  ]
}',
    '[
  {
    "name": "MyGovernment - Sumbangan Tunai Rahmah",
    "url": "https://www.malaysia.gov.my/en/personas/low-income-families/mendapatkan-bantuan-asas/rahmah-cash-contribution-str"
  },
  {
    "name": "LHDNM - STR 2026 Brochure",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/RISALAH%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application Guide",
    "url": "https://bantuantunai.hasil.gov.my/Panduan%20Pengguna/PanduanPenggunaSTR2026_PermohonanBaharu.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PERMOHONAN%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Payment FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PEMBAYARAN%20STR%202026.pdf"
  }
]',
    'https://bantuantunai.hasil.gov.my/',
    1,
    '2026-09-14'
),
(
    'STR',
    2026,
    'ms',
    '{
  "description": "Bantuan kewangan kerajaan kepada isi rumah, warga emas tiada pasangan dan individu bujang yang layak.",
  "benefitSummary": "Bantuan kewangan STR 2026 mengikut kategori penerima",
  "eligibilityRequirements": [
    "Kategori isi rumah:",
    "Warganegara Malaysia yang menetap di Malaysia.",
    "Pendapatan kasar bulanan isi rumah RM5,000 dan ke bawah.",
    "Pasangan berkahwin atau ibu bapa tunggal, balu atau duda yang mempunyai anak yang memenuhi syarat kelayakan.",
    "Kategori warga emas tiada pasangan:",
    "Warganegara Malaysia yang menetap di Malaysia.",
    "Berumur 60 tahun ke atas.",
    "Pendapatan kasar bulanan RM5,000 dan ke bawah.",
    "Bujang, balu atau duda yang tidak mempunyai anak.",
    "Kategori bujang:",
    "Warganegara Malaysia yang menetap di Malaysia.",
    "Bujang atau ibu bapa tunggal, balu atau duda yang tidak mempunyai anak.",
    "Berumur 21 hingga 59 tahun, atau 19 tahun ke atas bagi Orang Kurang Upaya (OKU).",
    "Bukan pelajar sepenuh masa di institusi pengajian tinggi awam atau swasta.",
    "Pendapatan kasar bulanan RM2,500 dan ke bawah."
  ],
  "benefits": [
    "Isi rumah dengan pendapatan bulanan RM2,500 dan ke bawah:",
    "Tiada anak: Sehingga RM700 setahun.",
    "1 hingga 2 orang anak: Sehingga RM1,200 setahun.",
    "3 hingga 4 orang anak: Sehingga RM1,700 setahun.",
    "5 orang anak atau lebih: Sehingga RM2,200 setahun.",
    "Isi rumah dengan pendapatan bulanan RM2,501 hingga RM5,000:",
    "Tiada anak: Sehingga RM200 setahun.",
    "1 hingga 2 orang anak: Sehingga RM450 setahun.",
    "3 hingga 4 orang anak: Sehingga RM700 setahun.",
    "5 orang anak atau lebih: Sehingga RM950 setahun.",
    "Warga emas tiada pasangan:",
    "Pendapatan bulanan RM5,000 dan ke bawah: Sehingga RM600 setahun.",
    "Penerima kategori bujang:",
    "RM600 setahun melalui Sumbangan Asas Rahmah (SARA), bersamaan RM50 sebulan."
  ],
  "requiredDocuments": [
    "Dokumen sokongan pemohon, jika berkenaan:",
    "Sijil perkahwinan.",
    "Sijil kematian pasangan.",
    "Sijil perceraian atau dokumen perceraian yang dikeluarkan oleh mahkamah.",
    "Dokumen sokongan pasangan, jika berkenaan:",
    "MyKad, MyPR, MyKAS atau dokumen pengenalan lain yang diterima.",
    "Dokumen sokongan anak kandung, jika berkenaan:",
    "MyKad atau MyKid.",
    "Sijil kelahiran yang dikeluarkan oleh JPN.",
    "Dokumen sokongan anak angkat, jika berkenaan:",
    "MyKad atau MyKid.",
    "Sijil pendaftaran pengangkatan yang dikeluarkan oleh JPN."
  ],
  "applicationProcedures": [
    "Layari portal rasmi permohonan STR atau dapatkan borang permohonan fizikal yang berkenaan.",
    "Berikan maklumat pemohon.",
    "Berikan maklumat pasangan, jika berkenaan.",
    "Berikan maklumat anak, jika berkenaan.",
    "Sediakan dokumen sokongan yang berkaitan.",
    "Berikan maklumat waris.",
    "Semak dan hantar permohonan."
  ],
  "applicationPeriod": "Permohonan STR 2026 dibuka sepanjang tahun bermula 13 Oktober 2025. Permohonan dinilai secara berfasa.",
  "notes": [
    "Jumlah bantuan bergantung pada kategori penerima yang diluluskan, pendapatan dan bilangan anak yang layak.",
    "Bayaran STR disalurkan secara berfasa. Bayaran bagi fasa sebelum permohonan diluluskan tidak termasuk.",
    "Bayaran tunai STR yang berkenaan boleh dikreditkan ke akaun bank berdaftar atau dituntut melalui Bank Simpanan Nasional (BSN).",
    "Penerima kategori bujang yang layak menerima bantuan melalui SARA dan bukannya kaedah bayaran tunai STR biasa.",
    "Panduan rasmi permohonan STR dalam talian menetapkan format dokumen PDF, JPG, JPEG dan PNG dengan saiz kurang daripada 3 MB bagi setiap fail.",
    "Rujuk portal rasmi STR untuk mendapatkan tarikh pemprosesan fasa dan syarat permohonan terkini."
  ]
}',
    '[
  {
    "name": "MyGovernment - Sumbangan Tunai Rahmah",
    "url": "https://www.malaysia.gov.my/en/personas/low-income-families/mendapatkan-bantuan-asas/rahmah-cash-contribution-str"
  },
  {
    "name": "LHDNM - STR 2026 Brochure",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/RISALAH%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application Guide",
    "url": "https://bantuantunai.hasil.gov.my/Panduan%20Pengguna/PanduanPenggunaSTR2026_PermohonanBaharu.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PERMOHONAN%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Payment FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PEMBAYARAN%20STR%202026.pdf"
  }
]',
    'https://bantuantunai.hasil.gov.my/',
    1,
    '2026-09-14'
),
(
    'STR',
    2026,
    'zh',
    '{
  "description": "为符合条件的家庭、无配偶长者及单身人士提供政府经济援助。",
  "benefitSummary": "根据受惠者类别提供 STR 2026 经济援助",
  "eligibilityRequirements": [
    "家庭类别：",
    "居住在马来西亚的马来西亚公民。",
    "家庭每月总收入为 RM5,000 或以下。",
    "已婚夫妇，或拥有符合条件子女的单亲家长、丧偶女性或丧偶男性。",
    "无配偶长者类别：",
    "居住在马来西亚的马来西亚公民。",
    "年满 60 岁。",
    "每月总收入为 RM5,000 或以下。",
    "未婚或丧偶且没有子女。",
    "单身类别：",
    "居住在马来西亚的马来西亚公民。",
    "单身人士，或没有子女的单亲家长、丧偶女性或丧偶男性。",
    "年龄介于 21 至 59 岁，残疾人士（OKU）则须年满 19 岁。",
    "并非公立或私立高等教育机构的全日制学生。",
    "每月总收入为 RM2,500 或以下。"
  ],
  "benefits": [
    "每月收入为 RM2,500 或以下的家庭：",
    "没有子女：每年最高 RM700。",
    "1 至 2 名子女：每年最高 RM1,200。",
    "3 至 4 名子女：每年最高 RM1,700。",
    "5 名或以上子女：每年最高 RM2,200。",
    "每月收入介于 RM2,501 至 RM5,000 的家庭：",
    "没有子女：每年最高 RM200。",
    "1 至 2 名子女：每年最高 RM450。",
    "3 至 4 名子女：每年最高 RM700。",
    "5 名或以上子女：每年最高 RM950。",
    "无配偶长者：",
    "每月收入为 RM5,000 或以下：每年最高 RM600。",
    "单身受惠者：",
    "通过慈悯基本援助金（SARA）每年获得 RM600，相当于每月 RM50。"
  ],
  "requiredDocuments": [
    "申请人的证明文件（如适用）：",
    "结婚证书。",
    "配偶死亡证明。",
    "离婚证书或法院签发的相关离婚文件。",
    "配偶的证明文件（如适用）：",
    "MyKad、MyPR、MyKAS 或其他获认可的身份证明文件。",
    "亲生子女的证明文件（如适用）：",
    "MyKad 或 MyKid。",
    "由国民登记局（JPN）签发的出生证明。",
    "领养子女的证明文件（如适用）：",
    "MyKad 或 MyKid。",
    "由国民登记局（JPN）签发的领养注册证明。"
  ],
  "applicationProcedures": [
    "访问 STR 官方申请网站，或获取相关纸质申请表格。",
    "提供申请人资料。",
    "提供配偶资料（如适用）。",
    "提供子女资料（如适用）。",
    "准备相关证明文件。",
    "提供近亲联系人资料。",
    "检查并提交申请。"
  ],
  "applicationPeriod": "STR 2026 申请自 2025 年 10 月 13 日起全年开放，申请将分阶段进行审核。",
  "notes": [
    "援助金额取决于获批的受惠者类别、收入及符合条件的子女人数。",
    "STR 援助金分阶段发放，不包括申请获批前各阶段的款项。",
    "适用的 STR 现金援助可汇入已登记的银行账户，或通过国民储蓄银行（BSN）领取。",
    "符合条件的单身受惠者通过 SARA 获得援助，而非一般 STR 现金发放方式。",
    "STR 官方网上申请指南规定，证明文件须采用 PDF、JPG、JPEG 或 PNG 格式，每个文件须小于 3 MB。",
    "请参考 STR 官方网站获取最新阶段处理日期及申请要求。"
  ]
}',
    '[
  {
    "name": "MyGovernment - Sumbangan Tunai Rahmah",
    "url": "https://www.malaysia.gov.my/en/personas/low-income-families/mendapatkan-bantuan-asas/rahmah-cash-contribution-str"
  },
  {
    "name": "LHDNM - STR 2026 Brochure",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/RISALAH%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application Guide",
    "url": "https://bantuantunai.hasil.gov.my/Panduan%20Pengguna/PanduanPenggunaSTR2026_PermohonanBaharu.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Application FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PERMOHONAN%20STR%202026.pdf"
  },
  {
    "name": "LHDNM - STR 2026 Payment FAQ",
    "url": "https://bantuantunai.hasil.gov.my/FAQ/FAQ%20PEMBAYARAN%20STR%202026.pdf"
  }
]',
    'https://bantuantunai.hasil.gov.my/',
    1,
    '2026-09-14'
)
on conflict (program_code, scheme_year, language)
do nothing;
