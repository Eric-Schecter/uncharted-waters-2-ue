// Fill out your copyright notice in the Description page of Project Settings.

#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "TileMapData.generated.h"

/**
 * 
 */
UCLASS(BlueprintType)
class UNCHARTEDWATERS2_API UTileMapData : public UDataAsset
{
	GENERATED_BODY()
	
	public:
        UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Tile Map")
        int32 Width = 0;
    
        UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Tile Map")
        int32 Height = 0;
    
        UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Tile Map")
        TArray<int32> TileIDs;
};
