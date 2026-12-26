// Retire les mentions de LeadMessage des pages LeadPage (pages légales) tant qu'il est masqué.
// Appelé par build-pages.js quand window.LP_LM_OFF = true dans index.html.
const RULES = [
  [/ et des services LeadPage et LeadMessage, et sur leurs/g, ' et des services LeadPage, et sur leurs'],
  [/Le site et les services LeadPage et LeadMessage \(deux univers d'une même plateforme\) sont édités/g, 'Le site et les services LeadPage sont édités'],
  [/LeadPage et LeadMessage n'utilisent aucun/g, "LeadPage n'utilise aucun"],
  [/ ?Le site LeadMessage compte (simplement|seulement)[^<]*?(est respecté|adresse IP enregistrée)\./g, ''],
  [/l'utilisation des services LeadPage et LeadMessage, deux produits d'une même plateforme, édités/g, "l'utilisation des services LeadPage, édités"],
  [/<p><b>LeadMessage<\/b> permet[\s\S]*?<\/p>/g, ''],
  [/ \(documents pour LeadPage, parcours de messages pour LeadMessage\)\. LeadPage et LeadMessage sont deux produits distincts[^.]*\./g, ' (un crédit par document généré).'],
  [/Savoir si votre compte utilise LeadPage ou LeadMessage, et quelle/g, 'Savoir quel produit utilise votre compte, et quelle']
];
module.exports = function (routes) {
  for (const o of routes) {
    if (o.lm) continue;
    for (const k of ['body', 'd', 't']) if (typeof o[k] === 'string') for (const [a, b] of RULES) o[k] = o[k].replace(a, b);
  }
};
