// Fill out your copyright notice in the Description page of Project Settings.

#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "SupplyPortData.generated.h"

/**
 * 
 */

USTRUCT(BlueprintType)
struct FSupplyPortDetail
{
	GENERATED_BODY()

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FString Name; 
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	FIntPoint Position;
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	TMap<FString, FIntPoint> Buildings;

	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 Tileset = 0;
	
	UPROPERTY(EditAnywhere, BlueprintReadWrite)
	int32 PortID = 0;
};

UCLASS(BlueprintType)
class UNCHARTEDWATERS2_API USupplyPortData : public UDataAsset
{
	GENERATED_BODY()
	
public:
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Ports")
	TMap<FString, FSupplyPortDetail> PortsMap;
};
