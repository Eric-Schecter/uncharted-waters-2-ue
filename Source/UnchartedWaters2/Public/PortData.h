// Fill out your copyright notice in the Description page of Project Settings.

#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "PortData.generated.h"

/**
 * 
 */
USTRUCT(BlueprintType)
struct FItemShopData
{
	GENERATED_BODY()
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "ItemShop")
	TArray<FString> Regular;
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "ItemShop")
	FString Secret;
};

USTRUCT(BlueprintType)
struct FPortDetail
{
	GENERATED_BODY()

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FString Name; 

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FVector2D Position;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 Economy = 0;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 Industry = 0;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	TArray<int32> Allegiances;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 RegionId = 0;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FString MarketId;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FString IndustryId;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FItemShopData ItemShop;
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	TMap<FString, FIntVector2> Buildings;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 Tileset = 0;
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 PortID = 0;
};

UCLASS(BlueprintType)
class UNCHARTEDWATERS2_API UPortData : public UDataAsset
{
	GENERATED_BODY()
	
public:
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Ports")
	TMap<FString, FPortDetail> PortsMap;
}; 
