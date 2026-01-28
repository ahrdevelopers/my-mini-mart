YYGGamesLog= ClonerLog || console.log;


YYGGames= new function() {
    this.startup= function(OPTIONs) {
        YYGGamesLog("YYGGames.startup");
        const complete= OPTIONs?.["complete"];
        complete && complete();
    }

    this.showInterstitial= function(OPTIONs) {
        const beforeShowAd= OPTIONs?.["beforeShowAd"];
        const afterShowAd= OPTIONs?.["afterShowAd"];
        beforeShowAd && beforeShowAd();
        afterShowAd && afterShowAd();
    }

    this.canShowReward= function() {
        return true;
    }

    this.showReward= function(OPTIONs) {
        const beforeShowAd= OPTIONs?.["beforeShowAd"];
        const afterShowAd= OPTIONs?.["afterShowAd"];
        const rewardComplete= OPTIONs?.["rewardComplete"];
        beforeShowAd && beforeShowAd();
        afterShowAd && afterShowAd();
        rewardComplete && rewardComplete();
    }

    this.navigate= function() {
        YYGGamesLog("YYGGames.navigate", arguments);
    }
}
