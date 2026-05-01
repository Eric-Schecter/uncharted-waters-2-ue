// Fill out your copyright notice in the Description page of Project Settings.

#pragma once

#include "CoreMinimal.h"
#include "Kismet/BlueprintFunctionLibrary.h"
#include "TextureDataUpdater.generated.h"

/**
 * 
 */
UCLASS()
class UNCHARTEDWATERS2_API UTextureDataUpdater : public UBlueprintFunctionLibrary
{
	GENERATED_BODY()
	
public:
	UFUNCTION(BlueprintCallable, Category = "Texture Data")
	static bool UpdateRenderTarget(UTextureRenderTarget2D* RenderTarget, const TArray<int32>& Data, int32 Width, int32 Height);
};
