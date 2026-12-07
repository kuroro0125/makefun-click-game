// combines.js — item-on-item combinations (keys sorted alphabetically)
export const COMBINES={
'lantern+oil-flask':(api)=>{api.setFlag('lanternFilled',true);api.drop('oil-flask');api.sfx('splash');api.say('Pippa','Filled to the brim. Now it just needs a flame.')},
'lantern+matches':(api)=>{if(api.flag('lanternFilled')){api.setFlag('lanternLit',true);api.sfx('chime');api.say('Pippa','There — a small, brave light. Bram will row for this.')}else api.say('Pippa',"An empty lantern won't light.")},
'brass-key+parcel':(api)=>{api.sfx('error');api.say('Pippa','No. It\u2019s sealed with the keeper\u2019s wax. I deliver it sealed — that\u2019s the whole job.')},
'bell-clapper+bell-rope':(api)=>{api.setFlag('clapperRigged',true);api.drop('bell-rope');api.sfx('click');api.say('Pippa','Rope lashed fast around the clapper\u2019s eye, knot on knot. Heart and cord, ready to hang as one.')},
};
