(function () {

    const countries = [
        {
            "nome": "Afghanistan",
            "iso": "af",
            "ddi": "+93",
            "flag": "af.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Albania",
            "iso": "al",
            "ddi": "+355",
            "flag": "al.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Algeria",
            "iso": "dz",
            "ddi": "+213",
            "flag": "dz.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "American Samoa",
            "iso": "as",
            "ddi": "+1-684",
            "flag": "as.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Andorra",
            "iso": "ad",
            "ddi": "+376",
            "flag": "ad.svg",
            "mascara": "XXX XXX"
        },
        {
            "nome": "Angola",
            "iso": "ao",
            "ddi": "+244",
            "flag": "ao.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Anguilla",
            "iso": "ai",
            "ddi": "+1-264",
            "flag": "ai.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Antarctica",
            "iso": "aq",
            "ddi": "+672",
            "flag": "aq.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Antigua and Barbuda",
            "iso": "ag",
            "ddi": "+1-268",
            "flag": "ag.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Argentina",
            "iso": "ar",
            "ddi": "+54",
            "flag": "ar.svg",
            "mascara": "XX XXXX-XXXX"
        },
        {
            "nome": "Armenia",
            "iso": "am",
            "ddi": "+374",
            "flag": "am.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Aruba",
            "iso": "aw",
            "ddi": "+297",
            "flag": "aw.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Australia",
            "iso": "au",
            "ddi": "+61",
            "flag": "au.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Austria",
            "iso": "at",
            "ddi": "+43",
            "flag": "at.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Azerbaijan",
            "iso": "az",
            "ddi": "+994",
            "flag": "az.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "Bahamas",
            "iso": "bs",
            "ddi": "+1-242",
            "flag": "bs.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Bahrain",
            "iso": "bh",
            "ddi": "+973",
            "flag": "bh.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Bangladesh",
            "iso": "bd",
            "ddi": "+880",
            "flag": "bd.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Barbados",
            "iso": "bb",
            "ddi": "+1-246",
            "flag": "bb.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Belarus",
            "iso": "by",
            "ddi": "+375",
            "flag": "by.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "Belgium",
            "iso": "be",
            "ddi": "+32",
            "flag": "be.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Belize",
            "iso": "bz",
            "ddi": "+501",
            "flag": "bz.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Benin",
            "iso": "bj",
            "ddi": "+229",
            "flag": "bj.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Bermuda",
            "iso": "bm",
            "ddi": "+1-441",
            "flag": "bm.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Bhutan",
            "iso": "bt",
            "ddi": "+975",
            "flag": "bt.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Bolivia",
            "iso": "bo",
            "ddi": "+591",
            "flag": "bo.svg",
            "mascara": "X XXX XXXX"
        },
        {
            "nome": "Bosnia and Herzegovina",
            "iso": "ba",
            "ddi": "+387",
            "flag": "ba.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Botswana",
            "iso": "bw",
            "ddi": "+267",
            "flag": "bw.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Brazil",
            "iso": "br",
            "ddi": "+55",
            "flag": "br.svg",
            "mascara": "(XX) XXXXX-XXXX",
            "mascara2": "(XX) XXXX-XXXX"
        },
        {
            "nome": "British Indian Ocean Territory",
            "iso": "io",
            "ddi": "+246",
            "flag": "io.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Brunei Darussalam",
            "iso": "bn",
            "ddi": "+673",
            "flag": "bn.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Bulgaria",
            "iso": "bg",
            "ddi": "+359",
            "flag": "bg.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Burkina Faso",
            "iso": "bf",
            "ddi": "+226",
            "flag": "bf.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Burundi",
            "iso": "bi",
            "ddi": "+257",
            "flag": "bi.svg",
            "mascara": "XX XX XXXX"
        },
        {
            "nome": "Cabo Verde",
            "iso": "cv",
            "ddi": "+238",
            "flag": "cv.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Cambodia",
            "iso": "kh",
            "ddi": "+855",
            "flag": "kh.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Cameroon",
            "iso": "cm",
            "ddi": "+237",
            "flag": "cm.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Canada",
            "iso": "ca",
            "ddi": "+1",
            "flag": "ca.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Cayman Islands",
            "iso": "ky",
            "ddi": "+1-345",
            "flag": "ky.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Central African Republic",
            "iso": "cf",
            "ddi": "+236",
            "flag": "cf.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Chad",
            "iso": "td",
            "ddi": "+235",
            "flag": "td.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Chile",
            "iso": "cl",
            "ddi": "+56",
            "flag": "cl.svg",
            "mascara": "X XXXX XXXX"
        },
        {
            "nome": "China",
            "iso": "cn",
            "ddi": "+86",
            "flag": "cn.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Christmas Island",
            "iso": "cx",
            "ddi": "+61",
            "flag": "cx.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Cocos (Keeling) Islands",
            "iso": "cc",
            "ddi": "+61",
            "flag": "cc.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Colombia",
            "iso": "co",
            "ddi": "+57",
            "flag": "co.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Comoros",
            "iso": "km",
            "ddi": "+269",
            "flag": "km.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Congo",
            "iso": "cg",
            "ddi": "+242",
            "flag": "cg.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Congo, Democratic Republic of the",
            "iso": "cd",
            "ddi": "+243",
            "flag": "cd.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Cook Islands",
            "iso": "ck",
            "ddi": "+682",
            "flag": "ck.svg",
            "mascara": "XX XXX"
        },
        {
            "nome": "Costa Rica",
            "iso": "cr",
            "ddi": "+506",
            "flag": "cr.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Croatia",
            "iso": "hr",
            "ddi": "+385",
            "flag": "hr.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Cuba",
            "iso": "cu",
            "ddi": "+53",
            "flag": "cu.svg",
            "mascara": "X XXX XXXX"
        },
        {
            "nome": "Curaçao",
            "iso": "cw",
            "ddi": "+599",
            "flag": "cw.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Cyprus",
            "iso": "cy",
            "ddi": "+357",
            "flag": "cy.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Czechia",
            "iso": "cz",
            "ddi": "+420",
            "flag": "cz.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Denmark",
            "iso": "dk",
            "ddi": "+45",
            "flag": "dk.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Djibouti",
            "iso": "dj",
            "ddi": "+253",
            "flag": "dj.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Dominica",
            "iso": "dm",
            "ddi": "+1-767",
            "flag": "dm.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Dominican Republic",
            "iso": "do",
            "ddi": "+1-809",
            "flag": "do.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Ecuador",
            "iso": "ec",
            "ddi": "+593",
            "flag": "ec.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Egypt",
            "iso": "eg",
            "ddi": "+20",
            "flag": "eg.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "El Salvador",
            "iso": "sv",
            "ddi": "+503",
            "flag": "sv.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Equatorial Guinea",
            "iso": "gq",
            "ddi": "+240",
            "flag": "gq.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Eritrea",
            "iso": "er",
            "ddi": "+291",
            "flag": "er.svg",
            "mascara": "X XXX XXX"
        },
        {
            "nome": "Estonia",
            "iso": "ee",
            "ddi": "+372",
            "flag": "ee.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Eswatini",
            "iso": "sz",
            "ddi": "+268",
            "flag": "sz.svg",
            "mascara": "XX XX XXXX"
        },
        {
            "nome": "Ethiopia",
            "iso": "et",
            "ddi": "+251",
            "flag": "et.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Falkland Islands (Malvinas)",
            "iso": "fk",
            "ddi": "+500",
            "flag": "fk.svg",
            "mascara": "XXX XX"
        },
        {
            "nome": "Faroe Islands",
            "iso": "fo",
            "ddi": "+298",
            "flag": "fo.svg",
            "mascara": "XXX XXX"
        },
        {
            "nome": "Fiji",
            "iso": "fj",
            "ddi": "+679",
            "flag": "fj.svg",
            "mascara": "XX XXXXX"
        },
        {
            "nome": "Finland",
            "iso": "fi",
            "ddi": "+358",
            "flag": "fi.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "France",
            "iso": "fr",
            "ddi": "+33",
            "flag": "fr.svg",
            "mascara": "X XX XX XX XX"
        },
        {
            "nome": "French Guiana",
            "iso": "gf",
            "ddi": "+594",
            "flag": "gf.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "French Polynesia",
            "iso": "pf",
            "ddi": "+689",
            "flag": "pf.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Gabon",
            "iso": "ga",
            "ddi": "+241",
            "flag": "ga.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Gambia",
            "iso": "gm",
            "ddi": "+220",
            "flag": "gm.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Georgia",
            "iso": "ge",
            "ddi": "+995",
            "flag": "ge.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Germany",
            "iso": "de",
            "ddi": "+49",
            "flag": "de.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Ghana",
            "iso": "gh",
            "ddi": "+233",
            "flag": "gh.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Gibraltar",
            "iso": "gi",
            "ddi": "+350",
            "flag": "gi.svg",
            "mascara": "XXX XXXXX"
        },
        {
            "nome": "Greece",
            "iso": "gr",
            "ddi": "+30",
            "flag": "gr.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Greenland",
            "iso": "gl",
            "ddi": "+299",
            "flag": "gl.svg",
            "mascara": "XX XX XX"
        },
        {
            "nome": "Grenada",
            "iso": "gd",
            "ddi": "+1-473",
            "flag": "gd.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Guadeloupe",
            "iso": "gp",
            "ddi": "+590",
            "flag": "gp.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Guam",
            "iso": "gu",
            "ddi": "+1-671",
            "flag": "gu.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Guatemala",
            "iso": "gt",
            "ddi": "+502",
            "flag": "gt.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Guernsey",
            "iso": "gg",
            "ddi": "+44-1481",
            "flag": "gg.svg",
            "mascara": "XXXX XXXXXX"
        },
        {
            "nome": "Guinea",
            "iso": "gn",
            "ddi": "+224",
            "flag": "gn.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Guinea-Bissau",
            "iso": "gw",
            "ddi": "+245",
            "flag": "gw.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Guyana",
            "iso": "gy",
            "ddi": "+592",
            "flag": "gy.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Haiti",
            "iso": "ht",
            "ddi": "+509",
            "flag": "ht.svg",
            "mascara": "XX XX XXXX"
        },
        {
            "nome": "Holy See (Vatican City)",
            "iso": "va",
            "ddi": "+379",
            "flag": "va.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Honduras",
            "iso": "hn",
            "ddi": "+504",
            "flag": "hn.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Hong Kong",
            "iso": "hk",
            "ddi": "+852",
            "flag": "hk.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Hungary",
            "iso": "hu",
            "ddi": "+36",
            "flag": "hu.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Iceland",
            "iso": "is",
            "ddi": "+354",
            "flag": "is.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "India",
            "iso": "in",
            "ddi": "+91",
            "flag": "in.svg",
            "mascara": "XXXXX XXXXX"
        },
        {
            "nome": "Indonesia",
            "iso": "id",
            "ddi": "+62",
            "flag": "id.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Iran",
            "iso": "ir",
            "ddi": "+98",
            "flag": "ir.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Iraq",
            "iso": "iq",
            "ddi": "+964",
            "flag": "iq.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Ireland",
            "iso": "ie",
            "ddi": "+353",
            "flag": "ie.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Isle of Man",
            "iso": "im",
            "ddi": "+44-1624",
            "flag": "im.svg",
            "mascara": "XXXX XXXXXX"
        },
        {
            "nome": "Israel",
            "iso": "il",
            "ddi": "+972",
            "flag": "il.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Italy",
            "iso": "it",
            "ddi": "+39",
            "flag": "it.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Jamaica",
            "iso": "jm",
            "ddi": "+1-876",
            "flag": "jm.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Japan",
            "iso": "jp",
            "ddi": "+81",
            "flag": "jp.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Jersey",
            "iso": "je",
            "ddi": "+44-1534",
            "flag": "je.svg",
            "mascara": "XXXX XXXXXX"
        },
        {
            "nome": "Jordan",
            "iso": "jo",
            "ddi": "+962",
            "flag": "jo.svg",
            "mascara": "X XXXX XXXX"
        },
        {
            "nome": "Kazakhstan",
            "iso": "kz",
            "ddi": "+7",
            "flag": "kz.svg",
            "mascara": "(XXX) XXX XX XX"
        },
        {
            "nome": "Kenya",
            "iso": "ke",
            "ddi": "+254",
            "flag": "ke.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Kiribati",
            "iso": "ki",
            "ddi": "+686",
            "flag": "ki.svg",
            "mascara": "XX XXX"
        },
        {
            "nome": "Korea, Democratic People's Republic of",
            "iso": "kp",
            "ddi": "+850",
            "flag": "kp.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Korea, Republic of",
            "iso": "kr",
            "ddi": "+82",
            "flag": "kr.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Kuwait",
            "iso": "kw",
            "ddi": "+965",
            "flag": "kw.svg",
            "mascara": "XXX XXXXX"
        },
        {
            "nome": "Kyrgyzstan",
            "iso": "kg",
            "ddi": "+996",
            "flag": "kg.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Lao People's Democratic Republic",
            "iso": "la",
            "ddi": "+856",
            "flag": "la.svg",
            "mascara": "XX XX XXX XXX"
        },
        {
            "nome": "Latvia",
            "iso": "lv",
            "ddi": "+371",
            "flag": "lv.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Lebanon",
            "iso": "lb",
            "ddi": "+961",
            "flag": "lb.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Lesotho",
            "iso": "ls",
            "ddi": "+266",
            "flag": "ls.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Liberia",
            "iso": "lr",
            "ddi": "+231",
            "flag": "lr.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Libya",
            "iso": "ly",
            "ddi": "+218",
            "flag": "ly.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Liechtenstein",
            "iso": "li",
            "ddi": "+423",
            "flag": "li.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Lithuania",
            "iso": "lt",
            "ddi": "+370",
            "flag": "lt.svg",
            "mascara": "XXX XX XXX"
        },
        {
            "nome": "Luxembourg",
            "iso": "lu",
            "ddi": "+352",
            "flag": "lu.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Macao",
            "iso": "mo",
            "ddi": "+853",
            "flag": "mo.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Madagascar",
            "iso": "mg",
            "ddi": "+261",
            "flag": "mg.svg",
            "mascara": "XX XX XXX XX"
        },
        {
            "nome": "Malawi",
            "iso": "mw",
            "ddi": "+265",
            "flag": "mw.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Malaysia",
            "iso": "my",
            "ddi": "+60",
            "flag": "my.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Maldives",
            "iso": "mv",
            "ddi": "+960",
            "flag": "mv.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Mali",
            "iso": "ml",
            "ddi": "+223",
            "flag": "ml.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Malta",
            "iso": "mt",
            "ddi": "+356",
            "flag": "mt.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Marshall Islands",
            "iso": "mh",
            "ddi": "+692",
            "flag": "mh.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Martinique",
            "iso": "mq",
            "ddi": "+596",
            "flag": "mq.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Mauritania",
            "iso": "mr",
            "ddi": "+222",
            "flag": "mr.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Mauritius",
            "iso": "mu",
            "ddi": "+230",
            "flag": "mu.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Mayotte",
            "iso": "yt",
            "ddi": "+262",
            "flag": "yt.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Mexico",
            "iso": "mx",
            "ddi": "+52",
            "flag": "mx.svg",
            "mascara": "XX XXX XXX XXXX"
        },
        {
            "nome": "Micronesia",
            "iso": "fm",
            "ddi": "+691",
            "flag": "fm.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Moldova",
            "iso": "md",
            "ddi": "+373",
            "flag": "md.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Monaco",
            "iso": "mc",
            "ddi": "+377",
            "flag": "mc.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Mongolia",
            "iso": "mn",
            "ddi": "+976",
            "flag": "mn.svg",
            "mascara": "XX XX XXXX"
        },
        {
            "nome": "Montenegro",
            "iso": "me",
            "ddi": "+382",
            "flag": "me.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Montserrat",
            "iso": "ms",
            "ddi": "+1-664",
            "flag": "ms.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Morocco",
            "iso": "ma",
            "ddi": "+212",
            "flag": "ma.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Mozambique",
            "iso": "mz",
            "ddi": "+258",
            "flag": "mz.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Myanmar",
            "iso": "mm",
            "ddi": "+95",
            "flag": "mm.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Namibia",
            "iso": "na",
            "ddi": "+264",
            "flag": "na.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Nauru",
            "iso": "nr",
            "ddi": "+674",
            "flag": "nr.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Nepal",
            "iso": "np",
            "ddi": "+977",
            "flag": "np.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Netherlands",
            "iso": "nl",
            "ddi": "+31",
            "flag": "nl.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "New Caledonia",
            "iso": "nc",
            "ddi": "+687",
            "flag": "nc.svg",
            "mascara": "XX XXXX"
        },
        {
            "nome": "New Zealand",
            "iso": "nz",
            "ddi": "+64",
            "flag": "nz.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Nicaragua",
            "iso": "ni",
            "ddi": "+505",
            "flag": "ni.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Niger",
            "iso": "ne",
            "ddi": "+227",
            "flag": "ne.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Nigeria",
            "iso": "ng",
            "ddi": "+234",
            "flag": "ng.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Niue",
            "iso": "nu",
            "ddi": "+683",
            "flag": "nu.svg",
            "mascara": "XXXX"
        },
        {
            "nome": "Norfolk Island",
            "iso": "nf",
            "ddi": "+672",
            "flag": "nf.svg",
            "mascara": "XXX XXX"
        },
        {
            "nome": "North Macedonia",
            "iso": "mk",
            "ddi": "+389",
            "flag": "mk.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Northern Mariana Islands",
            "iso": "mp",
            "ddi": "+1-670",
            "flag": "mp.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Norway",
            "iso": "no",
            "ddi": "+47",
            "flag": "no.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Oman",
            "iso": "om",
            "ddi": "+968",
            "flag": "om.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Pakistan",
            "iso": "pk",
            "ddi": "+92",
            "flag": "pk.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Palau",
            "iso": "pw",
            "ddi": "+680",
            "flag": "pw.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Palestine",
            "iso": "ps",
            "ddi": "+970",
            "flag": "ps.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Panama",
            "iso": "pa",
            "ddi": "+507",
            "flag": "pa.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Papua New Guinea",
            "iso": "pg",
            "ddi": "+675",
            "flag": "pg.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Paraguay",
            "iso": "py",
            "ddi": "+595",
            "flag": "py.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Peru",
            "iso": "pe",
            "ddi": "+51",
            "flag": "pe.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Philippines",
            "iso": "ph",
            "ddi": "+63",
            "flag": "ph.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Pitcairn",
            "iso": "pn",
            "ddi": "+64",
            "flag": "pn.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Poland",
            "iso": "pl",
            "ddi": "+48",
            "flag": "pl.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Portugal",
            "iso": "pt",
            "ddi": "+351",
            "flag": "pt.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Puerto Rico",
            "iso": "pr",
            "ddi": "+1-787",
            "flag": "pr.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Qatar",
            "iso": "qa",
            "ddi": "+974",
            "flag": "qa.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Réunion",
            "iso": "re",
            "ddi": "+262",
            "flag": "re.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Romania",
            "iso": "ro",
            "ddi": "+40",
            "flag": "ro.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Russian Federation",
            "iso": "ru",
            "ddi": "+7",
            "flag": "ru.svg",
            "mascara": "(XXX) XXX-XX-XX"
        },
        {
            "nome": "Rwanda",
            "iso": "rw",
            "ddi": "+250",
            "flag": "rw.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Saint Barthélemy",
            "iso": "bl",
            "ddi": "+590",
            "flag": "bl.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Saint Helena, Ascension and Tristan da Cunha",
            "iso": "sh",
            "ddi": "+290",
            "flag": "sh.svg",
            "mascara": "XXX XXX"
        },
        {
            "nome": "Saint Kitts and Nevis",
            "iso": "kn",
            "ddi": "+1-869",
            "flag": "kn.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Saint Lucia",
            "iso": "lc",
            "ddi": "+1-758",
            "flag": "lc.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Saint Martin (French part)",
            "iso": "mf",
            "ddi": "+590",
            "flag": "mf.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Saint Pierre and Miquelon",
            "iso": "pm",
            "ddi": "+508",
            "flag": "pm.svg",
            "mascara": "XX XX XX"
        },
        {
            "nome": "Saint Vincent and the Grenadines",
            "iso": "vc",
            "ddi": "+1-784",
            "flag": "vc.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Samoa",
            "iso": "ws",
            "ddi": "+685",
            "flag": "ws.svg",
            "mascara": "XX XXXX"
        },
        {
            "nome": "San Marino",
            "iso": "sm",
            "ddi": "+378",
            "flag": "sm.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Sao Tome and Principe",
            "iso": "st",
            "ddi": "+239",
            "flag": "st.svg",
            "mascara": "XX XXX XX"
        },
        {
            "nome": "Saudi Arabia",
            "iso": "sa",
            "ddi": "+966",
            "flag": "sa.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Senegal",
            "iso": "sn",
            "ddi": "+221",
            "flag": "sn.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "Serbia",
            "iso": "rs",
            "ddi": "+381",
            "flag": "rs.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Seychelles",
            "iso": "sc",
            "ddi": "+248",
            "flag": "sc.svg",
            "mascara": "X XXX XXX"
        },
        {
            "nome": "Sierra Leone",
            "iso": "sl",
            "ddi": "+232",
            "flag": "sl.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Singapore",
            "iso": "sg",
            "ddi": "+65",
            "flag": "sg.svg",
            "mascara": "XXXX XXXX"
        },
        {
            "nome": "Sint Maarten (Dutch part)",
            "iso": "sx",
            "ddi": "+1-721",
            "flag": "sx.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Slovakia",
            "iso": "sk",
            "ddi": "+421",
            "flag": "sk.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Slovenia",
            "iso": "si",
            "ddi": "+386",
            "flag": "si.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Solomon Islands",
            "iso": "sb",
            "ddi": "+677",
            "flag": "sb.svg",
            "mascara": "XX XXXX"
        },
        {
            "nome": "Somalia",
            "iso": "so",
            "ddi": "+252",
            "flag": "so.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "South Africa",
            "iso": "za",
            "ddi": "+27",
            "flag": "za.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "South Georgia and the South Sandwich Islands",
            "iso": "gs",
            "ddi": "+500",
            "flag": "gs.svg",
            "mascara": "XXX XX"
        },
        {
            "nome": "South Sudan",
            "iso": "ss",
            "ddi": "+211",
            "flag": "ss.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Spain",
            "iso": "es",
            "ddi": "+34",
            "flag": "es.svg",
            "mascara": "XXX XX XX XX"
        },
        {
            "nome": "Sri Lanka",
            "iso": "lk",
            "ddi": "+94",
            "flag": "lk.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Sudan",
            "iso": "sd",
            "ddi": "+249",
            "flag": "sd.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Suriname",
            "iso": "sr",
            "ddi": "+597",
            "flag": "sr.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Svalbard and Jan Mayen",
            "iso": "sj",
            "ddi": "+47",
            "flag": "sj.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Sweden",
            "iso": "se",
            "ddi": "+46",
            "flag": "se.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Switzerland",
            "iso": "ch",
            "ddi": "+41",
            "flag": "ch.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "Syrian Arab Republic",
            "iso": "sy",
            "ddi": "+963",
            "flag": "sy.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Taiwan",
            "iso": "tw",
            "ddi": "+886",
            "flag": "tw.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Tajikistan",
            "iso": "tj",
            "ddi": "+992",
            "flag": "tj.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Tanzania",
            "iso": "tz",
            "ddi": "+255",
            "flag": "tz.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Thailand",
            "iso": "th",
            "ddi": "+66",
            "flag": "th.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Timor-Leste",
            "iso": "tl",
            "ddi": "+670",
            "flag": "tl.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Togo",
            "iso": "tg",
            "ddi": "+228",
            "flag": "tg.svg",
            "mascara": "XX XX XX XX"
        },
        {
            "nome": "Tokelau",
            "iso": "tk",
            "ddi": "+690",
            "flag": "tk.svg",
            "mascara": "XXXX"
        },
        {
            "nome": "Tonga",
            "iso": "to",
            "ddi": "+676",
            "flag": "to.svg",
            "mascara": "XXX XXXX"
        },
        {
            "nome": "Trinidad and Tobago",
            "iso": "tt",
            "ddi": "+1-868",
            "flag": "tt.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Tunisia",
            "iso": "tn",
            "ddi": "+216",
            "flag": "tn.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Turkey",
            "iso": "tr",
            "ddi": "+90",
            "flag": "tr.svg",
            "mascara": "XXX XXX XX XX"
        },
        {
            "nome": "Turkmenistan",
            "iso": "tm",
            "ddi": "+993",
            "flag": "tm.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Turks and Caicos Islands",
            "iso": "tc",
            "ddi": "+1-649",
            "flag": "tc.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Tuvalu",
            "iso": "tv",
            "ddi": "+688",
            "flag": "tv.svg",
            "mascara": "XX XXX"
        },
        {
            "nome": "Uganda",
            "iso": "ug",
            "ddi": "+256",
            "flag": "ug.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Ukraine",
            "iso": "ua",
            "ddi": "+380",
            "flag": "ua.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "United Arab Emirates",
            "iso": "ae",
            "ddi": "+971",
            "flag": "ae.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "United Kingdom",
            "iso": "gb",
            "ddi": "+44",
            "flag": "gb.svg",
            "mascara": "XXXX XXX XXXX"
        },
        {
            "nome": "United States",
            "iso": "us",
            "ddi": "+1",
            "flag": "us.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "United States Minor Outlying Islands",
            "iso": "um",
            "ddi": "+1",
            "flag": "um.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Uruguay",
            "iso": "uy",
            "ddi": "+598",
            "flag": "uy.svg",
            "mascara": "XX XXX XXX"
        },
        {
            "nome": "Uzbekistan",
            "iso": "uz",
            "ddi": "+998",
            "flag": "uz.svg",
            "mascara": "XX XXX XX XX"
        },
        {
            "nome": "Vanuatu",
            "iso": "vu",
            "ddi": "+678",
            "flag": "vu.svg",
            "mascara": "XX XXXX"
        },
        {
            "nome": "Venezuela",
            "iso": "ve",
            "ddi": "+58",
            "flag": "ve.svg",
            "mascara": "XXX XXX XXXX"
        },
        {
            "nome": "Viet Nam",
            "iso": "vn",
            "ddi": "+84",
            "flag": "vn.svg",
            "mascara": "XX XXXX XXXX"
        },
        {
            "nome": "Virgin Islands, British",
            "iso": "vg",
            "ddi": "+1-284",
            "flag": "vg.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Virgin Islands, U.S.",
            "iso": "vi",
            "ddi": "+1-340",
            "flag": "vi.svg",
            "mascara": "(XXX) XXX-XXXX"
        },
        {
            "nome": "Wallis and Futuna",
            "iso": "wf",
            "ddi": "+681",
            "flag": "wf.svg",
            "mascara": "XX XX XX"
        },
        {
            "nome": "Western Sahara",
            "iso": "eh",
            "ddi": "+212",
            "flag": "eh.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Yemen",
            "iso": "ye",
            "ddi": "+967",
            "flag": "ye.svg",
            "mascara": "XXX XXX XXX"
        },
        {
            "nome": "Zambia",
            "iso": "zm",
            "ddi": "+260",
            "flag": "zm.svg",
            "mascara": "XX XXX XXXX"
        },
        {
            "nome": "Zimbabwe",
            "iso": "zw",
            "ddi": "+263",
            "flag": "zw.svg",
            "mascara": "XX XXX XXXX"
        }
    ];

    function validatePhoneNumber(phoneNumber, mask) {
        // Remove todos os caracteres não numéricos
        let numbers = phoneNumber.replace(/\D/g, "");

        // Conta quantos números a máscara espera
        let expectedNumbers = (mask.match(/X/g) || []).length;

        // Verifica se a quantidade de números é exatamente a esperada
        if (numbers.length !== expectedNumbers) {
            return false;
        }

        // Verifica se o formato corresponde à máscara
        let formatted = "";
        let numIdx = 0;

        for (let i = 0; i < mask.length && numIdx < numbers.length; i++) {
            if (mask[i] === 'X') {
                formatted += numbers[numIdx];
                numIdx++;
            } else {
                formatted += mask[i];
            }
        }

        // Compara o valor formatado com o que foi digitado
        return formatted === phoneNumber;
    }

    function cloneDeclaredStyles(idOrigem, idDestino) {
        const seletor = `#${idOrigem}`;
        const destino = document.getElementById(idDestino);

        if (!destino) return;

        for (let sheet of document.styleSheets) {
            try {

                const rules = sheet.cssRules || sheet.rules;
                for (let rule of rules) {
                    // Verifica se a regra é exatamente para o ID de origem
                    if (rule.selectorText === seletor) {
                        // Copia cada propriedade declarada para o elemento de destino
                        for (let i = 0; i < rule.style.length; i++) {
                            const prop = rule.style[i];
                            const valor = rule.style.getPropertyValue(prop);
                            const prioridade = rule.style.getPropertyPriority(prop);

                            destino.style.setProperty(prop, valor, prioridade);
                        }
                    }
                }
            } catch (e) {
                console.warn("Erro ao aceder a styleSheet (CORS):", sheet.href);
            }
        }
    }

    function insDdiInjectStyle() {
        if (document.getElementById("ddi-phone-input-styles")) return;

        const style = document.createElement("style");
        style.id = "ddi-phone-input-styles";

        style.innerHTML = `
    .ddi-phone-input-box {
        display: flex;
        position: relative;
        align-items: center;
    }

    .ddi-phone-input-selected {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0px;
        cursor: pointer;
        position: absolute;
        margin-left: 10px;
        border-radius: 10px;
        background: #ffffff82;
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
        color: #363636ff;
    }
    
    .ddi-chevron{
        width: 9px !important;
        position: absolute;
        right: -10px;
        filter: brightness(0) saturate(100%) invert(39%) sepia(11%) saturate(5%) hue-rotate(11deg) brightness(91%) contrast(96%);    
    }

    .ddi-phone-input-selected span {
        display: none;
    }    

    .ddi-phone-input-selected img {
        width: 30px;
    }

    .ddi-phone-input {
        padding-left: 54px !important;
        min-height: 29px !important;
    }

    .ddi-phone-input-dropdown {
        position: absolute;
        top: 55px;
        left: 0;
        width: 100%;
        background: white;
        border-radius: 10px;
        border: 1px solid #ddd;
        display: none;
        flex-direction: column;
        max-height: 250px;
        overflow: hidden;
        z-index: 10;
    }

    .ddi-phone-input-search {
        padding: 10px;
        border: none;
        border-bottom: 1px solid #eee;
        outline: none;
    }

    .ddi-phone-input-countries-list {
        overflow-y: auto;
    }

    .ddi-phone-input-country-item {
        padding: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        color: #363636ff;
    }

    .ddi-phone-input-country-item:hover {
        background: #f3f6ff;
    }

    .ddi-phone-input-country-item img {
        width: 20px;
    }

    .ddi-phone-input-error-field {
        border: 2px solid #ff9800 !important;
        outline: none !important;
        box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.2) !important;
    }
    
    .ddi-phone-input-error {
        color: #ff9800;
        font-size: 12px;
        margin-top: 5px;
        padding-left: 10px;
        animation: fadeIn 0.3s ease;
        position: absolute;
        top: 3px;
        right: 5px;      
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-5px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    `;

        document.head.appendChild(style);
    }

    function insDdiCreateComponents(inputOriginal) {
        const CDN = 'https://cdn.insulabuild.com/assets/svg/flag/';
        let countrySelected = countries[0];
        countries.forEach(element => {
            if (element.iso === 'br') {
                countrySelected = element;
            }
        });


        // Wrapper
        const wrapper = document.createElement("div");
        wrapper.className = "ddi-phone-input-box";

        // Selected DDI
        const ddiSelected = document.createElement("div");
        ddiSelected.className = "ddi-phone-input-selected";

        const flag = document.createElement("img");
        const ddiCode = document.createElement("span");
        const ddiChevron = document.createElement("img");

        ddiChevron.src = "https://cdn.insulabuild.com/assets/svg/chevron-down.svg";
        ddiChevron.className = 'ddi-chevron';

        ddiSelected.appendChild(flag);
        ddiSelected.appendChild(ddiCode);
        ddiSelected.appendChild(ddiChevron);


        // Input visível
        const phoneInput = document.createElement("input");
        phoneInput.id = inputOriginal.id + '-ddi';
        phoneInput.type = "tel";
        phoneInput.className = "ddi-phone-input";
        phoneInput.placeholder = inputOriginal.placeholder || "(11) 98765-4321";

        // Tratamento especial para 'required' + validação visual
        if (inputOriginal.required) {
            phoneInput.required = true;
        }

        // Dropdown
        const dropdown = document.createElement("div");
        dropdown.className = "ddi-phone-input-dropdown";

        const search = document.createElement("input");
        search.className = "ddi-phone-input-search";
        search.placeholder = "Buscar país ou DDI...";

        const list = document.createElement("div");
        list.className = "ddi-phone-input-countries-list";

        dropdown.appendChild(search);
        dropdown.appendChild(list);

        // Monta estrutura
        wrapper.appendChild(ddiSelected);
        wrapper.appendChild(phoneInput);
        wrapper.appendChild(dropdown);

        // Substitui input original
        inputOriginal.type = "hidden";
        inputOriginal.parentNode.insertBefore(wrapper, inputOriginal.nextSibling);

        // Atualiza seleção
        function atualizarSelecionado() {
            flag.src = CDN + countrySelected.flag;
            ddiCode.textContent = countrySelected.ddi;
            atualizarHidden();
        }

        // Atualiza hidden
        function atualizarHidden() {
            const numero = phoneInput.value.replace(/\D/g, "");
            inputOriginal.value = numero ? `${countrySelected.ddi}${numero}` : "";
        }

        // Render lista
        function renderLista(filtro = "") {
            list.innerHTML = "";

            countries
                .filter(p =>
                    p.nome.toLowerCase().includes(filtro) ||
                    p.ddi.includes(filtro)
                )
                .forEach(p => {
                    const div = document.createElement("div");
                    div.className = "ddi-phone-input-country-item";
                    div.innerHTML = `
                    <img src="${CDN}${p.flag}">
                    ${p.nome} (${p.ddi})
                `;

                    div.onclick = () => {
                        countrySelected = p;
                        atualizarSelecionado();
                        dropdown.style.display = "none";
                        phoneInput.value = "";
                    };

                    list.appendChild(div);
                });
        }

        cloneDeclaredStyles(inputOriginal.id, phoneInput.id);

        // Eventos
        ddiSelected.onclick = () => {
            dropdown.style.display = "flex";
            search.focus();
        };

        search.addEventListener("input", e => {
            renderLista(e.target.value.toLowerCase());
        });

        document.addEventListener("click", e => {
            if (!wrapper.contains(e.target)) {
                dropdown.style.display = "none";
            }
        });

        phoneInput.addEventListener("input", () => {        

            let numeros = phoneInput.value.replace(/\D/g, "");
            let mascara = '';
            if (numeros.length <= 10 && countrySelected.ddi === '+55') {
                mascara = countrySelected.mascara2;
            } else {
                mascara = countrySelected.mascara;
            }

            let resultado = "";
            let i = 0;

            for (let m of mascara) {
                if (m === "X") {
                    if (numeros[i]) resultado += numeros[i++];
                } else {
                    resultado += m;
                }
            }

            resultado = resultado.trim();

            while (resultado.length > 0 && isNaN(parseInt(resultado.slice(-1)))) {
                resultado = resultado.slice(0, -1);
                resultado = resultado.trim();
            }
            
            phoneInput.value = resultado;
            atualizarHidden();
        });

        // Substitua o evento blur pelo código abaixo:
        phoneInput.addEventListener("blur", () => {
            let value = phoneInput.value;
            let numbers = value.replace(/\D/g, "");

            let mascara = '';
            if (numbers.length <= 10 && countrySelected.ddi === '+55') {
                mascara = countrySelected.mascara2;
            } else {
                mascara = countrySelected.mascara;
            }            

            // Remove mensagem de erro existente
            let existingError = wrapper.querySelector(".ddi-phone-input-error");
            if (existingError) {
                existingError.remove();
            }

            // Remove classe de erro
            phoneInput.classList.remove("ddi-phone-input-error-field");

            if (numbers.length === 0) {
                // Campo vazio, limpa completamente
                phoneInput.value = "";
                atualizarHidden();
                return;
            }

            // Valida o número
            let isValid = validatePhoneNumber(value, mascara);

            if (!isValid) {
                // Adiciona borda laranja
                phoneInput.classList.add("ddi-phone-input-error-field");

                // Cria mensagem de erro
                let errorMessage = document.createElement("div");
                errorMessage.className = "ddi-phone-input-error";
                errorMessage.textContent = "Confira se o número está correto";
                errorMessage.style.color = "#ff9800";
                errorMessage.style.fontSize = "12px";
                errorMessage.style.marginTop = "5px";
                errorMessage.style.paddingLeft = "10px";

                wrapper.appendChild(errorMessage);

                // Mantém o valor como está
                atualizarHidden();
            } else {
                // Número válido, aplica a formatação correta
                let result = "";
                let numberIndex = 0;

                for (let i = 0; i < mascara.length && numberIndex < numbers.length; i++) {
                    if (mascara[i] === 'X') {
                        result += numbers[numberIndex];
                        numberIndex++;
                    } else {
                        result += mascara[i];
                    }
                }

                phoneInput.value = result;
                atualizarHidden();
            }
        });

        // Adicione um evento focus para remover o erro quando o usuário voltar a digitar
        phoneInput.addEventListener("focus", () => {
            // Remove borda laranja
            phoneInput.classList.remove("ddi-phone-input-error-field");

            // Remove mensagem de erro
            let existingError = wrapper.querySelector(".ddi-phone-input-error");
            if (existingError) {
                existingError.remove();
            }
        });
        // Init
        atualizarSelecionado();
        renderLista();
    }

    insDdiInjectStyle();
    // Inicializa todos
    document.querySelectorAll(".ddi-phone-input").forEach(input => {
        insDdiCreateComponents(input);
    });

})();